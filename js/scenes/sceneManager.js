/**
 * Gerenciador de Cenas com transição de Fade suave
 */
import { CONFIG } from '../config.js';

class SceneManager {
  constructor() {
    this.currentScene = null;
    this.scenes = new Map();
    this.fadeAlpha = 0;
    this.isFading = false;
    this.fadeDirection = 0; // 1 = fade to black, -1 = fade to clear
    this.pendingSceneName = null;
    this.fadeSpeed = 3.5;
  }

  register(name, sceneInstance) {
    this.scenes.set(name, sceneInstance);
  }

  goTo(name) {
    if (!this.scenes.has(name)) {
      console.warn(`Cena não encontrada: ${name}`);
      return;
    }

    if (this.currentScene === null) {
      // Primeira cena: entra direto
      this.currentScene = this.scenes.get(name);
      this.currentScene.enter();
      return;
    }

    // Inicia transição suave
    this.pendingSceneName = name;
    this.isFading = true;
    this.fadeDirection = 1;
  }

  update(dt) {
    if (this.isFading) {
      this.fadeAlpha += this.fadeDirection * this.fadeSpeed * dt;

      if (this.fadeDirection === 1 && this.fadeAlpha >= 1) {
        // Ponto mais escuro: troca de cena
        this.fadeAlpha = 1;
        if (this.currentScene && this.currentScene.exit) {
          this.currentScene.exit();
        }
        this.currentScene = this.scenes.get(this.pendingSceneName);
        if (this.currentScene && this.currentScene.enter) {
          this.currentScene.enter();
        }
        this.pendingSceneName = null;
        this.fadeDirection = -1; // Inicia clareamento
      } else if (this.fadeDirection === -1 && this.fadeAlpha <= 0) {
        this.fadeAlpha = 0;
        this.isFading = false;
      }
    }

    if (this.currentScene && this.currentScene.update) {
      this.currentScene.update(dt);
    }
  }

  render(ctx) {
    if (this.currentScene && this.currentScene.render) {
      this.currentScene.render(ctx);
    }

    // Camada de Fade preto
    if (this.fadeAlpha > 0) {
      ctx.fillStyle = `rgba(0, 0, 0, ${Math.min(1, Math.max(0, this.fadeAlpha))})`;
      ctx.fillRect(0, 0, CONFIG.VIRTUAL_WIDTH, CONFIG.VIRTUAL_HEIGHT);
    }
  }
}

export const Scenes = new SceneManager();