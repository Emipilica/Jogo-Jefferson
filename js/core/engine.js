/**
 * Motor Principal do Jogo (Game Engine)
 * Responsável pelo Game Loop, Delta Time, Ciclo de Atualização e Renderização.
 */
import { CONFIG } from '../config.js';
import { Input } from './input.js';

export class Engine {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    this.ctx = this.canvas.getContext('2d');

    // Desativa suavização para garantir estética pixel art nítida
    this.ctx.imageSmoothingEnabled = false;

    this.lastTime = 0;
    this.isRunning = false;
    this.currentScene = null;
    this.paused = false;

    this.initCanvasResize();
  }

  initCanvasResize() {
    this.canvas.width = CONFIG.VIRTUAL_WIDTH;
    this.canvas.height = CONFIG.VIRTUAL_HEIGHT;
  }

  setScene(scene) {
    if (this.currentScene && this.currentScene.exit) {
      this.currentScene.exit();
    }
    this.currentScene = scene;
    if (this.currentScene && this.currentScene.enter) {
      this.currentScene.enter();
    }
  }

  start() {
    if (this.isRunning) return;
    this.isRunning = true;
    this.lastTime = performance.now();
    requestAnimationFrame((t) => this.loop(t));
  }

  stop() {
    this.isRunning = false;
  }

  loop(currentTime) {
    if (!this.isRunning) return;

    try {
      // Calcula Delta Time em segundos (com teto para evitar saltos ao trocar de aba)
      const dt = Math.min((currentTime - this.lastTime) / 1000, 0.1);
      this.lastTime = currentTime;

      if (!this.paused) {
        this.update(dt);
        this.render();
      }

      // Limpa buffer de inputs de único clique no fim do ciclo
      Input.update();
    } catch (err) {
      console.error('⚠️ [ENNEAD Engine] Erro capturado no loop:', err);
    } finally {
      if (this.isRunning) {
        requestAnimationFrame((t) => this.loop(t));
      }
    }
  }

  update(dt) {
    if (this.currentScene && this.currentScene.update) {
      this.currentScene.update(dt);
    }
  }

  render() {
    // Limpa canvas com preto puro antes do novo quadro
    this.ctx.fillStyle = CONFIG.COLORS.OBSIDIAN;
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

    if (this.currentScene && this.currentScene.render) {
      this.currentScene.render(this.ctx);
    }
  }
}