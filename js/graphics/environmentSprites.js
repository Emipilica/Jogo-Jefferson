/**
 * ENNEAD - Renderizador de Cenários, Natureza e Elementos Interativos em Pixel Art 16-bit
 * Fornece os elementos visuais para a Primeira Fase: "O Trono Interrompido"
 */
import { CONFIG } from '../config.js';

export const EnvironmentSprites = {
  // 1. ÁGUA ANIMADA DO RIO NILO COM REFLEXOS E ONDAS
  drawNileWater(ctx, x, y, width, height, time = 0) {
    ctx.save();
    
    // Gradiente profundo do rio sagrado
    const waterGrad = ctx.createLinearGradient(x, y, x, y + height);
    waterGrad.addColorStop(0, '#1a4e75');
    waterGrad.addColorStop(0.25, '#123957');
    waterGrad.addColorStop(0.7, '#0b2438');
    waterGrad.addColorStop(1, '#05111b');
    ctx.fillStyle = waterGrad;
    ctx.fillRect(x, y, width, height);

    // Linha de superfície com ondas de multi-frequência
    ctx.fillStyle = '#38bdf8';
    for (let px = x; px < x + width; px += 4) {
      const wave = Math.sin(time * 3 + px * 0.04) * 2.5 + Math.cos(time * 5 + px * 0.08) * 1.5;
      ctx.fillRect(px, y + wave, 4, 2);
    }

    // Crista luminosa e reflexos solares dourados
    ctx.fillStyle = '#fef08a';
    for (let px = x + 10; px < x + width; px += 48) {
      const glintX = px + Math.sin(time * 2 + px) * 12;
      const wave = Math.sin(time * 3 + glintX * 0.04) * 2.5;
      ctx.fillRect(glintX, y + wave + 1, 6, 1.5);
    }

    // Ondulações e faixas de correnteza submersas
    ctx.fillStyle = 'rgba(56, 189, 248, 0.25)';
    for (let row = 8; row < height - 6; row += 12) {
      const speed = (row % 2 === 0 ? 1 : -0.7) * 20;
      const offset = (time * speed) % 60;
      for (let px = x - 60 + offset; px < x + width; px += 50) {
        ctx.fillRect(px, y + row, 20, 2);
      }
    }

    ctx.restore();
  },

  // 2. MOITAS DE PAPIRO SAGRADO QUE BALANÇAM AO VENTO
  drawPapyrusCluster(ctx, x, y, time = 0, count = 5) {
    ctx.save();
    ctx.translate(x, y);

    for (let i = 0; i < count; i++) {
      const stalkX = (i - count / 2) * 8;
      const height = 45 + (i % 3) * 12;
      const wind = Math.sin(time * 2.5 + i * 1.2 + x * 0.02) * (4 + i);

      // Caule verde-oliva
      ctx.strokeStyle = i % 2 === 0 ? '#2d6a4f' : '#40916c';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(stalkX, 0);
      ctx.quadraticCurveTo(stalkX + wind * 0.4, -height * 0.5, stalkX + wind, -height);
      ctx.stroke();

      // Umbelas feixe de fios (inflorescência do papiro)
      const tipX = stalkX + wind;
      const tipY = -height;
      ctx.strokeStyle = '#52b788';
      ctx.lineWidth = 1;

      for (let f = -4; f <= 4; f++) {
        const spread = f * 3.5;
        const droop = Math.abs(f) * 2.5;
        ctx.beginPath();
        ctx.moveTo(tipX, tipY);
        ctx.lineTo(tipX + spread + wind * 0.3, tipY - 8 + droop);
        ctx.stroke();
      }
    }

    ctx.restore();
  },

  // 3. PALMEIRA EGÍPCIA MONUMENTAL (16-BIT)
  drawPalmTree(ctx, x, y, time = 0) {
    ctx.save();
    ctx.translate(x, y);

    const trunkHeight = 130;
    const trunkLean = Math.sin(time * 1.5 + x * 0.01) * 3;

    // Tronco texturizado com nós
    ctx.strokeStyle = '#78350f';
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(trunkLean * 0.4, -trunkHeight * 0.5, trunkLean, -trunkHeight);
    ctx.stroke();

    // Faixas horizontais do tronco de palmeira
    ctx.strokeStyle = '#451a03';
    ctx.lineWidth = 2;
    for (let h = 10; h < trunkHeight - 10; h += 10) {
      const tx = (trunkLean * (h / trunkHeight));
      ctx.beginPath();
      ctx.moveTo(tx - 5, -h);
      ctx.lineTo(tx + 5, -h);
      ctx.stroke();
    }

    // Copa / Folhas de Palmeira
    const crownX = trunkLean;
    const crownY = -trunkHeight;

    // Cachos de tâmaras douradas
    ctx.fillStyle = '#b45309';
    ctx.beginPath();
    ctx.arc(crownX - 4, crownY + 4, 4, 0, Math.PI * 2);
    ctx.arc(crownX + 4, crownY + 4, 4, 0, Math.PI * 2);
    ctx.fill();

    // Frondes arqueadas
    const fronds = [
      { angle: -0.85, len: 48 },
      { angle: -0.45, len: 54 },
      { angle: -0.1,  len: 50 },
      { angle: 0.3,   len: 52 },
      { angle: 0.7,   len: 46 },
      { angle: 1.1,   len: 42 },
      { angle: -1.2,  len: 40 },
    ];

    fronds.forEach((frond, idx) => {
      const sway = Math.sin(time * 2 + idx + x * 0.05) * 0.08;
      const rad = frond.angle + sway;
      const endX = crownX + Math.cos(rad) * frond.len;
      const endY = crownY + Math.sin(rad) * frond.len * 0.65;

      // Haste central
      ctx.strokeStyle = '#15803d';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(crownX, crownY);
      ctx.quadraticCurveTo((crownX + endX) / 2, crownY - 12, endX, endY);
      ctx.stroke();

      // Folíolos pixelados
      ctx.strokeStyle = idx % 2 === 0 ? '#16a34a' : '#22c55e';
      ctx.lineWidth = 1.5;
      for (let s = 0.2; s <= 1.0; s += 0.15) {
        const px = crownX + (endX - crownX) * s;
        const py = crownY - 12 * Math.sin(s * Math.PI) + (endY - crownY) * s;
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(px - 6, py + 8);
        ctx.moveTo(px, py);
        ctx.lineTo(px + 6, py + 8);
        ctx.stroke();
      }
    });

    ctx.restore();
  },

  // 4. PLATAFORMA DE BLOCOS DE ARENITO POLIDO / RUÍNAS
  drawStonePlatform(ctx, x, y, width, height = 24) {
    ctx.save();
    
    // Base de arenito
    ctx.fillStyle = '#7c5e37';
    ctx.fillRect(x, y, width, height);

    // Superfície superior com desgaste
    ctx.fillStyle = '#a6824f';
    ctx.fillRect(x, y, width, 4);

    // Sombra inferior
    ctx.fillStyle = '#42311c';
    ctx.fillRect(x, y + height - 4, width, 4);

    // Junta entre blocos verticais
    ctx.strokeStyle = '#322414';
    ctx.lineWidth = 2;
    for (let bx = x + 32; bx < x + width; bx += 32) {
      ctx.beginPath();
      ctx.moveTo(bx, y);
      ctx.lineTo(bx, y + height);
      ctx.stroke();
    }

    // Friso decorativo egípcio na borda superior
    ctx.fillStyle = CONFIG.COLORS.SAND_GOLD;
    for (let bx = x + 4; bx < x + width - 4; bx += 16) {
      ctx.fillRect(bx, y + 2, 8, 2);
    }

    ctx.restore();
  },

  // 5. VASO / ÂNFORA CERÂMICA INTERATIVA
  drawUrn(ctx, x, y, isInspected = false) {
    ctx.save();
    ctx.translate(x, y);

    // Sombra
    ctx.fillStyle = 'rgba(0,0,0,0.3)';
    ctx.beginPath();
    ctx.ellipse(0, 0, 7, 2.5, 0, 0, Math.PI * 2);
    ctx.fill();

    // Corpo cerâmico da ânfora
    ctx.fillStyle = '#c85a32'; // Terracota
    ctx.beginPath();
    ctx.moveTo(-5, 0);
    ctx.lineTo(-7, -8);
    ctx.lineTo(-6, -18);
    ctx.lineTo(-3, -22);
    ctx.lineTo(3, -22);
    ctx.lineTo(6, -18);
    ctx.lineTo(7, -8);
    ctx.lineTo(5, 0);
    ctx.closePath();
    ctx.fill();

    // Faixas ornamentais em ocre e azul
    ctx.fillStyle = CONFIG.COLORS.ROYAL_GOLD;
    ctx.fillRect(-6, -14, 12, 2.5);
    ctx.fillStyle = CONFIG.COLORS.LAPIS_BLUE;
    ctx.fillRect(-5, -9, 10, 2);

    // Borda superior
    ctx.fillStyle = '#9c3d1b';
    ctx.fillRect(-4, -23, 8, 2);

    // Brilho dourado se contém pista
    if (!isInspected) {
      ctx.fillStyle = 'rgba(249, 216, 119, 0.7)';
      ctx.fillRect(-1, -12, 2, 2);
    }

    ctx.restore();
  },

  // 6. PUZZLE MECÂNICO HIDRÁULICO: "O CAMINHO DAS ÁGUAS"
  // Desenha os anéis giratórios do canal de água
  drawChannelSegment(ctx, x, y, angleDeg, isFlowing = false) {
    ctx.save();
    ctx.translate(x, y);

    // Anel externo de pedra esculpida com hieróglifos
    ctx.fillStyle = '#4a3b2c';
    ctx.beginPath();
    ctx.arc(0, 0, 22, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = CONFIG.COLORS.ROYAL_GOLD;
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Marcas de engrenagem / dentes na borda
    ctx.fillStyle = '#2d2218';
    for (let a = 0; a < Math.PI * 2; a += Math.PI / 4) {
      const gx = Math.cos(a) * 20;
      const gy = Math.sin(a) * 20;
      ctx.fillRect(gx - 2, gy - 2, 4, 4);
    }

    // Calha interna girada
    ctx.rotate((angleDeg * Math.PI) / 180);

    // Base da calha
    ctx.fillStyle = '#1c150e';
    ctx.fillRect(-18, -6, 36, 12);

    // Se estiver alinhado e fluindo água
    if (isFlowing) {
      ctx.fillStyle = '#38bdf8';
      ctx.fillRect(-18, -4, 36, 8);
      ctx.fillStyle = '#f0f9ff';
      ctx.fillRect(-18, -1, 36, 2);
    } else {
      ctx.fillStyle = '#382e22';
      ctx.fillRect(-18, -3, 36, 6);
    }

    // Indicador da seta de fluxo entalhada
    ctx.fillStyle = CONFIG.COLORS.ROYAL_GOLD;
    ctx.beginPath();
    ctx.moveTo(12, 0);
    ctx.lineTo(6, -4);
    ctx.lineTo(6, 4);
    ctx.closePath();
    ctx.fill();

    ctx.restore();
  },

  // Alavanca de bronze/pedra do mecanismo
  drawLever(ctx, x, y, isPulled = false) {
    ctx.save();
    ctx.translate(x, y);

    // Base de fixação
    ctx.fillStyle = '#3d2b14';
    ctx.fillRect(-10, 0, 20, 8);
    ctx.fillStyle = CONFIG.COLORS.ROYAL_GOLD;
    ctx.fillRect(-8, 1, 16, 2);

    // Haste da alavanca
    ctx.strokeStyle = '#b45309';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(0, 4);
    if (isPulled) {
      ctx.lineTo(16, -14); // Puxada para a direita
    } else {
      ctx.lineTo(-12, -22); // Posição ereta inicial
    }
    ctx.stroke();

    // Manopla de ouro
    ctx.fillStyle = CONFIG.COLORS.ROYAL_GOLD;
    const tipX = isPulled ? 16 : -12;
    const tipY = isPulled ? -14 : -22;
    ctx.beginPath();
    ctx.arc(tipX, tipY, 4.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  },

  // Comporta de pedra com roldanas de madeira
  drawSluiceGate(ctx, x, y, openAmount = 0, time = 0) {
    ctx.save();
    ctx.translate(x, y);

    // Altura da abertura (0 = fechada, 1 = totalmente erguida)
    const liftY = -openAmount * 48;

    // Colunas laterais da estrutura
    ctx.fillStyle = '#4a3b2c';
    ctx.fillRect(-22, -64, 8, 72);
    ctx.fillRect(14, -64, 8, 72);

    // Viga superior de madeira e bronze com roldana
    ctx.fillStyle = '#78350f';
    ctx.fillRect(-24, -68, 48, 8);
    ctx.fillStyle = CONFIG.COLORS.ROYAL_GOLD;
    ctx.beginPath();
    ctx.arc(0, -64, 6, 0, Math.PI * 2);
    ctx.fill();

    // Correntes de sustentação
    ctx.strokeStyle = '#a1a1aa';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(-6, -64);
    ctx.lineTo(-6, liftY - 4);
    ctx.moveTo(6, -64);
    ctx.lineTo(6, liftY - 4);
    ctx.stroke();

    // Laje maciça da comporta de pedra
    ctx.fillStyle = '#634a31';
    ctx.fillRect(-14, liftY, 28, 52);
    ctx.strokeStyle = '#271c10';
    ctx.lineWidth = 2;
    ctx.strokeRect(-14, liftY, 28, 52);

    // Hieróglifo do Deus Hapi (divindade do Nilo e das cheias)
    ctx.fillStyle = CONFIG.COLORS.ROYAL_GOLD;
    ctx.fillRect(-8, liftY + 12, 16, 3);
    ctx.fillRect(-2, liftY + 8, 4, 18);
    ctx.fillRect(-8, liftY + 22, 16, 3);

    // Se estiver aberta, jorra água cristalina por baixo
    if (openAmount > 0.3) {
      ctx.fillStyle = '#38bdf8';
      ctx.fillRect(-14, liftY + 52, 28, -liftY - 4);

      // Espuma e respingos d'água na base
      ctx.fillStyle = '#ffffff';
      for (let s = -12; s <= 12; s += 4) {
        const splash = Math.sin(time * 15 + s) * 3;
        ctx.fillRect(s, 6 + splash, 3, 2);
      }
    }

    ctx.restore();
  },

  // 7. ALTAR SAGRADO DE QUEMIS (CHEMMIS) E PRIMEIRO PERGAMINHO
  drawChemmisAltar(ctx, x, y, time = 0, isCollected = false) {
    ctx.save();
    ctx.translate(x, y);

    // Base do pedestal de arenito sagrado
    ctx.fillStyle = '#59442b';
    ctx.fillRect(-24, 0, 48, 18);
    ctx.fillStyle = '#7a5d3b';
    ctx.fillRect(-20, -14, 40, 14);

    // Friso dourado com relevos de flor de lótus
    ctx.fillStyle = CONFIG.COLORS.ROYAL_GOLD;
    ctx.fillRect(-24, 0, 48, 3);
    ctx.fillRect(-20, -14, 40, 2);

    // Flor de Lótus esculpida no centro
    ctx.fillStyle = '#ec4899';
    ctx.beginPath();
    ctx.moveTo(0, -10);
    ctx.lineTo(-4, -4);
    ctx.lineTo(4, -4);
    ctx.closePath();
    ctx.fill();

    // Se o pergaminho ainda não foi coletado, desenha-o flutuando
    if (!isCollected) {
      const floatY = Math.sin(time * 3) * 4 - 32;

      // Halo e partículas douradas ao redor do pergaminho
      const grad = ctx.createRadialGradient(0, floatY, 2, 0, floatY, 24);
      grad.addColorStop(0, 'rgba(249, 216, 119, 0.7)');
      grad.addColorStop(0.5, 'rgba(229, 179, 82, 0.25)');
      grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(0, floatY, 24, 0, Math.PI * 2);
      ctx.fill();

      // Rolo de papiro sagrado enrolado com laço de linho
      ctx.fillStyle = '#fef3c7'; // Papiro claro
      ctx.fillRect(-10, floatY - 4, 20, 8);
      ctx.fillStyle = '#d97706'; // Hastes de madeira nas pontas
      ctx.fillRect(-12, floatY - 6, 2, 12);
      ctx.fillRect(10, floatY - 6, 2, 12);

      // Selo real dourado
      ctx.fillStyle = CONFIG.COLORS.ROYAL_GOLD;
      ctx.fillRect(-3, floatY - 2, 6, 4);

      // Partículas ascendentes de luz
      for (let p = 0; p < 4; p++) {
        const px = Math.sin(time * 4 + p * 1.5) * 12;
        const py = floatY - 10 - ((time * 20 + p * 10) % 25);
        ctx.fillStyle = CONFIG.COLORS.ROYAL_GOLD;
        ctx.fillRect(px, py, 1.5, 1.5);
      }
    } else {
      // Vaso de oferendas de Ísis no lugar
      ctx.fillStyle = CONFIG.COLORS.ROYAL_GOLD;
      ctx.beginPath();
      ctx.arc(0, -18, 5, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }
};
