/**
 * Câmera 2D com suavização (lerp), limites de mundo e tremor de tela (screenshake)
 */
import { CONFIG } from '../config.js';

export class Camera {
  constructor() {
    this.x = 0;
    this.y = 0;
    this.target = null;
    this.lerpSpeed = 0.08;
    this.bounds = { minX: 0, maxX: 1600, minY: 0, maxY: CONFIG.VIRTUAL_HEIGHT };
    this.shakeDuration = 0;
    this.shakeIntensity = 0;
  }

  follow(target) {
    this.target = target;
  }

  setBounds(minX, maxX, minY = 0, maxY = CONFIG.VIRTUAL_HEIGHT) {
    this.bounds = { minX, maxX, minY, maxY };
  }

  shake(duration, intensity) {
    this.shakeDuration = duration;
    this.shakeIntensity = intensity;
  }

  update(dt) {
    if (this.target) {
      // Centraliza a visão no alvo
      const targetX = this.target.x - CONFIG.VIRTUAL_WIDTH / 2;
      const targetY = this.target.y - CONFIG.VIRTUAL_HEIGHT / 2;

      this.x += (targetX - this.x) * this.lerpSpeed;
      this.y += (targetY - this.y) * this.lerpSpeed;
    }

    // Limites de mundo
    this.x = Math.max(this.bounds.minX, Math.min(this.bounds.maxX - CONFIG.VIRTUAL_WIDTH, this.x));
    this.y = Math.max(this.bounds.minY, Math.min(this.bounds.maxY - CONFIG.VIRTUAL_HEIGHT, this.y));

    // Atualiza tremor de tela
    if (this.shakeDuration > 0) {
      this.shakeDuration -= dt;
    }
  }

  apply(ctx) {
    let shakeX = 0;
    let shakeY = 0;
    if (this.shakeDuration > 0) {
      shakeX = (Math.random() - 0.5) * this.shakeIntensity;
      shakeY = (Math.random() - 0.5) * this.shakeIntensity;
    }

    ctx.save();
    ctx.translate(-Math.round(this.x + shakeX), -Math.round(this.y + shakeY));
  }

  restore(ctx) {
    ctx.restore();
  }
}