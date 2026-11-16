/**
 * Entidade de Personagem Não Jogável (NPC) e Objetos Interativos
 */
import { Entity } from './entity.js';
import { CONFIG } from '../config.js';
import { Sprites } from '../graphics/sprites.js';

export class NPC extends Entity {
  constructor(id, type, x, y, name = 'Divindade', promptText = '[E] Falar') {
    super(x, y, 32, 56);
    this.id = id;
    this.type = type; // 'THOTH', 'RA', 'SETH', 'EYE', 'TORCH'
    this.name = name;
    this.promptText = promptText;
    this.interactRadius = 65;
    this.isNearPlayer = false;
    this.animTimer = Math.random() * 10;
    this.facingRight = false;
  }

  update(dt, player) {
    this.animTimer += dt;
    if (player) {
      const dx = this.x - player.x;
      const dy = this.y - player.y;
      const dist = Math.hypot(dx, dy);
      this.isNearPlayer = dist <= this.interactRadius;
    }
  }

  render(ctx) {
    // 1. Renderiza o Sprite correspondente ao tipo
    switch (this.type) {
      case 'THOTH':
        Sprites.drawThoth(ctx, this.x, this.y, this.animTimer);
        break;
      case 'RA':
        Sprites.drawRaOnThrone(ctx, this.x, this.y, this.animTimer);
        break;
      case 'SETH':
        Sprites.drawSeth(ctx, this.x, this.y, this.animTimer, this.facingRight);
        break;
      case 'EYE':
        Sprites.drawEyeOfHorus(ctx, this.x, this.y, this.animTimer);
        break;
      case 'TORCH':
        Sprites.drawTorch(ctx, this.x, this.y, this.animTimer);
        break;
      default:
        // Caixa padrão de placeholder
        ctx.fillStyle = CONFIG.COLORS.SAND_GOLD;
        ctx.fillRect(this.x - 12, this.y - 40, 24, 40);
        break;
    }

    // 2. Indicador flutuante de interação quando o jogador está perto
    if (this.isNearPlayer && this.type !== 'TORCH') {
      this.renderInteractPrompt(ctx);
    }
  }

  renderInteractPrompt(ctx) {
    const floatY = Math.sin(this.animTimer * 5) * 3;
    const promptY = this.y - (this.type === 'RA' ? 95 : 68) + floatY;

    ctx.save();
    ctx.font = 'bold 11px Cinzel, serif';
    const textWidth = ctx.measureText(this.promptText).width;

    // Fundo do balão
    ctx.fillStyle = 'rgba(18, 19, 22, 0.9)';
    ctx.strokeStyle = CONFIG.COLORS.ROYAL_GOLD;
    ctx.lineWidth = 1.5;
    ctx.fillRect(this.x - textWidth / 2 - 8, promptY - 14, textWidth + 16, 18);
    ctx.strokeRect(this.x - textWidth / 2 - 8, promptY - 14, textWidth + 16, 18);

    // Texto
    ctx.fillStyle = CONFIG.COLORS.ROYAL_GOLD;
    ctx.textAlign = 'center';
    ctx.fillText(this.promptText, this.x, promptY);
    ctx.restore();
  }
}