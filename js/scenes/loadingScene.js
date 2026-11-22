/**
 * ENNEAD - Tela de Carregamento Cósmica e Geometria Sagrada
 * Conforme Seção 5 do Documento de Especificação
 */
import { Scene } from './scene.js';
import { CONFIG } from '../config.js';
import { Scenes } from './sceneManager.js';

export class LoadingScene extends Scene {
  constructor() {
    super('Loading');
    this.progress = 0;
    this.targetProgress = 1;
    this.loadSpeed = 0.55; // Segundos para completar
    this.timer = 0;
    this.particles = [];
    this.initCosmicParticles();
    this.nextScene = 'Cutscene';
  }

  initCosmicParticles() {
    this.particles = [];
    for (let i = 0; i < 35; i++) {
      const angle = Math.random() * Math.PI * 2;
      const radius = 40 + Math.random() * 85;
      this.particles.push({
        angle,
        radius,
        speed: (Math.random() * 0.4 + 0.2) * (Math.random() > 0.5 ? 1 : -1),
        size: Math.random() * 2 + 1,
        alpha: Math.random() * 0.7 + 0.3
      });
    }
  }

  enter() {
    this.progress = 0;
    this.timer = 0;

    // Esconde HUD durante o carregamento
    const hud = document.getElementById('game-hud');
    const objBanner = document.getElementById('objective-banner');
    if (hud) hud.classList.add('hidden');
    if (objBanner) objBanner.classList.add('hidden');
  }

  setNextScene(sceneName) {
    this.nextScene = sceneName;
  }

  update(dt) {
    this.timer += dt;

    // Atualiza progresso da barra
    if (this.progress < this.targetProgress) {
      this.progress = Math.min(1, this.progress + dt * this.loadSpeed);
    } else {
      // Quando atinge 100%, aguarda um instante e transiciona suavemente
      if (this.timer > 2.2) {
        Scenes.goTo(this.nextScene);
      }
    }

    // Atualiza partículas cósmicas
    this.particles.forEach(p => {
      p.angle += p.speed * dt;
    });
  }

  render(ctx) {
    const W = CONFIG.VIRTUAL_WIDTH;
    const H = CONFIG.VIRTUAL_HEIGHT;
    const centerX = W / 2;
    const centerY = H / 2 - 24;

    // 1. Fundo predominante preto e azul-marinho profundo
    const bgGrad = ctx.createRadialGradient(centerX, centerY, 30, centerX, centerY, W / 1.5);
    bgGrad.addColorStop(0, '#0c1524');
    bgGrad.addColorStop(0.5, '#070b14');
    bgGrad.addColorStop(1, '#020307');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, W, H);

    // 2. Composição Circular de Geometria Cósmica Egípcia
    ctx.save();
    ctx.translate(centerX, centerY);

    // Círculos concêntricos de linhas finas douradas
    const pulse = Math.sin(this.timer * 3) * 2;
    ctx.strokeStyle = 'rgba(229, 179, 82, 0.4)';
    ctx.lineWidth = 1;

    // Círculo externo
    ctx.beginPath();
    ctx.arc(0, 0, 95 + pulse, 0, Math.PI * 2);
    ctx.stroke();

    // Círculo intermediário tracejado astronômico (rodando lentamente)
    ctx.save();
    ctx.rotate(this.timer * 0.15);
    ctx.strokeStyle = 'rgba(249, 216, 119, 0.6)';
    ctx.setLineDash([4, 6]);
    ctx.beginPath();
    ctx.arc(0, 0, 78, 0, Math.PI * 2);
    ctx.stroke();

    // Ticks radiais astronômicos
    ctx.setLineDash([]);
    ctx.lineWidth = 1;
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * Math.PI * 2;
      const x1 = Math.cos(a) * 74;
      const y1 = Math.sin(a) * 74;
      const x2 = Math.cos(a) * 82;
      const y2 = Math.sin(a) * 82;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
    }
    ctx.restore();

    // Círculo interno dourado
    ctx.strokeStyle = CONFIG.COLORS.ROYAL_GOLD;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(0, 0, 56, 0, Math.PI * 2);
    ctx.stroke();

    // Partículas cósmicas luminosas orbitando
    this.particles.forEach(p => {
      const px = Math.cos(p.angle) * p.radius;
      const py = Math.sin(p.angle) * p.radius;
      ctx.fillStyle = CONFIG.COLORS.ROYAL_GOLD;
      ctx.globalAlpha = p.alpha;
      ctx.fillRect(px - p.size / 2, py - p.size / 2, p.size, p.size);
    });
    ctx.globalAlpha = 1.0;

    // 3. TÍTULO ENNEAD EM DOURADO SERIFADO NO CENTRO
    ctx.textAlign = 'center';
    ctx.font = '900 28px Cinzel, serif';

    // Brilho do texto
    ctx.fillStyle = '#100c06';
    ctx.fillText('ENNEAD', 2, 4);
    ctx.fillStyle = CONFIG.COLORS.ROYAL_GOLD;
    ctx.fillText('ENNEAD', 0, 2);

    // 4. SÍMBOLO SAGRADO: DISCO SOLAR ALADO / ANKH
    this.drawWingedSunDisc(ctx, 0, 22, this.timer);

    ctx.restore();

    // 5. BARRA DE PROGRESSO DOURADA NA PARTE INFERIOR
    const barW = 280;
    const barH = 6;
    const barX = centerX - barW / 2;
    const barY = H - 56;

    // Moldura elegante fina dourada
    ctx.strokeStyle = CONFIG.COLORS.ROYAL_GOLD;
    ctx.lineWidth = 1.5;
    ctx.strokeRect(barX - 2, barY - 2, barW + 4, barH + 4);

    // Fundo da barra
    ctx.fillStyle = 'rgba(11, 28, 44, 0.85)';
    ctx.fillRect(barX, barY, barW, barH);

    // Preenchimento dourado progressivo
    const fillW = barW * this.progress;
    const fillGrad = ctx.createLinearGradient(barX, barY, barX + fillW, barY);
    fillGrad.addColorStop(0, '#b7791f');
    fillGrad.addColorStop(0.5, '#f9d877');
    fillGrad.addColorStop(1, '#ffffff');
    ctx.fillStyle = fillGrad;
    ctx.fillRect(barX, barY, fillW, barH);

    // Ponta brilhante da barra
    if (fillW > 4 && fillW < barW) {
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(barX + fillW - 2, barY - 1, 3, barH + 2);
    }

    // 6. TEXTO "CARREGANDO..."
    ctx.textAlign = 'center';
    ctx.font = 'bold 10px Cinzel, serif';
    const textAlpha = Math.sin(this.timer * 4) * 0.3 + 0.7;
    ctx.fillStyle = `rgba(249, 216, 119, ${textAlpha})`;
    ctx.letterSpacing = '3px';
    ctx.fillText('CARREGANDO...', centerX, barY + 22);

    // Dica de mitologia no rodapé
    ctx.font = 'italic 9px serif';
    ctx.fillStyle = '#94a3b8';
    ctx.letterSpacing = '0px';
    ctx.fillText('Conectando às memórias do Papiro Chester Beatty I (XX Dinastia)...', centerX, H - 12);
  }

  // Desenha o Disco Solar Alado Egípcio
  drawWingedSunDisc(ctx, x, y, time) {
    ctx.save();
    ctx.translate(x, y);

    // Disco solar central
    ctx.fillStyle = '#ea580c';
    ctx.beginPath();
    ctx.arc(0, 0, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = CONFIG.COLORS.ROYAL_GOLD;
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Asas estilizadas estendidas
    ctx.fillStyle = CONFIG.COLORS.ROYAL_GOLD;
    // Asa esquerda
    ctx.beginPath();
    ctx.moveTo(-6, 0);
    ctx.quadraticCurveTo(-18, -6, -26, -2);
    ctx.quadraticCurveTo(-16, 4, -6, 2);
    ctx.closePath();
    ctx.fill();

    // Asa direita
    ctx.beginPath();
    ctx.moveTo(6, 0);
    ctx.quadraticCurveTo(18, -6, 26, -2);
    ctx.quadraticCurveTo(16, 4, 6, 2);
    ctx.closePath();
    ctx.fill();

    // Serpentes sagradas Uraei
    ctx.strokeStyle = CONFIG.COLORS.SAND_GOLD;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(-3, 6);
    ctx.quadraticCurveTo(-6, 10, -5, 14);
    ctx.moveTo(3, 6);
    ctx.quadraticCurveTo(6, 10, 5, 14);
    ctx.stroke();

    ctx.restore();
  }
}
