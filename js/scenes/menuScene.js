/**
 * Cena de Menu Principal / Tela de Título
 * Redesenhada fielmente com base na Imagem 1 (Top-Left)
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
      { text: '◇ NOVO JOGO', action: () => Scenes.goTo('Act1') },
      { text: 'CONTINUAR', action: () => Scenes.goTo('Act1') },
      { text: 'CODEX DE DEUSES', action: () => Codex.open() },
      { text: 'PRÓLOGO: REGISTRO DAS PAREDES', action: () => Scenes.goTo('Intro') },
    ];
    this.selectedIndex = 0;
    this.timer = 0;
  }

  enter() {
    const hud = document.getElementById('game-hud');
    if (hud) hud.classList.add('hidden');
  }

  exit() {
    const hud = document.getElementById('game-hud');
    if (hud) hud.classList.remove('hidden');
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
    const W = CONFIG.VIRTUAL_WIDTH;
    const H = CONFIG.VIRTUAL_HEIGHT;

    // 1. Céu crepuscular degradê (Azul profundo até o laranja dourado - Imagem 1)
    const skyGrad = ctx.createLinearGradient(0, 0, 0, H * 0.75);
    skyGrad.addColorStop(0, '#0c1a2e');
    skyGrad.addColorStop(0.35, '#1e3a5f');
    skyGrad.addColorStop(0.7, '#c25e1a');
    skyGrad.addColorStop(1, '#fde68a');
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, W, H);

    // 2. Grande Sol Dourado nascendo sobre as pirâmides
    const sunGrad = ctx.createRadialGradient(260, 200, 10, 260, 200, 80);
    sunGrad.addColorStop(0, '#ffffff');
    sunGrad.addColorStop(0.5, '#fde047');
    sunGrad.addColorStop(0.85, '#f97316');
    sunGrad.addColorStop(1, 'rgba(249, 115, 22, 0)');
    ctx.fillStyle = sunGrad;
    ctx.beginPath();
    ctx.arc(260, 200, 80, 0, Math.PI * 2);
    ctx.fill();

    // 3. Pirâmides de Gizé no horizonte (Imagem 1)
    this.drawPyramidSilhouette(ctx, 230, 255, 160, 95, '#b45309');
    this.drawPyramidSilhouette(ctx, 350, 255, 130, 75, '#92400e');

    // 4. Águas calmas do Rio Nilo refletindo o nascer do sol
    const river = ctx.createLinearGradient(0, 245, 0, H);
    river.addColorStop(0, '#0284c7');
    river.addColorStop(0.4, '#38bdf8');
    river.addColorStop(1, '#0c4a6e');
    ctx.fillStyle = river;
    ctx.fillRect(0, 245, W, H - 245);

    // Reflexo dourado
    ctx.fillStyle = 'rgba(253, 224, 71, 0.4)';
    ctx.fillRect(200, 245, 120, H - 245);

    // Pequena embarcação a vela no Nilo (Imagem 1)
    this.drawBoat(ctx, 430, 258, this.timer);

    // Silhueta de palmeiras à beira do rio
    this.drawPalmSilhouette(ctx, 480, 275, 55);
    this.drawPalmSilhouette(ctx, 510, 280, 70);

    // ==========================================================
    // 5. BUSTO IMPONENTE DE HÓRUS EM PERFIL À ESQUERDA (Imagem 1)
    // ==========================================================
    this.drawHorusTitleProfile(ctx, 90, H - 15);

    // ==========================================================
    // 6. LOGOTIPO "ENNEAD" COM O OLHO ALADO DE HÓRUS (Imagem 1)
    // ==========================================================
    const logoX = 400;
    const logoY = 90;

    ctx.save();
    ctx.textAlign = 'center';

    // Sombra do logo
    ctx.font = '900 44px Cinzel, serif';
    ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
    ctx.fillText('ENNEAD', logoX + 2, logoY + 2);

    // Texto dourado reluzente
    ctx.fillStyle = '#fbbf24';
    ctx.fillText('ENNEAD', logoX, logoY);

    // O Olho de Hórus (Udjat) como linha sublinhada alada da Imagem 1
    this.drawEyeUnderline(ctx, logoX, logoY + 14);

    // ==========================================================
    // 7. BOTÕES DE MENU ESTILIZADOS EM CÁPSULAS DOURADAS (Imagem 1)
    // ==========================================================
    this.options.forEach((opt, idx) => {
      const optY = 160 + idx * 30;
      const isSelected = idx === this.selectedIndex;

      if (isSelected) {
        // Cápsula dourada selecionada
        ctx.strokeStyle = '#fbbf24';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(logoX - 110, optY - 16, 220, 24);

        ctx.fillStyle = 'rgba(251, 191, 36, 0.18)';
        ctx.fillRect(logoX - 110, optY - 16, 220, 24);

        ctx.fillStyle = '#fde047';
        ctx.font = 'bold 12px Cinzel, serif';
        ctx.fillText(opt.text, logoX, optY);
      } else {
        ctx.fillStyle = '#cbd5e1';
        ctx.font = '600 11px Cinzel, serif';
        ctx.fillText(opt.text, logoX, optY);
      }
    });

    // Rodapé de instruções discretas
    ctx.font = '9px Cinzel, serif';
    ctx.fillStyle = '#94a3b8';
    ctx.fillText('Use [SETAS / W S] e [ENTER / ESPAÇO] para escolher', logoX, 320);

    ctx.restore();
  }

  // Busto monumental de Hórus de perfil (conforme Imagem 1 Top-Left)
  drawHorusTitleProfile(ctx, x, y) {
    ctx.save();
    ctx.translate(x, y);

    // Tronco / Peito azul e dourado
    ctx.fillStyle = '#1e3a8a';
    ctx.beginPath();
    ctx.moveTo(-70, 0);
    ctx.lineTo(40, 0);
    ctx.lineTo(20, -110);
    ctx.lineTo(-60, -90);
    ctx.closePath();
    ctx.fill();

    // Colar largo de ouro
    ctx.fillStyle = '#f59e0b';
    ctx.beginPath();
    ctx.arc(-15, -95, 38, 0, Math.PI * 0.9);
    ctx.lineWidth = 12;
    ctx.strokeStyle = '#f59e0b';
    ctx.stroke();

    // Pescoço e Cabeça de Falcão
    ctx.fillStyle = '#0f172a'; // Nemes azul escuro
    ctx.fillRect(-65, -190, 60, 95);

    // Faixas douradas no Nemes
    ctx.fillStyle = '#fbbf24';
    ctx.fillRect(-65, -165, 60, 6);
    ctx.fillRect(-65, -135, 60, 6);

    // Rosto de falcão
    ctx.fillStyle = '#1e3a8a';
    ctx.beginPath();
    ctx.arc(-10, -170, 32, 0, Math.PI * 2);
    ctx.fill();

    // Bico aquilino afiado
    ctx.fillStyle = '#f59e0b';
    ctx.beginPath();
    ctx.moveTo(12, -180);
    ctx.lineTo(38, -165);
    ctx.lineTo(12, -150);
    ctx.closePath();
    ctx.fill();

    // Olho penetrante de falcão
    ctx.fillStyle = '#fde047';
    ctx.fillRect(0, -178, 8, 6);
    ctx.fillStyle = '#000';
    ctx.fillRect(4, -176, 4, 4);

    // Grande Disco Solar na cabeça de Hórus (Imagem 1)
    const sunGrad = ctx.createRadialGradient(-15, -235, 5, -15, -235, 34);
    sunGrad.addColorStop(0, '#ffffff');
    sunGrad.addColorStop(0.4, '#fde047');
    sunGrad.addColorStop(1, '#ea580c');
    ctx.fillStyle = sunGrad;
    ctx.beginPath();
    ctx.arc(-15, -235, 34, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  // Olho de Hórus alado sob o título ENNEAD (Imagem 1)
  drawEyeUnderline(ctx, x, y) {
    ctx.save();
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 1.5;

    // Linhas de asas laterais
    ctx.beginPath();
    ctx.moveTo(x - 90, y);
    ctx.lineTo(x - 18, y);
    ctx.moveTo(x + 18, y);
    ctx.lineTo(x + 90, y);
    ctx.stroke();

    // Pequeno Olho Udjat no centro
    ctx.beginPath();
    ctx.moveTo(x - 10, y);
    ctx.quadraticCurveTo(x, y - 6, x + 10, y);
    ctx.quadraticCurveTo(x, y + 6, x - 10, y);
    ctx.stroke();

    ctx.fillStyle = '#fbbf24';
    ctx.beginPath();
    ctx.arc(x, y, 2.5, 0, Math.PI * 2);
    ctx.fill();

    // Espiral inferior do falcão
    ctx.beginPath();
    ctx.moveTo(x + 2, y + 5);
    ctx.lineTo(x + 2, y + 10);
    ctx.moveTo(x - 2, y + 5);
    ctx.quadraticCurveTo(x - 5, y + 8, x - 4, y + 11);
    ctx.stroke();

    ctx.restore();
  }

  drawPyramidSilhouette(ctx, x, baseY, w, h, col) {
    ctx.save();
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.moveTo(x, baseY - h);
    ctx.lineTo(x - w / 2, baseY);
    ctx.lineTo(x + w / 2, baseY);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  drawBoat(ctx, x, y, time) {
    ctx.save();
    const bob = Math.sin(time * 3) * 1.5;
    ctx.translate(x, y + bob);
    ctx.fillStyle = '#78350f';
    ctx.fillRect(-10, 0, 20, 4);
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.moveTo(0, -16);
    ctx.lineTo(10, -2);
    ctx.lineTo(0, -2);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  drawPalmSilhouette(ctx, x, y, h) {
    ctx.save();
    ctx.strokeStyle = '#1e293b';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + 5, y - h * 0.5, x + 2, y - h);
    ctx.stroke();
    ctx.fillStyle = '#0f172a';
    ctx.beginPath();
    ctx.arc(x + 2, y - h, 14, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}