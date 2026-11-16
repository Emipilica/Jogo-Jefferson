/**
 * Entidade do Jogador Controlável (Hórus / Seth / Ísis)
 */
import { Entity } from './entity.js';
import { CONFIG } from '../config.js';
import { Input } from '../core/input.js';
import { Sound } from '../core/sound.js';
import { Sprites } from '../graphics/sprites.js';

export class Player extends Entity {
  constructor(x = 100, y = 300) {
    super(x, y, 20, 52);
    this.character = 'HORUS'; // 'HORUS', 'SETH', 'ISIS'
    this.speed = CONFIG.PLAYER_SPEED;
    this.facingRight = true;
    this.isMoving = false;
    this.animTimer = 0;
    this.stepTimer = 0;
    this.canMove = true;
    this.bounds = { minX: 40, maxX: 1360 };
  }

  update(dt) {
    if (!this.canMove) {
      this.isMoving = false;
      this.animTimer += dt * 2;
      return;
    }

    let moveX = 0;
    if (Input.isActionDown('LEFT')) {
      moveX -= 1;
      this.facingRight = false;
    }
    if (Input.isActionDown('RIGHT')) {
      moveX += 1;
      this.facingRight = true;
    }

    if (moveX !== 0) {
      this.x += moveX * this.speed * dt;
      this.isMoving = true;
      this.animTimer += dt * 10;

      // Efeito sonoro de passos a cada intervalo
      this.stepTimer += dt;
      if (this.stepTimer > 0.32) {
        Sound.playFootstep();
        this.stepTimer = 0;
      }
    } else {
      this.isMoving = false;
      this.animTimer += dt * 2;
      this.stepTimer = 0.2;
    }

    // Limites de locomoção
    this.x = Math.max(this.bounds.minX, Math.min(this.bounds.maxX, this.x));
  }

  render(ctx) {
    if (this.character === 'HORUS') {
      Sprites.drawHorus(ctx, this.x, this.y, this.animTimer, this.facingRight);
    } else if (this.character === 'SETH') {
      Sprites.drawSeth(ctx, this.x, this.y, this.animTimer, this.facingRight);
    }
  }
}