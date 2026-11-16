/**
 * Módulo de Renderização de Cenários e Efeitos Visuais
 */
import { CONFIG } from '../config.js';

export class SceneRenderer {
  constructor() {
    this.particles = [];
    this.initParticles();
  }

  initParticles() {
    // Poeira mística dourada em suspensão
    for (let i = 0; i < 40; i++) {
      this.particles.push({
        x: Math.random() * 2000,
        y: Math.random() * CONFIG.VIRTUAL_HEIGHT,
        size: Math.random() * 1.5 + 0.5,
        speedX: (Math.random() - 0.5) * 8,
        speedY: (Math.random() - 0.5) * 6,
        alpha: Math.random() * 0.6 + 0.2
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

  // Renderiza o Grande Templo do Tribunal em Heliópolis
  renderTempleHall(ctx, camera, worldWidth = 1400, time = 0) {
    // 1. Céu estrelado superior (Corpo de Nut)
    ctx.fillStyle = CONFIG.COLORS.DEEP_BLUE;
    ctx.fillRect(0, 0, worldWidth, 90);

    // Estrelas douradas sagradas
    ctx.fillStyle = CONFIG.COLORS.ROYAL_GOLD;
    for (let x = 30; x < worldWidth; x += 65) {
      const y = 20 + ((x * 13) % 55);
      const twinkle = Math.sin(time * 3 + x) * 0.4 + 0.6;
      ctx.globalAlpha = twinkle;
      ctx.fillRect(x, y, 2, 2);
      ctx.fillRect(x - 1, y, 4, 1);
      ctx.fillRect(x, y - 1, 1, 4);
    }
    ctx.globalAlpha = 1.0;

    // 2. Friso superior com hieróglifos estilizados
    ctx.fillStyle = CONFIG.COLORS.SAND_GOLD;
    ctx.fillRect(0, 90, worldWidth, 8);
    ctx.fillStyle = CONFIG.COLORS.LAPIS_BLUE;
    ctx.fillRect(0, 98, worldWidth, 12);
    ctx.fillStyle = CONFIG.COLORS.SAND_GOLD;
    ctx.fillRect(0, 110, worldWidth, 4);

    // 3. Paredes de arenito com blocos entalhados
    ctx.fillStyle = '#2b2318';
    ctx.fillRect(0, 114, worldWidth, CONFIG.VIRTUAL_HEIGHT - 174);

    // Linhas de blocos de pedra
    ctx.strokeStyle = '#1d1710';
    ctx.lineWidth = 1;
    for (let y = 140; y < 300; y += 35) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(worldWidth, y);
      ctx.stroke();
    }
    for (let x = 60; x < worldWidth; x += 110) {
      ctx.beginPath();
      ctx.moveTo(x, 114);
      ctx.lineTo(x, 300);
      ctx.stroke();
    }

    // 4. Grandes Colunas de Lótus / Papiro
    const columnSpacing = 220;
    for (let colX = 80; colX < worldWidth; colX += columnSpacing) {
      this.drawColumn(ctx, colX, 90, 210);
    }

    // 5. Chão / Piso de lajotas polidas do Tribunal
    const floorY = 300;
    ctx.fillStyle = '#3a3224';
    ctx.fillRect(0, floorY, worldWidth, 60);

    // Borda dourada do chão sagrado
    ctx.fillStyle = CONFIG.COLORS.SAND_GOLD;
    ctx.fillRect(0, floorY, worldWidth, 4);

    // Divisões das lajotas
    ctx.strokeStyle = '#221c13';
    ctx.lineWidth = 2;
    for (let x = 0; x < worldWidth; x += 50) {
      ctx.beginPath();
      ctx.moveTo(x, floorY + 4);
      ctx.lineTo(x, CONFIG.VIRTUAL_HEIGHT);
      ctx.stroke();
    }

    // 6. Poeira dourada no ar
    ctx.fillStyle = CONFIG.COLORS.ROYAL_GOLD;
    this.particles.forEach(p => {
      ctx.globalAlpha = p.alpha;
      ctx.fillRect(p.x, p.y, p.size, p.size);
    });
    ctx.globalAlpha = 1.0;
  }

  // Desenha uma coluna egípcia monumental
  drawColumn(ctx, x, topY, height) {
    const width = 28;

    // Capitel de Papiro aberto
    ctx.fillStyle = CONFIG.COLORS.SAND_GOLD;
    ctx.fillRect(x - width / 2 - 6, topY + 10, width + 12, 16);
    ctx.fillStyle = CONFIG.COLORS.LAPIS_BLUE;
    ctx.fillRect(x - width / 2 - 4, topY + 14, width + 8, 4);

    // Fuste da coluna (corpo com sombreamento lateral)
    ctx.fillStyle = '#443725';
    ctx.fillRect(x - width / 2, topY + 26, width, height - 36);

    // Brilho central
    ctx.fillStyle = '#614f36';
    ctx.fillRect(x - width / 4, topY + 26, width / 2, height - 36);

    // Faixas ornamentais
    ctx.fillStyle = CONFIG.COLORS.SAND_GOLD;
    ctx.fillRect(x - width / 2, topY + 60, width, 5);
    ctx.fillRect(x - width / 2, topY + 120, width, 5);

    // Base da coluna
    ctx.fillStyle = '#1e170e';
    ctx.fillRect(x - width / 2 - 4, topY + height - 12, width + 8, 12);
  }
}