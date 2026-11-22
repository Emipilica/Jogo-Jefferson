/**
 * ENNEAD - Entidade Inimiga: Crocodilo do Nilo (Ameaça do Pântano)
 * Representa um predador natural dos pântanos do Delta do Nilo.
 */
import { Entity } from './entity.js';
import { CONFIG } from '../config.js';
import { Sound } from '../core/sound.js';

export class Crocodile extends Entity {
  constructor(x = 1680, y = 300) {
    super(x, y, 64, 32);
    this.maxHealth = 100;
    this.health = 100;
    this.state = 'SUBMERGED'; // 'SUBMERGED', 'SWIMMING', 'APPROACH', 'TELEGRAPH', 'ATTACK_LUNGE', 'STUNNED', 'HURT', 'RETREATED'
    this.animTimer = 0;
    this.stateTimer = 0;
    this.facingRight = false; // Olha para Hórus à esquerda
    this.speed = 70;
    this.attackRange = 85;
    this.detectRange = 220;
    this.isTelegraphing = false;
    this.isAttacking = false;
    this.isStunned = false;
    this.active = true;
    this.waterY = 300;
  }

  update(dt, player) {
    if (!this.active || this.state === 'RETREATED') return;

    this.animTimer += dt;
    this.stateTimer += dt;

    if (!player) return;

    const distToPlayer = Math.hypot(this.x - player.x, this.y - player.y);
    this.facingRight = (player.x > this.x);

    // Máquina de estados do Crocodilo
    switch (this.state) {
      case 'SUBMERGED':
        // Olhos apenas visíveis na água
        if (distToPlayer < this.detectRange) {
          this.state = 'SWIMMING';
          this.stateTimer = 0;
          Sound.playWaterSplash();
        }
        break;

      case 'SWIMMING':
      case 'APPROACH':
        // Move-se em direção ao jogador na água
        const dir = this.facingRight ? 1 : -1;
        this.x += dir * this.speed * dt;

        if (distToPlayer <= this.attackRange) {
          // Inicia preparação telegráfica do ataque
          this.state = 'TELEGRAPH';
          this.stateTimer = 0;
          this.isTelegraphing = true;
        }
        break;

      case 'TELEGRAPH':
        // 0.7 segundos de antecipação visual clara: olhos brilham e recua a mandíbula
        if (this.stateTimer >= 0.7) {
          this.state = 'ATTACK_LUNGE';
          this.stateTimer = 0;
          this.isTelegraphing = false;
          this.isAttacking = true;
          Sound.playCrocodileBite();
        }
        break;

      case 'ATTACK_LUNGE':
        // Bote rápido para frente
        const lungeDir = this.facingRight ? 1 : -1;
        this.x += lungeDir * 240 * dt;

        // Checa colisão com o jogador
        if (distToPlayer < 40 && this.isAttacking) {
          this.hitPlayer(player);
        }

        if (this.stateTimer >= 0.35) {
          this.isAttacking = false;
          this.state = 'RECOVER';
          this.stateTimer = 0;
        }
        break;

      case 'RECOVER':
        // Pequena pausa após o bote
        if (this.stateTimer >= 1.0) {
          this.state = 'APPROACH';
          this.stateTimer = 0;
        }
        break;

      case 'STUNNED':
        this.isStunned = true;
        // Permanece atordoado por 1.8 segundos dando janela de contra-ataque
        if (this.stateTimer >= 1.8) {
          this.isStunned = false;
          this.state = 'APPROACH';
          this.stateTimer = 0;
        }
        break;

      case 'HURT':
        if (this.stateTimer >= 0.4) {
          if (this.health <= 0) {
            this.state = 'RETREATED';
            Sound.playWaterSplash();
          } else {
            this.state = 'APPROACH';
            this.stateTimer = 0;
          }
        }
        break;
    }
  }

  // Acerta o jogador ou é bloqueado pelo Escudo de Luz
  hitPlayer(player) {
    this.isAttacking = false;
    if (player.isGuarding) {
      // Bloqueio Perfeito de Hórus!
      Sound.playShield();
      this.state = 'STUNNED';
      this.stateTimer = 0;
      // Empurra o crocodilo para trás
      this.x += (this.facingRight ? -30 : 30);
      player.onParrySuccess();
    } else if (player.isDodging) {
      // Jogador esquivou com sucesso
    } else {
      // Jogador toma dano
      player.takeDamage(15);
      Sound.playHurt();
    }
  }

  // Recebe golpe do bastão de Hórus
  takeDamage(amount) {
    if (this.state === 'RETREATED') return;
    this.health = Math.max(0, this.health - amount);
    this.state = 'HURT';
    this.stateTimer = 0;
    Sound.playAttack();
    // Recuo
    this.x += (this.facingRight ? -25 : 25);

    if (this.health <= 0) {
      this.state = 'RETREATED';
      Sound.playWaterSplash();
    }
  }

  render(ctx) {
    if (!this.active || this.state === 'RETREATED') return;

    ctx.save();
    ctx.translate(this.x, this.y);
    if (!this.facingRight) ctx.scale(-1, 1);

    const bob = Math.sin(this.animTimer * 6) * 1.5;

    // Se estiver submerso, desenha apenas ondas e olhos
    if (this.state === 'SUBMERGED') {
      // Ondas concêntricas na água
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.5)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.ellipse(0, 0, 18 + Math.sin(this.animTimer * 4) * 4, 6, 0, 0, Math.PI * 2);
      ctx.stroke();

      // Olhos amarelos brilhando logo acima da tona
      ctx.fillStyle = '#facc15';
      ctx.fillRect(-6, -4, 4, 3);
      ctx.fillRect(4, -4, 4, 3);
      ctx.fillStyle = '#000';
      ctx.fillRect(-5, -4, 2, 3);
      ctx.fillRect(5, -4, 2, 3);
      ctx.restore();
      return;
    }

    // Efeito piscante se tomou dano
    if (this.state === 'HURT' && Math.floor(this.stateTimer * 15) % 2 === 0) {
      ctx.globalAlpha = 0.5;
    }

    // 1. Cauda longa e ondulante
    const tailWag = Math.sin(this.animTimer * 8) * 4;
    ctx.fillStyle = '#365314'; // Escamas verde-musgo/oliva
    ctx.beginPath();
    ctx.moveTo(-36, -8 + bob);
    ctx.quadraticCurveTo(-52 + tailWag, -12, -64 + tailWag, -4 + bob);
    ctx.lineTo(-40, 2 + bob);
    ctx.closePath();
    ctx.fill();

    // Cristas serrilhadas da cauda
    ctx.fillStyle = '#1e293b';
    for (let c = -60; c <= -38; c += 6) {
      ctx.fillRect(c + tailWag * 0.5, -12 + bob, 3, 4);
    }

    // 2. Corpo maciço com escamas em pixel art
    ctx.fillStyle = '#3f6212';
    ctx.fillRect(-36, -14 + bob, 44, 16);

    // Escamas osteodermes dorsais
    ctx.fillStyle = '#14532d';
    for (let ox = -32; ox < 6; ox += 8) {
      ctx.fillRect(ox, -16 + bob, 5, 3);
      ctx.fillRect(ox + 2, -10 + bob, 4, 4);
    }

    // Barriga mais clara
    ctx.fillStyle = '#84cc16';
    ctx.fillRect(-32, 0 + bob, 38, 3);

    // Patas curtas com garras
    ctx.fillStyle = '#27272a';
    ctx.fillRect(-28, 2 + bob, 8, 4);
    ctx.fillRect(-4, 2 + bob, 8, 4);

    // 3. Cabeça e mandíbula potente
    const jawOpen = (this.state === 'TELEGRAPH' || this.state === 'ATTACK_LUNGE') ? 10 : 2;

    // Crânio superior
    ctx.fillStyle = '#365314';
    ctx.beginPath();
    ctx.moveTo(8, -14 + bob);
    ctx.lineTo(34, -8 + bob - (jawOpen * 0.4));
    ctx.lineTo(34, -4 + bob - (jawOpen * 0.4));
    ctx.lineTo(8, -2 + bob);
    ctx.closePath();
    ctx.fill();

    // Dentes superiores brancos afiados
    ctx.fillStyle = '#ffffff';
    for (let d = 16; d < 32; d += 4) {
      ctx.fillRect(d, -3 + bob - (jawOpen * 0.4), 2, 3);
    }

    // Mandíbula inferior (abre durante telegraph/lunge)
    ctx.fillStyle = '#2d4411';
    ctx.beginPath();
    ctx.moveTo(10, 0 + bob);
    ctx.lineTo(32, 2 + bob + jawOpen);
    ctx.lineTo(32, 6 + bob + jawOpen);
    ctx.lineTo(10, 3 + bob);
    ctx.closePath();
    ctx.fill();

    // Dentes inferiores
    ctx.fillStyle = '#ffffff';
    for (let d = 16; d < 30; d += 4) {
      ctx.fillRect(d, 0 + bob + jawOpen, 2, -3);
    }

    // Olho amarelo reptiliano
    ctx.fillStyle = this.state === 'TELEGRAPH' ? '#ff0000' : '#facc15';
    ctx.fillRect(14, -14 + bob, 4, 4);
    ctx.fillStyle = '#000000';
    ctx.fillRect(15, -14 + bob, 2, 4); // Pupila vertical

    // Brilho telegráfico vermelho de aviso antes do ataque
    if (this.state === 'TELEGRAPH') {
      ctx.strokeStyle = '#ef4444';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(16, -12 + bob, 8 + Math.sin(this.stateTimer * 20) * 3, 0, Math.PI * 2);
      ctx.stroke();

      // Símbolo de exclamação de aviso
      ctx.fillStyle = '#ef4444';
      ctx.font = 'bold 12px Cinzel, serif';
      ctx.fillText('!', 14, -22 + bob);
    }

    // Estrelas de atordoamento se bloqueado
    if (this.state === 'STUNNED') {
      ctx.fillStyle = CONFIG.COLORS.ROYAL_GOLD;
      for (let s = 0; s < 3; s++) {
        const sx = 16 + Math.sin(this.animTimer * 6 + s * 2) * 12;
        const sy = -24 + Math.cos(this.animTimer * 6 + s * 2) * 5;
        ctx.fillRect(sx, sy, 3, 3);
      }
    }

    ctx.restore();

    // Barra de Vida do Crocodilo durante o combate
    this.renderBossHealth(ctx);
  }

  renderBossHealth(ctx) {
    if (this.health <= 0 || this.state === 'SUBMERGED') return;

    ctx.save();
    const barW = 80;
    const barH = 5;
    const barX = this.x - barW / 2;
    const barY = this.y - 42;

    // Fundo
    ctx.fillStyle = 'rgba(0, 0, 0, 0.75)';
    ctx.fillRect(barX - 1, barY - 1, barW + 2, barH + 2);
    ctx.strokeStyle = CONFIG.COLORS.ROYAL_GOLD;
    ctx.lineWidth = 1;
    ctx.strokeRect(barX - 1, barY - 1, barW + 2, barH + 2);

    // Preenchimento de vida vermelha
    const hpRatio = this.health / this.maxHealth;
    ctx.fillStyle = '#dc2626';
    ctx.fillRect(barX, barY, barW * hpRatio, barH);

    // Nome
    ctx.font = 'bold 8px Cinzel, serif';
    ctx.fillStyle = '#fef08a';
    ctx.textAlign = 'center';
    ctx.fillText('Crocodilo do Nilo', this.x, barY - 3);

    ctx.restore();
  }
}
