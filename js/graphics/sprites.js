/**
 * Renderizador de Sprites em Pixel Art 16-bit
 * Fielmente baseado no Lineup de Personagens e Artes do Jogo (Imagens de Referência)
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
    ctx.fillStyle = 'rgba(0, 0, 0, 0.45)';
    ctx.beginPath();
    ctx.ellipse(0, 0, 14, 5, 0, 0, Math.PI * 2);
    ctx.fill();

    // 1. Capa Azul esvoaçante nas costas (conforme visto na gameplay)
    ctx.fillStyle = '#1e40af';
    ctx.beginPath();
    const capeFlutter = Math.sin(frame * 8) * 4;
    ctx.moveTo(-6, -42 + bob);
    ctx.quadraticCurveTo(-22 + capeFlutter, -28 + bob, -26 + capeFlutter * 1.5, -4 + bob);
    ctx.lineTo(-14 + capeFlutter, -2 + bob);
    ctx.quadraticCurveTo(-10, -20 + bob, -2, -36 + bob);
    ctx.fill();

    // 2. AURA CIANA BRILHANTE (Contorno Mágico de Hórus - Imagem 5)
    ctx.save();
    ctx.shadowColor = '#00f0ff';
    ctx.shadowBlur = 10;
    ctx.strokeStyle = '#00f0ff';
    ctx.lineWidth = 1.5;

    // Pernas atléticas
    ctx.fillStyle = '#b4733c'; // Pele bronzeada divina
    ctx.fillRect(-7, -15 + bob * 0.2, 5, 15);
    ctx.fillRect(3, -15 - bob * 0.2, 5, 15);
    // Tornozeleiras de ouro
    ctx.fillStyle = '#fbbf24';
    ctx.fillRect(-8, -4, 6, 3);
    ctx.fillRect(2, -4, 6, 3);

    // Shendyt Real (Saia pregueada branca com detalhes azuis e cinto dourado)
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(-9, -29 + bob, 18, 16);
    ctx.fillStyle = '#2563eb'; // Faixas azuis
    ctx.fillRect(-9, -29 + bob, 18, 3);
    ctx.fillRect(-2, -26 + bob, 4, 15);
    ctx.fillStyle = '#f59e0b'; // Cinto de ouro com fecho
    ctx.fillRect(-4, -29 + bob, 8, 4);

    // Tronco / Peito
    ctx.fillStyle = '#b4733c';
    ctx.fillRect(-8, -45 + bob, 16, 17);

    // Braço esquerdo segurando o Ankh dourado
    ctx.fillStyle = '#fbbf24';
    ctx.fillRect(-12, -38 + bob, 4, 12);
    // Ankh na mão esquerda
    this.drawSmallAnkh(ctx, -14, -26 + bob);

    // Colar Usekh largo (Ouro, lápis-lazúli e turquesa)
    ctx.fillStyle = '#2563eb';
    ctx.fillRect(-9, -47 + bob, 18, 6);
    ctx.fillStyle = '#fbbf24';
    ctx.fillRect(-8, -45 + bob, 16, 2);

    // Cabeça de Falcão
    ctx.fillStyle = '#f1f5f9';
    ctx.fillRect(-6, -58 + bob, 13, 12);

    // Bico curvo de ave de rapina
    ctx.fillStyle = '#f59e0b';
    ctx.beginPath();
    ctx.moveTo(7, -54 + bob);
    ctx.lineTo(15, -51 + bob);
    ctx.lineTo(7, -47 + bob);
    ctx.fill();

    // Olho de Hórus (marcação sacra negra característica)
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(3, -56 + bob, 3, 3);
    ctx.fillRect(2, -53 + bob, 5, 1);
    ctx.fillRect(5, -52 + bob, 1, 4);

    // Nemes Real Azul e Dourado
    ctx.fillStyle = '#1e3a8a';
    ctx.fillRect(-8, -58 + bob, 5, 16);
    ctx.fillStyle = '#f59e0b';
    ctx.fillRect(-8, -52 + bob, 5, 2);

    // COROA REAL DUPLA (Pschent / Atef com plumas brancas e vermelhas - Imagem 5)
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.moveTo(-6, -58 + bob);
    ctx.lineTo(0, -78 + bob);
    ctx.lineTo(6, -58 + bob);
    ctx.fill();
    // Plumas vermelhas de Osíris nas laterais
    ctx.fillStyle = '#dc2626';
    ctx.fillRect(-8, -74 + bob, 3, 12);
    ctx.fillRect(5, -74 + bob, 3, 12);
    // Uraeus na fronte
    ctx.fillStyle = '#fbbf24';
    ctx.fillRect(-1, -79 + bob, 3, 4);

    // Disco solar na coroa (conforme visto na gameplay)
    ctx.fillStyle = '#ef4444';
    ctx.beginPath();
    ctx.arc(0, -82 + bob, 5, 0, Math.PI * 2);
    ctx.fill();

    // Braço direito empunhando o Longo Cetro Was Dourado
    ctx.fillStyle = '#fbbf24';
    ctx.fillRect(12, -56 + bob, 3, 62); // Haste longa
    // Cabeça zoomórfica do Was no topo
    ctx.fillRect(9, -62 + bob, 8, 6);
    ctx.fillRect(14, -66 + bob, 3, 5);
    // Base bifurcada do Was
    ctx.fillRect(10, 4 + bob, 7, 3);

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

    // Sombra no chão
    ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
    ctx.beginPath();
    ctx.ellipse(0, 0, 16, 6, 0, 0, Math.PI * 2);
    ctx.fill();

    // 1. AURA VERMELHA/CARMESIM BRILHANTE (Contorno do Deus do Caos - Imagem 5)
    ctx.save();
    ctx.shadowColor = '#ff1e00';
    ctx.shadowBlur = 12;
    ctx.strokeStyle = '#ff1e00';
    ctx.lineWidth = 2;

    // Cauda bifurcada de Seth
    ctx.strokeStyle = '#27272a';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-6, -30 + bob);
    ctx.quadraticCurveTo(-22, -38 + bob, -20, -56 + bob);
    ctx.stroke();
    ctx.fillStyle = '#dc2626';
    ctx.fillRect(-24, -60 + bob, 8, 4);

    // Pernas musculosas de obsidiana/cinza escuro
    ctx.fillStyle = '#27272a';
    ctx.fillRect(-8, -16 + bob * 0.2, 6, 16);
    ctx.fillRect(3, -16 - bob * 0.2, 6, 16);
    // Tornozeleiras de ouro
    ctx.fillStyle = '#fbbf24';
    ctx.fillRect(-9, -4, 7, 3);
    ctx.fillRect(2, -4, 7, 3);

    // Shendyt Guerreira Vermelha e Dourada
    ctx.fillStyle = '#991b1b';
    ctx.fillRect(-10, -32 + bob, 20, 18);
    ctx.fillStyle = '#f59e0b';
    ctx.fillRect(-10, -32 + bob, 20, 3);
    ctx.fillRect(-3, -29 + bob, 6, 16);

    // Tronco cinza escuro/carvão
    ctx.fillStyle = '#27272a';
    ctx.fillRect(-9, -50 + bob, 18, 19);

    // Colar largo dourado com pedras vermelhas
    ctx.fillStyle = '#fbbf24';
    ctx.fillRect(-10, -52 + bob, 20, 6);
    ctx.fillStyle = '#dc2626';
    ctx.fillRect(-9, -50 + bob, 18, 2);

    // Braço esquerdo segurando o Ankh
    ctx.fillStyle = '#27272a';
    ctx.fillRect(-14, -44 + bob, 5, 14);
    this.drawSmallAnkh(ctx, -16, -30 + bob);

    // Cabeça do Animal de Seth (Sha)
    ctx.fillStyle = '#18181b';
    ctx.fillRect(-7, -66 + bob, 16, 16);

    // Focinho longo curvado para baixo
    ctx.beginPath();
    ctx.moveTo(9, -61 + bob);
    ctx.lineTo(24, -57 + bob);
    ctx.lineTo(9, -51 + bob);
    ctx.fill();

    // ORELHAS RETANGULARES VERTICAIS CORTADAS (Traço exclusivo de Seth - Imagem 5)
    ctx.fillStyle = '#09090b';
    ctx.fillRect(-3, -84 + bob, 4, 18);
    ctx.fillRect(5, -84 + bob, 4, 18);
    // Pontas retas das orelhas com contorno carmesim
    ctx.fillStyle = '#dc2626';
    ctx.fillRect(-3, -84 + bob, 4, 2);
    ctx.fillRect(5, -84 + bob, 4, 2);

    // Olho carmesim incandescente
    ctx.fillStyle = '#ff0000';
    ctx.fillRect(5, -63 + bob, 4, 3);

    // LANÇA DE GUERRA DUPLA / HARPÃO DE SETH (Arma vista na Gameplay)
    ctx.fillStyle = '#7f1d1d';
    ctx.fillRect(15, -68 + bob, 3, 76);
    // Ponta agressiva dentada da lança
    ctx.fillStyle = '#ef4444';
    ctx.beginPath();
    ctx.moveTo(16, -78 + bob);
    ctx.lineTo(22, -66 + bob);
    ctx.lineTo(11, -66 + bob);
    ctx.fill();
    ctx.fillRect(12, -72 + bob, 9, 3); // Lâminas laterais

    ctx.restore();
    ctx.restore();
  },

  // ==========================================================
  // THOTH - Deus da Sabedoria (Cabeça de Íbis, Coroa Atef e Papiro - Imagens 4 e 5)
  // ==========================================================
  drawThoth(ctx, x, y, frame = 0) {
    ctx.save();
    ctx.translate(x, y);

    const bob = Math.sin(frame * 4) * 1;

    // Sombra
    ctx.fillStyle = 'rgba(0, 0, 0, 0.4)';
    ctx.beginPath();
    ctx.ellipse(0, 0, 12, 4, 0, 0, Math.PI * 2);
    ctx.fill();

    // Pernas e saia azul e dourada
    ctx.fillStyle = '#b4733c';
    ctx.fillRect(-6, -14 + bob, 4, 14);
    ctx.fillRect(2, -14 + bob, 4, 14);

    ctx.fillStyle = '#1e3a8a';
    ctx.fillRect(-8, -28 + bob, 16, 15);
    ctx.fillStyle = '#fbbf24';
    ctx.fillRect(-8, -28 + bob, 16, 3);

    // Tronco
    ctx.fillStyle = '#b4733c';
    ctx.fillRect(-7, -44 + bob, 14, 17);

    // Colar divino usekh
    ctx.fillStyle = '#fbbf24';
    ctx.fillRect(-8, -46 + bob, 16, 5);

    // Cabeça de Íbis (Preta e Cinza)
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(-5, -57 + bob, 11, 12);

    // Bico longo e curvado para baixo
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(5, -52 + bob);
    ctx.quadraticCurveTo(16, -49 + bob, 22, -38 + bob);
    ctx.stroke();

    // Coroa Atef de Thoth (com faixas vermelhas e brancas - Imagem 4 e 5)
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.moveTo(-4, -57 + bob);
    ctx.lineTo(1, -74 + bob);
    ctx.lineTo(6, -57 + bob);
    ctx.fill();
    ctx.fillStyle = '#dc2626';
    ctx.fillRect(-2, -72 + bob, 6, 3);
    ctx.fillRect(-4, -64 + bob, 10, 3);

    // Cetro em espiral de escriba
    ctx.fillStyle = '#fbbf24';
    ctx.fillRect(10, -50 + bob, 3, 56);
    ctx.beginPath();
    ctx.arc(11, -52 + bob, 5, 0, Math.PI * 2);
    ctx.stroke();

    ctx.restore();
  },

  // ==========================================================
  // RÁ - Deus Solar Supremo no Trono com Disco e Uraeus (Imagem 1 e 5)
  // ==========================================================
  drawRa(ctx, x, y, frame = 0) {
    ctx.save();
    ctx.translate(x, y);

    // Trono monumental esculpido em calcário e ouro
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(-32, -64, 64, 64);
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 2;
    ctx.strokeRect(-30, -62, 60, 60);

    // Corpo de Rá sentado em postura majestosa
    ctx.fillStyle = '#b45309';
    ctx.fillRect(-14, -46, 28, 46);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(-14, -28, 28, 28);
    ctx.fillStyle = '#fbbf24';
    ctx.fillRect(-14, -28, 28, 4);

    // Cabeça de falcão solar
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(-7, -58, 14, 13);
    ctx.fillStyle = '#f59e0b';
    ctx.beginPath();
    ctx.moveTo(7, -54);
    ctx.lineTo(14, -51);
    ctx.lineTo(7, -48);
    ctx.fill();

    // GRANDE DISCO SOLAR INCANDESCENTE (Imagem 1 e 5)
    const glow = Math.sin(frame * 4) * 4;
    const grad = ctx.createRadialGradient(0, -78, 6, 0, -78, 22 + glow);
    grad.addColorStop(0, '#ffffff');
    grad.addColorStop(0.3, '#f59e0b');
    grad.addColorStop(0.7, '#dc2626');
    grad.addColorStop(1, 'rgba(220, 38, 38, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(0, -78, 22 + glow, 0, Math.PI * 2);
    ctx.fill();

    // Disco sólido carmesim com Uraeus dourado
    ctx.fillStyle = '#b91c1c';
    ctx.beginPath();
    ctx.arc(0, -78, 14, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fbbf24';
    ctx.fillRect(-2, -96, 4, 6);

    ctx.restore();
  },

  // ==========================================================
  // ÍSIS - Grande da Magia com Trono na Cabeça (Imagem 3 e 5)
  // ==========================================================
  drawIsis(ctx, x, y, frame = 0) {
    ctx.save();
    ctx.translate(x, y);

    const bob = Math.sin(frame * 4) * 1;

    // Sombra
    ctx.fillStyle = 'rgba(0, 0, 0, 0.4)';
    ctx.beginPath();
    ctx.ellipse(0, 0, 11, 4, 0, 0, Math.PI * 2);
    ctx.fill();

    // Vestido longo vermelho e branco (Imagem 5)
    ctx.fillStyle = '#ef4444';
    ctx.fillRect(-6, -34 + bob, 12, 34);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(-6, -10 + bob, 12, 10);
    ctx.fillStyle = '#fbbf24';
    ctx.fillRect(-6, -34 + bob, 12, 3);

    // Tronco e busto
    ctx.fillStyle = '#e29d62';
    ctx.fillRect(-5, -46 + bob, 10, 13);

    // Cabelos longos negros
    ctx.fillStyle = '#09090b';
    ctx.fillRect(-7, -56 + bob, 4, 26);
    ctx.fillRect(3, -56 + bob, 4, 26);

    // Rosto sereno
    ctx.fillStyle = '#e29d62';
    ctx.fillRect(-4, -56 + bob, 8, 11);

    // COROA EM FORMATO DE TRONO AZUL (Hieróglifo do Trono - Imagem 5)
    ctx.fillStyle = '#0284c7';
    ctx.fillRect(-5, -66 + bob, 10, 10);
    ctx.fillRect(-2, -73 + bob, 7, 8);
    ctx.fillStyle = '#fbbf24';
    ctx.fillRect(-6, -58 + bob, 12, 3); // Tiara dourada

    // Cetro de papiro na mão
    ctx.fillStyle = '#22c55e';
    ctx.fillRect(8, -48 + bob, 2, 48);
    ctx.fillRect(6, -52 + bob, 6, 5);

    ctx.restore();
  },

  // ==========================================================
  // OSÍRIS - Senhor do Além (Pele Verde, Mortalha Branca e Cetros Cruzados)
  // ==========================================================
  drawOsiris(ctx, x, y, frame = 0) {
    ctx.save();
    ctx.translate(x, y);

    const bob = Math.sin(frame * 3) * 0.8;

    // Sombra
    ctx.fillStyle = 'rgba(0, 0, 0, 0.4)';
    ctx.beginPath();
    ctx.ellipse(0, 0, 12, 4, 0, 0, Math.PI * 2);
    ctx.fill();

    // Mortalha de múmia branca com faixas
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(-8, -44 + bob, 16, 44);
    ctx.strokeStyle = '#e2e8f0';
    ctx.strokeRect(-8, -44 + bob, 16, 44);

    // PELE VERDE DA RESSURREIÇÃO (Imagem 5)
    ctx.fillStyle = '#22c55e';
    ctx.fillRect(-5, -56 + bob, 10, 12);

    // Barba divina curvada
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(-1, -44 + bob, 3, 7);

    // Coroa Atef branca com plumas laterais
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.moveTo(-5, -56 + bob);
    ctx.lineTo(0, -74 + bob);
    ctx.lineTo(5, -56 + bob);
    ctx.fill();
    ctx.fillStyle = '#16a34a';
    ctx.fillRect(-7, -70 + bob, 3, 12);
    ctx.fillRect(4, -70 + bob, 3, 12);

    // Cetro Heka (Gancho) e Nekhakha (Mangual) cruzados no peito
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-7, -40 + bob);
    ctx.lineTo(7, -26 + bob);
    ctx.moveTo(7, -40 + bob);
    ctx.lineTo(-7, -26 + bob);
    ctx.stroke();

    ctx.restore();
  },

  // Desenha um pequeno símbolo Ankh
  drawSmallAnkh(ctx, x, y) {
    ctx.save();
    ctx.fillStyle = '#fbbf24';
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 1.5;
    // Laço superior
    ctx.beginPath();
    ctx.arc(x, y - 4, 3, 0, Math.PI * 2);
    ctx.stroke();
    // Barra horizontal e haste
    ctx.fillRect(x - 4, y - 2, 8, 2);
    ctx.fillRect(x - 1, y - 2, 2, 7);
    ctx.restore();
  },

  // Tocha Monumental de Templo com Brasas
  drawTorch(ctx, x, y, frame = 0) {
    ctx.save();
    ctx.translate(x, y);

    // Pedestal de bronze
    ctx.fillStyle = '#451a03';
    ctx.fillRect(-3, 0, 6, 26);
    ctx.fillStyle = '#78350f';
    ctx.fillRect(-6, -6, 12, 7);

    // Brilho da labareda
    const f = Math.sin(frame * 12 + x) * 2;
    const grad = ctx.createRadialGradient(0, -12, 2, 0, -12, 32 + f);
    grad.addColorStop(0, 'rgba(245, 158, 11, 0.7)');
    grad.addColorStop(0.5, 'rgba(220, 38, 38, 0.25)');
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(0, -12, 32 + f, 0, Math.PI * 2);
    ctx.fill();

    // Labareda
    ctx.fillStyle = '#ef4444';
    ctx.beginPath();
    ctx.ellipse(0, -12 + f * 0.4, 5 + f * 0.2, 10 + f * 0.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fef08a';
    ctx.beginPath();
    ctx.ellipse(0, -10 + f * 0.3, 3, 6, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  },

  // Altar do Ankh flamejante (Imagem 2 - Painel Central)
  drawAnkhAltar(ctx, x, y, frame = 0) {
    ctx.save();
    ctx.translate(x, y);

    // Pedestal de pedra com relevos
    ctx.fillStyle = '#292524';
    ctx.fillRect(-18, -24, 36, 24);
    ctx.strokeStyle = '#d97706';
    ctx.strokeRect(-18, -24, 36, 24);

    // Grande Ankh de Fogo no centro do altar
    const glow = Math.sin(frame * 6) * 3;
    ctx.shadowColor = '#f59e0b';
    ctx.shadowBlur = 10 + glow;
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 3;

    ctx.beginPath();
    ctx.arc(0, -38, 7, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = '#fbbf24';
    ctx.fillRect(-9, -31, 18, 3);
    ctx.fillRect(-2, -31, 4, 15);

    ctx.restore();
  }
};