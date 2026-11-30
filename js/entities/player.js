/**
 * ENNEAD - Entidade do Jogador Controlável (Hórus Jovem / Hórus Adulto / Seth)
 * Suporta Movimentação 2D, Pulo, Plataformas, Combate (Ataque, Defesa, Esquiva)
 * e Renderização Completa em Pixel Art 16-bit com Capa Azul e Cetro Solar.
 */
import { Entity } from './entity.js';
import { CONFIG } from '../config.js';
import { Input } from '../core/input.js';
import { Sound } from '../core/sound.js';
import { Sprites } from '../graphics/sprites.js';

export class Player extends Entity {
  constructor(x = 100, y = 300) {
    super(x, y, 22, 54);
    this.character = 'HORUS_YOUNG'; // 'HORUS_YOUNG', 'HORUS', 'SETH', 'ISIS'
    this.speed = CONFIG.PLAYER_SPEED;
    this.runSpeed = CONFIG.PLAYER_RUN_SPEED || 210;
    this.facingRight = true;
    this.isMoving = false;
    this.isRunning = false;
    this.animTimer = 0;
    this.stepTimer = 0;
    this.canMove = true;
    this.bounds = { minX: 40, maxX: 2400 };

    // Física e plataformas
    this.vx = 0;
    this.vy = 0;
    this.isGrounded = true;
    this.jumpForce = CONFIG.JUMP_FORCE || 260;
    this.gravity = CONFIG.GRAVITY || 700;
    this.groundY = 300; // Padrão

    // Sistema de Vida e Energia
    this.maxHealth = 100;
    this.health = 100;
    this.maxEnergy = 100;
    this.energy = 100;
    this.energyRegenRate = 15; // por segundo

    // Estados de Combate
    this.state = 'IDLE'; // 'IDLE', 'WALK', 'RUN', 'JUMP', 'FALL', 'ATTACK', 'GUARD', 'DODGE', 'HURT', 'VICTORY'
    this.actionTimer = 0;
    this.isAttacking = false;
    this.isGuarding = false;
    this.isDodging = false;
    this.invulnerableTimer = 0;
    this.attackCooldown = 0;

    // Hitbox do ataque
    this.attackHitbox = null;
  }

  update(dt, platforms = []) {
    // Regeneração de energia contínua
    if (this.energy < this.maxEnergy && !this.isGuarding) {
      this.energy = Math.min(this.maxEnergy, this.energy + this.energyRegenRate * dt);
    }

    if (this.invulnerableTimer > 0) {
      this.invulnerableTimer -= dt;
    }
    if (this.attackCooldown > 0) {
      this.attackCooldown -= dt;
    }

    // Se estiver bloqueado ou em cutscene
    if (!this.canMove) {
      this.isMoving = false;
      this.animTimer += dt * 2;
      return;
    }

    // Gerencia estados de ação com duração
    if (this.isAttacking) {
      this.actionTimer -= dt;
      this.animTimer += dt * 12;
      if (this.actionTimer <= 0) {
        this.isAttacking = false;
        this.attackHitbox = null;
        this.state = 'IDLE';
      }
      return;
    }

    if (this.isDodging) {
      this.actionTimer -= dt;
      const dodgeDir = this.facingRight ? 1 : -1;
      this.x += dodgeDir * 280 * dt;
      this.x = Math.max(this.bounds.minX, Math.min(this.bounds.maxX, this.x));
      this.animTimer += dt * 15;
      if (this.actionTimer <= 0) {
        this.isDodging = false;
        this.state = 'IDLE';
      }
      return;
    }

    // Guarda / Escudo Divino de Luz (Consome energia)
    if (Input.isActionDown('GUARD') && this.energy > 5 && this.isGrounded) {
      this.isGuarding = true;
      this.state = 'GUARD';
      this.energy = Math.max(0, this.energy - 18 * dt);
      this.animTimer += dt * 6;
      return;
    } else {
      this.isGuarding = false;
    }

    // Disparo de Ataque Básico [J / F]
    if (Input.isActionJustPressed('ATTACK') && this.attackCooldown <= 0) {
      this.performAttack();
      return;
    }

    // Disparo de Esquiva / Rolamento [L / Q]
    if (Input.isActionJustPressed('DODGE') && this.energy >= 20 && this.isGrounded) {
      this.performDodge();
      return;
    }

    // Movimentação Horizontal
    let moveX = 0;
    if (Input.isActionDown('LEFT')) {
      moveX -= 1;
      this.facingRight = false;
    }
    if (Input.isActionDown('RIGHT')) {
      moveX += 1;
      this.facingRight = true;
    }

    this.isRunning = Input.isActionDown('RUN') && moveX !== 0;
    const currentSpeed = this.isRunning ? this.runSpeed : this.speed;

    if (moveX !== 0) {
      this.x += moveX * currentSpeed * dt;
      this.isMoving = true;
      this.animTimer += dt * (this.isRunning ? 14 : 9);

      // Passos sonoros
      this.stepTimer += dt;
      if (this.stepTimer > (this.isRunning ? 0.22 : 0.34)) {
        Sound.playFootstep();
        this.stepTimer = 0;
      }
    } else {
      this.isMoving = false;
      this.animTimer += dt * 2.5;
      this.stepTimer = 0.2;
    }

    // Pulo [W / Espaço / Seta Cima]
    if (Input.isActionJustPressed('JUMP') && this.isGrounded) {
      this.vy = -this.jumpForce;
      this.isGrounded = false;
      Sound.playJump();
    }

    // Aplica Gravidade e Movimento Vertical
    if (!this.isGrounded || platforms.length > 0) {
      this.vy += this.gravity * dt;
      this.y += this.vy * dt;

      // Colisão com o chão padrão ou plataformas elevadas
      this.checkPlatformCollisions(platforms);
    } else {
      this.y = this.groundY;
      this.vy = 0;
    }

    // Limites horizontais de tela
    this.x = Math.max(this.bounds.minX, Math.min(this.bounds.maxX, this.x));

    // Determina estado de animação
    if (!this.isGrounded) {
      this.state = this.vy < 0 ? 'JUMP' : 'FALL';
    } else if (this.isMoving) {
      this.state = this.isRunning ? 'RUN' : 'WALK';
    } else {
      this.state = 'IDLE';
    }
  }

  checkPlatformCollisions(platforms) {
    let onAnyPlatform = false;

    // Se estiver descendo ou caindo, verifica se aterrissou sobre plataformas elevadas
    if (this.vy >= 0) {
      for (const plat of platforms) {
        const platTop = plat.y;
        const platLeft = plat.x;
        const platRight = plat.x + plat.width;

        // Se o jogador está horizontalmente dentro dos limites da plataforma
        if (this.x >= platLeft - 8 && this.x <= platRight + 8) {
          // Pouso: o pé de Hórus toca ou ultrapassou a plataforma nesta queda
          if (this.y >= platTop && this.y <= platTop + 24) {
            this.y = platTop;
            this.vy = 0;
            this.isGrounded = true;
            onAnyPlatform = true;
            break;
          }
        }
      }
    }

    // Se não colidiu com nenhuma plataforma elevada, checa o piso base
    if (!onAnyPlatform) {
      if (this.y >= this.groundY) {
        this.y = this.groundY;
        this.vy = 0;
        this.isGrounded = true;
      } else {
        this.isGrounded = false;
      }
    }
  }

  performAttack() {
    this.isAttacking = true;
    this.actionTimer = 0.28;
    this.attackCooldown = 0.42;
    this.state = 'ATTACK';
    Sound.playAttack();

    // Cria hitbox à frente do jogador
    const reach = 55;
    const boxX = this.facingRight ? this.x + 10 : this.x - 10 - reach;
    this.attackHitbox = {
      x: boxX,
      y: this.y - 45,
      width: reach,
      height: 45
    };
  }

  performDodge() {
    this.isDodging = true;
    this.actionTimer = 0.32;
    this.invulnerableTimer = 0.35;
    this.energy = Math.max(0, this.energy - 20);
    this.state = 'DODGE';
    Sound.playInteract();
  }

  onParrySuccess() {
    this.energy = Math.min(this.maxEnergy, this.energy + 25);
    // Recupera energia e dá feedback
  }

  takeDamage(amount) {
    if (this.invulnerableTimer > 0 || this.isDodging) return;

    if (this.isGuarding) {
      // Bloqueio parcial
      amount = Math.floor(amount * 0.25);
    }

    this.health = Math.max(0, this.health - amount);
    this.invulnerableTimer = 0.8;
    Sound.playHurt();
  }

  render(ctx) {
    // Efeito de piscar se invulnerável
    if (this.invulnerableTimer > 0 && Math.floor(this.invulnerableTimer * 20) % 2 === 0) {
      ctx.globalAlpha = 0.5;
    }

    if (this.character === 'HORUS_YOUNG') {
      this.renderYoungHorus(ctx);
    } else if (this.character === 'HORUS') {
      Sprites.drawHorus(ctx, this.x, this.y, this.animTimer, this.facingRight);
    } else if (this.character === 'SETH') {
      Sprites.drawSeth(ctx, this.x, this.y, this.animTimer, this.facingRight);
    }

    ctx.globalAlpha = 1.0;

    // Escudo Divino de Luz Dourada
    if (this.isGuarding) {
      this.renderDivineShield(ctx);
    }
  }

  // RENDERIZADOR COMPLETO DE HÓRUS JOVEM EM PIXEL ART 16-BIT
  renderYoungHorus(ctx) {
    if (Sprites.drawHorusArtwork(
      ctx,
      this.x,
      this.y,
      this.animTimer,
      this.facingRight,
      this.state,
      this.actionTimer
    )) return;

    ctx.save();
    ctx.translate(this.x, this.y);
    if (!this.facingRight) ctx.scale(-1, 1);

    const isRolling = this.isDodging;
    if (isRolling) {
      ctx.rotate((this.actionTimer * 20) % (Math.PI * 2));
    }

    const bob = Math.sin(this.animTimer * 5) * (this.isMoving ? 2 : 1);
    const legSwing = Math.sin(this.animTimer * 6) * 6;

    // Sombra no chão
    if (!isRolling) {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.4)';
      ctx.beginPath();
      ctx.ellipse(0, 0, 11, 4, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    // 1. CAPA AZUL REAL FLUINDO AO VENTO (Atrás do tronco)
    const capeWind = Math.sin(this.animTimer * 4) * 4 + (this.isMoving ? -10 : -4);
    ctx.fillStyle = '#1c3d5a'; // Azul Lápis-lazúli
    ctx.beginPath();
    ctx.moveTo(-6, -42 + bob);
    ctx.lineTo(capeWind - 12, -18 + bob);
    ctx.lineTo(capeWind - 6, -6 + bob);
    ctx.lineTo(-2, -30 + bob);
    ctx.closePath();
    ctx.fill();

    // Borda dourada da capa
    ctx.strokeStyle = CONFIG.COLORS.ROYAL_GOLD;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(capeWind - 12, -18 + bob);
    ctx.lineTo(capeWind - 6, -6 + bob);
    ctx.stroke();

    // 2. PERNAS E PÉS (Com animação de passo ou pulo)
    ctx.fillStyle = '#b27a3c';
    if (!this.isGrounded) {
      // Pernas recolhidas no ar
      ctx.fillRect(-7, -18, 4, 8);
      ctx.fillRect(1, -14, 4, 8);
    } else if (this.isMoving) {
      ctx.fillRect(-6 + legSwing * 0.6, -14, 4, 14);
      ctx.fillRect(2 - legSwing * 0.6, -14, 4, 14);
    } else {
      ctx.fillRect(-6, -13, 4, 13);
      ctx.fillRect(2, -13, 4, 13);
    }

    // Sandálias douradas
    ctx.fillStyle = CONFIG.COLORS.ROYAL_GOLD;
    ctx.fillRect(-6 + (this.isMoving ? legSwing * 0.6 : 0), -2, 6, 2);
    ctx.fillRect(2 - (this.isMoving ? legSwing * 0.6 : 0), -2, 6, 2);

    // 3. SAIA SHENDYT BRANCA COM FAIXA DOURADA
    ctx.fillStyle = '#f8f9fa';
    ctx.fillRect(-8, -26 + bob, 16, 14);
    ctx.fillStyle = CONFIG.COLORS.ROYAL_GOLD;
    ctx.fillRect(-8, -26 + bob, 16, 3);
    ctx.fillRect(-2, -23 + bob, 4, 12); // Pano sagrado central pendente

    // 4. TRONCO / PEITORAL DE HÓRUS
    ctx.fillStyle = '#c68a4c';
    ctx.fillRect(-7, -41 + bob, 14, 15);

    // Colar Usekh (Lápis-lazúli e ouro)
    ctx.fillStyle = '#2b6cb0';
    ctx.fillRect(-8, -43 + bob, 16, 4);
    ctx.fillStyle = CONFIG.COLORS.ROYAL_GOLD;
    ctx.fillRect(-7, -42 + bob, 14, 2);

    // 5. CABEÇA DE FALCÃO JOVEM
    ctx.fillStyle = '#f0e6d2';
    ctx.fillRect(-5, -53 + bob, 11, 11);

    // Bico curvado de falcão dourado
    ctx.fillStyle = CONFIG.COLORS.ROYAL_GOLD;
    ctx.beginPath();
    ctx.moveTo(6, -49 + bob);
    ctx.lineTo(13, -47 + bob);
    ctx.lineTo(6, -44 + bob);
    ctx.closePath();
    ctx.fill();

    // Olho divino de falcão (Âmbar com traço de maquiagem ritual)
    ctx.fillStyle = '#d97706';
    ctx.fillRect(2, -51 + bob, 3, 3);
    ctx.fillStyle = '#000000';
    ctx.fillRect(1, -48 + bob, 5, 1);
    ctx.fillRect(4, -47 + bob, 1, 3);

    // Coroa / Toca Real Nemes com Uraeus
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.moveTo(-6, -53 + bob);
    ctx.lineTo(0, -66 + bob);
    ctx.lineTo(5, -53 + bob);
    ctx.closePath();
    ctx.fill();

    // Pequeno disco solar dourado com Uraeus no topo da coroa
    ctx.fillStyle = CONFIG.COLORS.ROYAL_GOLD;
    ctx.beginPath();
    ctx.arc(0, -68 + bob, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ef4444';
    ctx.fillRect(-1, -73 + bob, 2, 4);

    // 6. BRAÇOS E BASTÃO / LANÇA REAL
    if (this.isAttacking) {
      // Braço esticado para frente desferindo o golpe
      ctx.fillStyle = '#c68a4c';
      ctx.fillRect(2, -39 + bob, 18, 5);

      // Bastão de ouro estendido com lâmina de energia
      ctx.fillStyle = CONFIG.COLORS.ROYAL_GOLD;
      ctx.fillRect(12, -40 + bob, 45, 4);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(50, -42 + bob, 10, 8);

      // Arco de energia dourada cortante (Slash Trail)
      ctx.strokeStyle = '#fde047';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(28, -38 + bob, 30, -Math.PI / 4, Math.PI / 3);
      ctx.stroke();
    } else {
      // Bastão segurado em posição de guarda/descanso
      ctx.fillStyle = '#c68a4c';
      ctx.fillRect(3, -37 + bob, 5, 12);

      // Bastão dourado
      ctx.fillStyle = CONFIG.COLORS.ROYAL_GOLD;
      ctx.fillRect(9, -48 + bob, 3, 44);
      // Ponteira sagrada
      ctx.fillStyle = '#fde047';
      ctx.beginPath();
      ctx.moveTo(10.5, -54 + bob);
      ctx.lineTo(13.5, -48 + bob);
      ctx.lineTo(7.5, -48 + bob);
      ctx.closePath();
      ctx.fill();
    }

    ctx.restore();
  }

  // Escudo Divino de Ísis (Proteção Luminosa Dourada e Ankhs Flutuantes)
  renderDivineShield(ctx) {
    ctx.save();
    ctx.translate(this.x, this.y - 28);

    const shieldGlow = Math.sin(this.animTimer * 10) * 4;
    const rad = 32 + shieldGlow;

    // Cúpula esférica translúcida
    const grad = ctx.createRadialGradient(0, 0, 10, 0, 0, rad);
    grad.addColorStop(0, 'rgba(253, 224, 71, 0.2)');
    grad.addColorStop(0.7, 'rgba(249, 216, 119, 0.45)');
    grad.addColorStop(1, 'rgba(234, 179, 8, 0.85)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(0, 0, rad, 0, Math.PI * 2);
    ctx.fill();

    // Contorno dourado com runas protetoras
    ctx.strokeStyle = CONFIG.COLORS.ROYAL_GOLD;
    ctx.lineWidth = 2;
    ctx.stroke();

    // Símbolo do Ankh místico central
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(0, -6, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(-2, 0, 4, 10);
    ctx.fillRect(-7, 2, 14, 3);

    ctx.restore();
  }
}
