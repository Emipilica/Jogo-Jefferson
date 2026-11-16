/**
 * Cena de Menu Principal / Tela de Título
 */
import { Scene } from './scene.js';
import { CONFIG } from '../config.js';
import { Input } from '../core/input.js';
import { Sound } from '../core/sound.js';
import { Scenes } from './sceneManager.js';
import { Codex } from '../systems/codex.js';

export class MenuScene extends Scene {
  constructor() {
    super('Menu');
    this.options = [
      { text: '▶ Iniciar Julgamento (Ato I)', action: () => Scenes.goTo('Act1') },
      { text: '📜 Prólogo: Registro das Paredes', action: () => Scenes.goTo('Intro') },
      { text: '🏺 Consultar Codex Mitológico', action: () => Codex.open() },
    ];
    this.selectedIndex = 0;
    this.timer = 0;
  }

  enter() {
    // Esconde HUD durante o menu
    const hud = document.getElementById('game-hud');
    const objBanner = document.getElementById('objective-banner');
    if (hud) hud.classList.add('hidden');
    if (objBanner) objBanner.classList.add('hidden');
  }

  exit() {
    const hud = document.getElementById('game-hud');
    const objBanner = document.getElementById('objective-banner');
    if (hud) hud.classList.remove('hidden');
    if (objBanner) objBanner.classList.remove('hidden');
  }

  update(dt) {
    this.timer += dt;

    if (Input.isActionJustPressed('UP')) {
      this.selectedIndex = (this.selectedIndex - 1 + this.options.length) % this.options.length;
      Sound.playInteract();
    }
    if (Input.isActionJustPressed('DOWN')) {
      this.selectedIndex = (this.selectedIndex + 1) % this.options.length;
      Sound.playInteract();
    }
    if (Input.isActionJustPressed('INTERACT')) {
      Sound.playInteract();
      this.options[this.selectedIndex].action();
    }
  }

  render(ctx) {
    // Fundo estilizado com gradiente crepuscular
    const bgGrad = ctx.createLinearGradient(0, 0, 0, CONFIG.VIRTUAL_HEIGHT);
    bgGrad.addColorStop(0, '#0a0d14');
    bgGrad.addColorStop(0.6, '#181b24');
    bgGrad.addColorStop(1, '#2c1e14');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, CONFIG.VIRTUAL_WIDTH, CONFIG.VIRTUAL_HEIGHT);

    // Moldura decorativa em dourado
    ctx.strokeStyle = CONFIG.COLORS.SAND_GOLD;
    ctx.lineWidth = 2;
    ctx.strokeRect(16, 16, CONFIG.VIRTUAL_WIDTH - 32, CONFIG.VIRTUAL_HEIGHT - 32);

    // Cantoneiras ornamentais
    this.drawCorner(ctx, 16, 16);
    this.drawCorner(ctx, CONFIG.VIRTUAL_WIDTH - 16, 16, true);
    this.drawCorner(ctx, 16, CONFIG.VIRTUAL_HEIGHT - 16, false, true);
    this.drawCorner(ctx, CONFIG.VIRTUAL_WIDTH - 16, CONFIG.VIRTUAL_HEIGHT - 16, true, true);

    // Título Principal com Brilho Pulsante
    const glow = Math.sin(this.timer * 3) * 4;
    ctx.save();
    ctx.textAlign = 'center';

    // Sombra do título
    ctx.font = '900 48px Cinzel, serif';
    ctx.fillStyle = '#100c06';
    ctx.fillText('ENNEAD', CONFIG.VIRTUAL_WIDTH / 2 + 2, 102);

    // Título frontal em ouro real
    ctx.fillStyle = CONFIG.COLORS.ROYAL_GOLD;
    ctx.fillText('ENNEAD', CONFIG.VIRTUAL_WIDTH / 2, 100);

    // Subtítulo
    ctx.font = '600 13px Cinzel, serif';
    ctx.fillStyle = CONFIG.COLORS.SAND_GOLD;
    ctx.letterSpacing = '2px';
    ctx.fillText('AS CONTENDAS DE HÓRUS E SETH', CONFIG.VIRTUAL_WIDTH / 2, 126);

    ctx.font = 'italic 10px serif';
    ctx.fillStyle = '#a0aec0';
    ctx.fillText('Adaptação Educativa do Papiro Chester Beatty I (XX Dinastia)', CONFIG.VIRTUAL_WIDTH / 2, 144);

    // Ícones centrais: Olho de Hórus e Trono
    ctx.font = '24px serif';
    ctx.fillText('🦅  ⚖️  🐺', CONFIG.VIRTUAL_WIDTH / 2, 180);

    // Opções de Menu
    ctx.font = 'bold 14px Cinzel, serif';
    this.options.forEach((opt, idx) => {
      const y = 225 + idx * 32;
      const isSelected = idx === this.selectedIndex;

      if (isSelected) {
        ctx.fillStyle = 'rgba(229, 179, 82, 0.2)';
        ctx.fillRect(CONFIG.VIRTUAL_WIDTH / 2 - 140, y - 18, 280, 26);
        ctx.strokeStyle = CONFIG.COLORS.ROYAL_GOLD;
        ctx.lineWidth = 1;
        ctx.strokeRect(CONFIG.VIRTUAL_WIDTH / 2 - 140, y - 18, 280, 26);

        ctx.fillStyle = CONFIG.COLORS.ROYAL_GOLD;
        ctx.fillText(`► ${opt.text} ◄`, CONFIG.VIRTUAL_WIDTH / 2, y);
      } else {
        ctx.fillStyle = '#cbd5e1';
        ctx.fillText(opt.text, CONFIG.VIRTUAL_WIDTH / 2, y);
      }
    });

    // Rodapé de instruções
    ctx.font = '10px Cinzel, serif';
    ctx.fillStyle = '#718096';
    ctx.fillText('Use [SETAS / W S] para navegar e [ENTER / ESPAÇO] para selecionar', CONFIG.VIRTUAL_WIDTH / 2, 330);

    ctx.restore();
  }

  drawCorner(ctx, x, y, flipX = false, flipY = false) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(flipX ? -1 : 1, flipY ? -1 : 1);
    ctx.fillStyle = CONFIG.COLORS.ROYAL_GOLD;
    ctx.fillRect(0, 0, 12, 3);
    ctx.fillRect(0, 0, 3, 12);
    ctx.restore();
  }
}