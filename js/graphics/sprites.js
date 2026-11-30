/**
 * Renderizador de Sprites Procedurais em Pixel Art 16-bit
 * Desenha os personagens e elementos mitológicos diretamente no Canvas.
 */
import { CONFIG } from '../config.js';

function loadHorusFrames(prefix, count) {
  return Array.from({ length: count }, (_, index) => {
    const image = new Image();
    const path = `../../assets/sprites/horus/${prefix}_${index}.png`;
    image.onerror = () => console.error(`Não foi possível carregar o sprite de Hórus: ${path}`);
    image.src = new URL(path, import.meta.url).href;
    return image;
  });
}

const HORUS_FRAMES = {
  idle: loadHorusFrames('idle', 5),
  walk: loadHorusFrames('walk', 6),
  jump: loadHorusFrames('jump', 5),
  combat: loadHorusFrames('combat', 5)
};

export const Sprites = {
  // HÓRUS (Falcão Real / Jovem Príncipe)
  drawHorus(ctx, x, y, frame = 0, facingRight = true) {
    if (this.drawHorusArtwork(ctx, x, y, frame, facingRight, 'IDLE')) return;

    ctx.save();
    ctx.translate(x, y);
    if (!facingRight) ctx.scale(-1, 1);

    const bob = Math.sin(frame * 6) * 1.5;

    // Sombra no chão
    ctx.fillStyle = 'rgba(0, 0, 0, 0.4)';
    ctx.beginPath();
    ctx.ellipse(0, 0, 10, 4, 0, 0, Math.PI * 2);
    ctx.fill();

    // Pernas / Pés
    ctx.fillStyle = '#b27a3c';
    ctx.fillRect(-6, -12 + bob * 0.2, 4, 12);
    ctx.fillRect(2, -12 - bob * 0.2, 4, 12);

    // Saia Real (Shendyt branca com borda dourada)
    ctx.fillStyle = '#f8f9fa';
    ctx.fillRect(-8, -26 + bob, 16, 15);
    ctx.fillStyle = CONFIG.COLORS.ROYAL_GOLD;
    ctx.fillRect(-8, -26 + bob, 16, 3);
    ctx.fillRect(-2, -23 + bob, 4, 13); // Faixa central

    // Tronco / Peito
    ctx.fillStyle = '#c68a4c';
    ctx.fillRect(-7, -40 + bob, 14, 15);

    // Colar Usekh (Ouro e Lápis-lazúli)
    ctx.fillStyle = CONFIG.COLORS.LAPIS_BLUE;
    ctx.fillRect(-8, -42 + bob, 16, 5);
    ctx.fillStyle = CONFIG.COLORS.ROYAL_GOLD;
    ctx.fillRect(-7, -40 + bob, 14, 2);

    // Cabeça de Falcão / Rosto
    ctx.fillStyle = '#e8d8b8';
    ctx.fillRect(-5, -52 + bob, 11, 11);

    // Bico curvado de falcão
    ctx.fillStyle = CONFIG.COLORS.ROYAL_GOLD;
    ctx.beginPath();
    ctx.moveTo(6, -48 + bob);
    ctx.lineTo(13, -46 + bob);
    ctx.lineTo(6, -43 + bob);
    ctx.fill();

    // Olho de Hórus (Marcação ritual negra)
    ctx.fillStyle = '#000';
    ctx.fillRect(2, -50 + bob, 3, 3);
    ctx.fillRect(1, -47 + bob, 5, 1);
    ctx.fillRect(4, -46 + bob, 1, 3);

    // Toca real (Nemes) / Coroa Branca (Hedjet)
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.moveTo(-6, -52 + bob);
    ctx.lineTo(0, -66 + bob);
    ctx.lineTo(5, -52 + bob);
    ctx.fill();
    ctx.fillStyle = CONFIG.COLORS.ROYAL_GOLD;
    ctx.fillRect(-1, -67 + bob, 2, 4);

    ctx.restore();
  },

  drawHorusArtwork(ctx, x, y, frame, facingRight, state, actionTimer = 0) {
    let frames;
    let index;

    if (state === 'ATTACK') {
      frames = HORUS_FRAMES.combat;
      const progress = Math.max(0, Math.min(1, (0.28 - actionTimer) / 0.28));
      index = Math.min(frames.length - 1, Math.floor(progress * frames.length));
    } else if (state === 'WALK' || state === 'RUN') {
      frames = HORUS_FRAMES.walk;
      index = Math.floor(frame) % frames.length;
    } else if (state === 'JUMP' || state === 'FALL' || state === 'DODGE') {
      frames = HORUS_FRAMES.jump;
      index = state === 'FALL' ? 3 : Math.floor(frame * 1.5) % frames.length;
    } else {
      frames = HORUS_FRAMES.idle;
      const idlePose = [0, 1, 2, 4];
      index = state === 'GUARD' ? 4 : idlePose[Math.floor(frame / 5) % idlePose.length];
    }

    const image = frames[index];
    if (!image.complete || image.naturalWidth === 0) return false;

    const height = 76;
    const width = image.naturalWidth * height / image.naturalHeight;

    ctx.save();
    ctx.translate(x, y);
    if (!facingRight) ctx.scale(-1, 1);

    ctx.fillStyle = 'rgba(0, 0, 0, 0.4)';
    ctx.beginPath();
    ctx.ellipse(0, 0, 11, 4, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.drawImage(image, -width / 2, -height, width, height);
    ctx.restore();
    return true;
  },

  // SETH (Animal do Deserto / Sha Vermelho)
  drawSeth(ctx, x, y, frame = 0, facingRight = true) {
    ctx.save();
    ctx.translate(x, y);
    if (!facingRight) ctx.scale(-1, 1);

    const bob = Math.sin(frame * 5) * 1.5;

    // Sombra
    ctx.fillStyle = 'rgba(0, 0, 0, 0.4)';
    ctx.beginPath();
    ctx.ellipse(0, 0, 13, 5, 0, 0, Math.PI * 2);
    ctx.fill();

    // Pernas musculosas
    ctx.fillStyle = '#8b2612';
    ctx.fillRect(-8, -14 + bob * 0.2, 5, 14);
    ctx.fillRect(3, -14 - bob * 0.2, 5, 14);

    // Cauda bifurcada de Seth
    ctx.strokeStyle = '#8b2612';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-7, -26 + bob);
    ctx.quadraticCurveTo(-20, -32 + bob, -18, -48 + bob);
    ctx.stroke();
    // Ponta em forma de flecha/garfo
    ctx.fillStyle = '#5a1306';
    ctx.fillRect(-22, -52 + bob, 8, 4);

    // Saia guerreira preta e vermelha
    ctx.fillStyle = '#1c1c1c';
    ctx.fillRect(-9, -28 + bob, 18, 15);
    ctx.fillStyle = '#c85a32';
    ctx.fillRect(-9, -28 + bob, 18, 3);

    // Tronco avermelhado imponente
    ctx.fillStyle = '#9e3018';
    ctx.fillRect(-8, -44 + bob, 16, 17);

    // Colar de guerra dourado
    ctx.fillStyle = CONFIG.COLORS.ROYAL_GOLD;
    ctx.fillRect(-9, -46 + bob, 18, 4);

    // Cabeça do animal de Seth (focinho longo curvado)
    ctx.fillStyle = '#8b2612';
    ctx.fillRect(-6, -56 + bob, 14, 12);

    // Focinho caído
    ctx.beginPath();
    ctx.moveTo(8, -52 + bob);
    ctx.lineTo(18, -48 + bob);
    ctx.lineTo(8, -44 + bob);
    ctx.fill();

    // Orelhas retangulares características de Seth
    ctx.fillStyle = '#671607';
    ctx.fillRect(-4, -68 + bob, 4, 13);
    ctx.fillRect(4, -68 + bob, 4, 13);

    // Olho penetrante carmesim
    ctx.fillStyle = '#ff2a2a';
    ctx.fillRect(4, -54 + bob, 3, 3);

    // Cetro Was na mão
    ctx.fillStyle = CONFIG.COLORS.ROYAL_GOLD;
    ctx.fillRect(12, -45 + bob, 3, 45);
    ctx.fillRect(10, -50 + bob, 7, 5); // Cabeça do cetro

    ctx.restore();
  },

  // RÁ / PRÉ-HARAKHTI NO TRONO DIVINO
  drawRaOnThrone(ctx, x, y, frame = 0) {
    ctx.save();
    ctx.translate(x, y);

    // Base e espaldar do Trono Celestial
    ctx.fillStyle = CONFIG.COLORS.LAPIS_BLUE;
    ctx.fillRect(-28, -60, 56, 60);
    ctx.fillStyle = CONFIG.COLORS.ROYAL_GOLD;
    ctx.fillRect(-26, -58, 52, 6);
    ctx.fillRect(-26, -6, 52, 6);
    ctx.fillRect(-26, -58, 6, 52);
    ctx.fillRect(20, -58, 6, 52);

    // Corpo sentado de Rá
    ctx.fillStyle = '#f8f9fa'; // Veste divina branca
    ctx.fillRect(-16, -35, 32, 35);
    ctx.fillStyle = '#c68a4c';
    ctx.fillRect(-12, -46, 24, 14);

    // Cabeça de falcão solar
    ctx.fillStyle = '#e8d8b8';
    ctx.fillRect(-8, -56, 16, 12);
    ctx.fillStyle = CONFIG.COLORS.ROYAL_GOLD;
    ctx.beginPath();
    ctx.moveTo(8, -52);
    ctx.lineTo(14, -50);
    ctx.lineTo(8, -47);
    ctx.fill();

    // Grande Disco Solar (Aton / Rá) com halo brilhante
    const glow = Math.sin(frame * 4) * 3;
    const grad = ctx.createRadialGradient(0, -74, 5, 0, -74, 18 + glow);
    grad.addColorStop(0, '#fff4b8');
    grad.addColorStop(0.5, '#ff9900');
    grad.addColorStop(1, 'rgba(255, 100, 0, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(0, -74, 18 + glow, 0, Math.PI * 2);
    ctx.fill();

    // Disco sólido com Uraeus (serpente sagrada)
    ctx.fillStyle = '#ff4500';
    ctx.beginPath();
    ctx.arc(0, -74, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = CONFIG.COLORS.ROYAL_GOLD;
    ctx.fillRect(-2, -88, 4, 8); // Cabeça da serpente

    ctx.restore();
  },

  // THOTH (Escriba de Cabeça de Íbis)
  drawThoth(ctx, x, y, frame = 0) {
    ctx.save();
    ctx.translate(x, y);

    const bob = Math.sin(frame * 4) * 1;

    // Sombra
    ctx.fillStyle = 'rgba(0, 0, 0, 0.4)';
    ctx.beginPath();
    ctx.ellipse(0, 0, 9, 3.5, 0, 0, Math.PI * 2);
    ctx.fill();

    // Veste longa de linho
    ctx.fillStyle = '#e2e8f0';
    ctx.fillRect(-6, -26 + bob, 12, 26);
    ctx.fillStyle = CONFIG.COLORS.LAPIS_BLUE;
    ctx.fillRect(-6, -26 + bob, 12, 3);

    // Tronco
    ctx.fillStyle = '#b87c48';
    ctx.fillRect(-5, -38 + bob, 10, 13);

    // Cabeça de Íbis (preta e cinza com bico longo recurvado)
    ctx.fillStyle = '#2d3748';
    ctx.fillRect(-4, -48 + bob, 8, 11);

    // Bico longo recurvado de íbis
    ctx.strokeStyle = '#1a202c';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(3, -44 + bob);
    ctx.quadraticCurveTo(12, -42 + bob, 16, -34 + bob);
    ctx.stroke();

    // Disco Lunar e Crescente sobre a cabeça
    ctx.fillStyle = '#edf2f7';
    ctx.beginPath();
    ctx.arc(0, -53 + bob, 5, 0, Math.PI * 2);
    ctx.fill();

    // Rolo de papiro na mão
    ctx.fillStyle = '#fef3c7';
    ctx.fillRect(5, -28 + bob, 8, 4);

    ctx.restore();
  },

  // TOCHA DE TEMPLO COM FOGO FLICKER
  drawTorch(ctx, x, y, frame = 0) {
    ctx.save();
    ctx.translate(x, y);

    // Suporte de bronze na parede
    ctx.fillStyle = '#4a3728';
    ctx.fillRect(-3, 0, 6, 25);
    ctx.fillStyle = '#8c6d48';
    ctx.fillRect(-5, -6, 10, 7);

    // Luz ambiente ao redor
    const f = Math.sin(frame * 12 + x) * 2;
    const grad = ctx.createRadialGradient(0, -12, 2, 0, -12, 30 + f);
    grad.addColorStop(0, 'rgba(255, 200, 50, 0.45)');
    grad.addColorStop(0.5, 'rgba(255, 100, 20, 0.15)');
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(0, -12, 30 + f, 0, Math.PI * 2);
    ctx.fill();

    // Labareda
    ctx.fillStyle = '#ff4500';
    ctx.beginPath();
    ctx.ellipse(0, -10 + f * 0.4, 4 + f * 0.2, 8 + f * 0.5, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#ffd700';
    ctx.beginPath();
    ctx.ellipse(0, -9 + f * 0.3, 2, 5, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  },

  // O OLHO SAGRADO (UDJAT) FLUTUANTE
  drawEyeOfHorus(ctx, x, y, frame = 0) {
    ctx.save();
    ctx.translate(x, y + Math.sin(frame * 4) * 3);

    // Brilho místico
    const grad = ctx.createRadialGradient(0, 0, 2, 0, 0, 16);
    grad.addColorStop(0, 'rgba(249, 216, 119, 0.8)');
    grad.addColorStop(1, 'rgba(249, 216, 119, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(0, 0, 16, 0, Math.PI * 2);
    ctx.fill();

    // Contorno dourado do olho
    ctx.strokeStyle = CONFIG.COLORS.ROYAL_GOLD;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-10, 0);
    ctx.quadraticCurveTo(0, -8, 10, 0);
    ctx.quadraticCurveTo(0, 8, -10, 0);
    ctx.stroke();

    // Íris de Lápis-lazúli
    ctx.fillStyle = CONFIG.COLORS.LAPIS_BLUE;
    ctx.beginPath();
    ctx.arc(0, 0, 3.5, 0, Math.PI * 2);
    ctx.fill();

    // Pupila de obsidiana
    ctx.fillStyle = '#000';
    ctx.beginPath();
    ctx.arc(0, 0, 1.8, 0, Math.PI * 2);
    ctx.fill();

    // Marcação espiralada inferior de falcão
    ctx.beginPath();
    ctx.moveTo(2, 6);
    ctx.lineTo(2, 12);
    ctx.moveTo(-2, 6);
    ctx.quadraticCurveTo(-6, 9, -5, 12);
    ctx.stroke();

    ctx.restore();
  }
};