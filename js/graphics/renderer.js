/**
 * Renderizador de Cenários Monumentais do Egito Antigo
 * Baseado diretamente nos cenários das Imagens 1 e 2:
 * 1. Oásis de Gizé com Pirâmides e Nilo
 * 2. Templo Sagrado com Estátuas Colossais de Anúbis e Altar do Ankh
 * 3. Santuário Crepuscular de Seth com Céu Vermelho Sangue
 */
import { CONFIG } from '../config.js';

export class SceneRenderer {
  constructor() {
    this.particles = [];
    this.initParticles();
  }

  initParticles() {
    for (let i = 0; i < 45; i++) {
      this.particles.push({
        x: Math.random() * 2000,
        y: Math.random() * CONFIG.VIRTUAL_HEIGHT,
        size: Math.random() * 1.8 + 0.6,
        speedX: (Math.random() - 0.5) * 12,
        speedY: (Math.random() - 0.5) * 8,
        alpha: Math.random() * 0.7 + 0.2
      });
    }
  }

  updateParticles(dt) {
    this.particles.forEach(p => {
      p.x += p.speedX * dt;
      p.y += p.speedY * dt;
      if (p.x < 0) p.x = 2000;
      if (p.x > 2000) p.x = 0;
      if (p.y < 0) p.y = CONFIG.VIRTUAL_HEIGHT;
      if (p.y > CONFIG.VIRTUAL_HEIGHT) p.y = 0;
    });
  }

  // ==========================================================
  // CENÁRIO 1: O GRANDE TEMPLO DE ANÚBIS COM ESTÁTUAS COLOSSAIS (Imagem 2 - Painel 2)
  // ==========================================================
  renderAnubisTemple(ctx, camera, worldWidth = 1400, time = 0) {
    // 1. Céu escuro profundo visto pelo pórtico
    const skyGrad = ctx.createLinearGradient(0, 0, 0, 140);
    skyGrad.addColorStop(0, '#090d16');
    skyGrad.addColorStop(1, '#1e293b');
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, worldWidth, 140);

    // 2. Paredes de arenito maciço do templo interior
    ctx.fillStyle = '#1c150e';
    ctx.fillRect(0, 0, worldWidth, 300);

    // Blocos de pedra esculpidos
    ctx.strokeStyle = '#120d08';
    ctx.lineWidth = 1.5;
    for (let y = 50; y < 300; y += 38) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(worldWidth, y);
      ctx.stroke();
    }
    for (let x = 60; x < worldWidth; x += 115) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, 300);
      ctx.stroke();
    }

    // 3. ESTÁTUAS COLOSSAIS DE ANÚBIS SENTADAS (Imagem 2 - Painel Central)
    this.drawColossalAnubisStatue(ctx, 360, 300);
    this.drawColossalAnubisStatue(ctx, 720, 300, true);

    // 4. Grandes Colunas Monumentais de Lótus
    for (let x = 80; x < worldWidth; x += 260) {
      this.drawTempleColumn(ctx, x, 0, 300);
    }

    // 5. Piso sagrado de lajes de arenito polido
    const floorY = 300;
    ctx.fillStyle = '#2b1f14';
    ctx.fillRect(0, floorY, worldWidth, 60);

    // Linha de acabamento dourada no chão
    ctx.fillStyle = '#d97706';
    ctx.fillRect(0, floorY, worldWidth, 4);

    ctx.strokeStyle = '#18120a';
    ctx.lineWidth = 2;
    for (let x = 0; x < worldWidth; x += 45) {
      ctx.beginPath();
      ctx.moveTo(x, floorY + 4);
      ctx.lineTo(x, CONFIG.VIRTUAL_HEIGHT);
      ctx.stroke();
    }

    // 6. Poeira e fagulhas em suspensão
    ctx.fillStyle = '#fbbf24';
    this.particles.forEach(p => {
      ctx.globalAlpha = p.alpha;
      ctx.fillRect(p.x, p.y, p.size, p.size);
    });
    ctx.globalAlpha = 1.0;
  }

  // ==========================================================
  // CENÁRIO 2: OÁSIS E PIRÂMIDES AO POR DO SOL (Imagens 1, 2 e 3)
  // ==========================================================
  renderDesertOasis(ctx, camera, worldWidth = 1600, time = 0) {
    // Céu degradê pôr do sol dourado/crepúsculo
    const sky = ctx.createLinearGradient(0, 0, 0, 260);
    sky.addColorStop(0, '#0f172a');
    sky.addColorStop(0.3, '#1e3a8a');
    sky.addColorStop(0.65, '#ea580c');
    sky.addColorStop(1, '#fde047');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, worldWidth, 260);

    // Grande Sol Poente no horizonte
    const sunGrad = ctx.createRadialGradient(500, 160, 10, 500, 160, 75);
    sunGrad.addColorStop(0, '#ffffff');
    sunGrad.addColorStop(0.4, '#fde047');
    sunGrad.addColorStop(0.8, '#f97316');
    sunGrad.addColorStop(1, 'rgba(249, 115, 22, 0)');
    ctx.fillStyle = sunGrad;
    ctx.beginPath();
    ctx.arc(500, 160, 75, 0, Math.PI * 2);
    ctx.fill();

    // Silhuetas das Grandes Pirâmides ao fundo (Imagem 1 e 2)
    this.drawPyramid(ctx, 420, 220, 190, 120, '#9a3412', '#7c2d12');
    this.drawPyramid(ctx, 680, 230, 240, 140, '#c2410c', '#9a3412');
    this.drawPyramid(ctx, 980, 225, 170, 110, '#9a3412', '#7c2d12');

    // Dunas distantes
    ctx.fillStyle = '#b45309';
    ctx.beginPath();
    ctx.moveTo(0, 220);
    ctx.quadraticCurveTo(350, 190, 750, 225);
    ctx.quadraticCurveTo(1150, 200, worldWidth, 230);
    ctx.lineTo(worldWidth, 270);
    ctx.lineTo(0, 270);
    ctx.fill();

    // Águas reflexivas do Rio Nilo (Imagem 1 e 2)
    const river = ctx.createLinearGradient(0, 245, 0, 285);
    river.addColorStop(0, '#0284c7');
    river.addColorStop(0.5, '#38bdf8');
    river.addColorStop(1, '#0369a1');
    ctx.fillStyle = river;
    ctx.fillRect(0, 245, worldWidth, 40);

    // Reflexo dourado do sol na água
    ctx.fillStyle = 'rgba(253, 224, 71, 0.45)';
    ctx.fillRect(440, 248, 120, 32);

    // Barco a vela felucca na água
    this.drawFeluccaBoat(ctx, 560, 256, time);

    // Palmeiras exuberantes nas margens
    this.drawPalmTree(ctx, 160, 260, 65);
    this.drawPalmTree(ctx, 220, 265, 80);
    this.drawPalmTree(ctx, 840, 260, 70);
    this.drawPalmTree(ctx, 910, 265, 85);

    // Chão / Margem do primeiro plano
    ctx.fillStyle = '#d97706';
    ctx.fillRect(0, 300, worldWidth, 60);
    ctx.fillStyle = '#b45309';
    ctx.fillRect(0, 300, worldWidth, 5);
  }

  // ==========================================================
  // CENÁRIO 3: DUELO CONTRA SETE - CÉU VERMELHO SANGUE (Imagem 2 - Painel 6)
  // ==========================================================
  renderSethColiseum(ctx, camera, worldWidth = 1400, time = 0) {
    // Céu vermelho infernal
    const sky = ctx.createLinearGradient(0, 0, 0, 260);
    sky.addColorStop(0, '#180303');
    sky.addColorStop(0.5, '#450a0a');
    sky.addColorStop(1, '#b91c1c');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, worldWidth, 260);

    // Enorme Sol Vermelho Baixo (Imagem 2 - Painel 6)
    const redSun = ctx.createRadialGradient(880, 180, 20, 880, 180, 90);
    redSun.addColorStop(0, '#fca5a5');
    redSun.addColorStop(0.5, '#ef4444');
    redSun.addColorStop(1, 'rgba(185, 28, 28, 0)');
    ctx.fillStyle = redSun;
    ctx.beginPath();
    ctx.arc(880, 180, 90, 0, Math.PI * 2);
    ctx.fill();

    // Colunas rompidas em ruínas
    for (let x = 120; x < worldWidth; x += 180) {
      this.drawRuinPillar(ctx, x, 300);
    }

    // Chão com arenito rachado
    ctx.fillStyle = '#450a0a';
    ctx.fillRect(0, 300, worldWidth, 60);
    ctx.fillStyle = '#dc2626';
    ctx.fillRect(0, 300, worldWidth, 4);
  }

  // Desenha Pirâmide com face iluminada e sombreada
  drawPyramid(ctx, x, baseY, width, height, lightColor, shadowColor) {
    ctx.save();
    // Face iluminada (esquerda)
    ctx.fillStyle = lightColor;
    ctx.beginPath();
    ctx.moveTo(x, baseY - height);
    ctx.lineTo(x - width / 2, baseY);
    ctx.lineTo(x + width * 0.1, baseY);
    ctx.closePath();
    ctx.fill();

    // Face sombreada (direita)
    ctx.fillStyle = shadowColor;
    ctx.beginPath();
    ctx.moveTo(x, baseY - height);
    ctx.lineTo(x + width * 0.1, baseY);
    ctx.lineTo(x + width / 2, baseY);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  // Estátua Colossal de Anúbis Sentada (Imagem 2 - Painel 2)
  drawColossalAnubisStatue(ctx, x, groundY, mirror = false) {
    ctx.save();
    ctx.translate(x, groundY);
    if (mirror) ctx.scale(-1, 1);

    // Trono de pedra da estátua
    ctx.fillStyle = '#1c1917';
    ctx.fillRect(-22, -100, 44, 100);

    // Corpo colosso de pedra escura
    ctx.fillStyle = '#292524';
    ctx.fillRect(-16, -92, 32, 92);
    // Pernas sentadas com mãos sobre os joelhos
    ctx.fillRect(8, -50, 24, 20);

    // Cabeça de Chacal com orelhas altas pontudas
    ctx.fillStyle = '#1c1917';
    ctx.fillRect(0, -112, 22, 22);
    // Focinho
    ctx.beginPath();
    ctx.moveTo(22, -106);
    ctx.lineTo(36, -102);
    ctx.lineTo(22, -96);
    ctx.fill();
    // Orelha pontuda monumental
    ctx.fillRect(4, -134, 6, 24);

    ctx.restore();
  }

  // Coluna Egípcia com capitel e relevos
  drawTempleColumn(ctx, x, topY, height) {
    const width = 30;
    // Capitel
    ctx.fillStyle = '#d97706';
    ctx.fillRect(x - width / 2 - 5, topY + 12, width + 10, 16);
    ctx.fillStyle = '#1e3a8a';
    ctx.fillRect(x - width / 2 - 3, topY + 16, width + 6, 4);

    // Corpo da coluna
    ctx.fillStyle = '#451a03';
    ctx.fillRect(x - width / 2, topY + 28, width, height - 40);
    ctx.fillStyle = '#78350f';
    ctx.fillRect(x - width / 4, topY + 28, width / 2, height - 40);

    // Faixas douradas
    ctx.fillStyle = '#d97706';
    ctx.fillRect(x - width / 2, topY + 70, width, 4);
    ctx.fillRect(x - width / 2, topY + 140, width, 4);
  }

  // Palmeira estilizada em pixel art
  drawPalmTree(ctx, x, groundY, height) {
    ctx.save();
    ctx.translate(x, groundY);

    // Tronco curvo de palmeira
    ctx.strokeStyle = '#78350f';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(8, -height * 0.5, 4, -height);
    ctx.stroke();

    // Copa com folhas tropicais verdes
    ctx.fillStyle = '#15803d';
    const leaves = [-45, -25, 0, 25, 45, 65];
    leaves.forEach(ang => {
      const rad = (ang * Math.PI) / 180;
      ctx.beginPath();
      ctx.ellipse(4 + Math.sin(rad) * 22, -height - Math.cos(rad) * 12, 18, 7, rad, 0, Math.PI * 2);
      ctx.fill();
    });

    ctx.restore();
  }

  // Barco egípcio felucca com vela triangular
  drawFeluccaBoat(ctx, x, y, time) {
    ctx.save();
    const bob = Math.sin(time * 3) * 2;
    ctx.translate(x, y + bob);

    // Casco do barco
    ctx.fillStyle = '#78350f';
    ctx.beginPath();
    ctx.moveTo(-16, 0);
    ctx.lineTo(16, 0);
    ctx.lineTo(10, 6);
    ctx.lineTo(-10, 6);
    ctx.closePath();
    ctx.fill();

    // Mastro e vela branca triangular
    ctx.fillStyle = '#f8fafc';
    ctx.beginPath();
    ctx.moveTo(0, -22);
    ctx.lineTo(14, -2);
    ctx.lineTo(0, -2);
    ctx.closePath();
    ctx.fill();

    ctx.restore();
  }

  // Pilar em ruínas no santuário de Seth
  drawRuinPillar(ctx, x, groundY) {
    ctx.save();
    ctx.fillStyle = '#27272a';
    ctx.fillRect(x - 12, groundY - 110, 24, 110);
    ctx.fillStyle = '#dc2626';
    ctx.fillRect(x - 12, groundY - 110, 24, 4);
    ctx.restore();
  }
}