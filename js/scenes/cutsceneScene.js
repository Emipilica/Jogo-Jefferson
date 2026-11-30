/**
 * ENNEAD - Cutscene Cinematográfica de Introdução: "A História Começa"
 * Baseada no Ciclo Osiríaco, Papiro Chester Beatty I e GDD (Seção 6)
 */
import { Scene } from './scene.js';
import { CONFIG } from '../config.js';
import { Input } from '../core/input.js';
import { Sound } from '../core/sound.js';
import { Scenes } from './sceneManager.js';
import { EnvironmentSprites } from '../graphics/environmentSprites.js';

export class CutsceneScene extends Scene {
  constructor() {
    super('Cutscene');
    this.currentShot = 0;
    this.timer = 0;
    this.shotDuration = 8.5; // Duração de cada plano antes de auto-avançar
    this.fadeAlpha = 0;
    this.transitioning = false;

    this.shots = [
      {
        id: 1,
        title: 'CENA I — O REINO DE OSÍRIS',
        tag: 'D',
        badge: '[D] Documentado',
        text: 'No tempo primordial, Osíris reinou com benevolência sobre as Duas Terras, estabelecendo a ordem cósmica (Maat) e ensinando aos homens o cultivo dos grãos e a harmonia das leis sagradas.',
        render: (ctx, t) => this.renderOsirisReign(ctx, t)
      },
      {
        id: 2,
        title: 'CENA II — A INTERRUPÇÃO DO TRONO',
        tag: 'D',
        badge: '[D] Documentado',
        text: 'Mas Seth, irmão de Osíris, movido pelo ardor das tempestades e pela ambição pelo comando, armou uma cilada mortal. Osíris foi tragado pelas águas e o trono divino de Heliópolis foi deixado vazio.',
        render: (ctx, t) => this.renderSethUsurpation(ctx, t)
      },
      {
        id: 3,
        title: 'CENA III — A FUGA DE ÍSIS',
        tag: 'D',
        badge: '[D] Documentado',
        text: 'Ísis, a Grande da Magia, restaurou o corpo de seu esposo e concebeu póstumo seu filho Hórus. Sob a proteção de Néftis e Thoth, a deusa fugiu do palácio em direção aos pântanos desconhecidos do Delta.',
        render: (ctx, t) => this.renderIsisFlight(ctx, t)
      },
      {
        id: 4,
        title: 'CENA IV — O REFÚGIO DE QUEMIS',
        tag: 'A',
        badge: '[A] Adaptação',
        text: 'Escondido nos juncos sagrados de Chemmis, o jovem Hórus aprendeu os mistérios e a coragem. Agora, o príncipe falcão deve atravessar as ruínas do Nilo e superar as provações para iniciar a contenda pelo trono.',
        render: (ctx, t) => this.renderChemmisRefuge(ctx, t)
      }
    ];
  }

  enter() {
    this.currentShot = 0;
    this.timer = 0;
    this.fadeAlpha = 1.0;
    this.transitioning = false;

    // Esconde HUD
    const hud = document.getElementById('game-hud');
    const objBanner = document.getElementById('objective-banner');
    if (hud) hud.classList.add('hidden');
    if (objBanner) objBanner.classList.add('hidden');

    Sound.startAmbient();
  }

  update(dt) {
    this.timer += dt;

    // Fade-in inicial do plano
    if (this.fadeAlpha > 0) {
      this.fadeAlpha = Math.max(0, this.fadeAlpha - dt * 2.5);
    }

    // Pular cutscene imediatamente com ESC
    if (Input.isActionJustPressed('MENU')) {
      this.skipCutscene();
      return;
    }

    // Avançar plano com ESPAÇO, ENTER, E ou clique
    if (Input.isActionJustPressed('INTERACT') || Input.isActionJustPressed('JUMP')) {
      this.advanceShot();
      return;
    }

    // Auto-avanço ao atingir duração
    if (this.timer >= this.shotDuration) {
      this.advanceShot();
    }
  }

  skipCutscene() {
    if (this.transitioning) return;
    this.transitioning = true;
    Sound.playInteract();
    Scenes.goTo('Phase1');
  }

  advanceShot() {
    if (this.transitioning) return;
    Sound.playInteract();

    // Se já estiver na última cena (Cena 4), transiciona imediatamente para a Primeira Fase Jogável
    if (this.currentShot >= this.shots.length - 1) {
      this.transitioning = true;
      Scenes.goTo('Phase1');
      return;
    }

    this.currentShot++;
    this.timer = 0;
    this.fadeAlpha = 1.0;
  }

  render(ctx) {
    const W = CONFIG.VIRTUAL_WIDTH;
    const H = CONFIG.VIRTUAL_HEIGHT;

    // 1. Renderiza o cenário da cena atual (garante que nunca seja undefined)
    const validIndex = Math.min(Math.max(0, this.currentShot), this.shots.length - 1);
    const shot = this.shots[validIndex];
    if (shot && shot.render) {
      shot.render(ctx, this.timer);
    }

    // 2. Painel de Legenda Cinematográfica Inferior
    if (shot) {
      this.renderSubtitleBox(ctx, shot);
    }

    // 3. Botão / Instrução de Pular Cutscene (Canto Superior Direito)
    ctx.save();
    ctx.font = 'bold 9px Cinzel, serif';
    ctx.textAlign = 'right';
    ctx.fillStyle = 'rgba(249, 216, 119, 0.85)';
    ctx.fillText('[ESPAÇO / ENTER] Próximo  ·  [ESC] Pular Abertura', W - 14, 20);
    ctx.restore();

    // 4. Fade suave
    if (this.fadeAlpha > 0) {
      ctx.fillStyle = `rgba(0, 0, 0, ${this.fadeAlpha})`;
      ctx.fillRect(0, 0, W, H);
    }
  }

  // Renderiza a caixa de legendas narrativa com fonte [D] / [A]
  renderSubtitleBox(ctx, shot) {
    if (!shot) return;
    const W = CONFIG.VIRTUAL_WIDTH;
    const H = CONFIG.VIRTUAL_HEIGHT;
    const boxW = W - 48;
    const boxH = 74;
    const boxX = 24;
    const boxY = H - boxH - 12;

    ctx.save();

    // Fundo azul-marinho profundo translúcido
    ctx.fillStyle = 'rgba(7, 11, 20, 0.94)';
    ctx.fillRect(boxX, boxY, boxW, boxH);

    // Moldura dourada elegante com cantoneiras
    ctx.strokeStyle = CONFIG.COLORS.ROYAL_GOLD;
    ctx.lineWidth = 1.5;
    ctx.strokeRect(boxX, boxY, boxW, boxH);

    // Cantoneiras ornamentais
    ctx.fillStyle = CONFIG.COLORS.ROYAL_GOLD;
    ctx.fillRect(boxX, boxY, 8, 3);
    ctx.fillRect(boxX, boxY, 3, 8);
    ctx.fillRect(boxX + boxW - 8, boxY, 8, 3);
    ctx.fillRect(boxX + boxW - 3, boxY, 3, 8);

    // Título da Cena e Badge de Fidelidade Histórica
    ctx.font = 'bold 10px Cinzel, serif';
    ctx.fillStyle = CONFIG.COLORS.ROYAL_GOLD;
    ctx.textAlign = 'left';
    ctx.fillText(shot.title, boxX + 14, boxY + 16);

    // Badge [D] ou [A]
    const badgeColor = shot.tag === 'D' ? '#22c55e' : '#eab308';
    ctx.fillStyle = badgeColor;
    ctx.font = 'bold 9px Cinzel, serif';
    ctx.textAlign = 'right';
    ctx.fillText(shot.badge, boxX + boxW - 14, boxY + 16);

    // Texto da Legenda (com quebra de linha elegante)
    ctx.font = '11px Cinzel, serif';
    ctx.fillStyle = '#f8fafc';
    ctx.textAlign = 'left';
    this.wrapText(ctx, shot.text, boxX + 14, boxY + 34, boxW - 28, 16);

    ctx.restore();
  }

  // CENA 1: O REINO DE OSÍRIS
  renderOsirisReign(ctx, time) {
    const W = CONFIG.VIRTUAL_WIDTH;
    const H = CONFIG.VIRTUAL_HEIGHT;

    // Céu dourado da idade do ouro
    const skyGrad = ctx.createLinearGradient(0, 0, 0, H * 0.65);
    skyGrad.addColorStop(0, '#f59e0b');
    skyGrad.addColorStop(0.5, '#fbbf24');
    skyGrad.addColorStop(1, '#fef3c7');
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, W, H * 0.65);

    // Sol radiante no horizonte
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(W * 0.72, 70, 22, 0, Math.PI * 2);
    ctx.fill();

    // Pirâmides monumentais ao fundo
    this.drawPyramid(ctx, 100, 180, 140, 95, '#d97706');
    this.drawPyramid(ctx, 210, 180, 180, 120, '#b45309');
    this.drawPyramid(ctx, 360, 180, 110, 80, '#92400e');

    // Rio Nilo banhando o horizonte
    EnvironmentSprites.drawNileWater(ctx, 0, 175, W, 70, time);

    // Palmeiras e vegetação nas margens
    EnvironmentSprites.drawPalmTree(ctx, 70, 200, time);
    EnvironmentSprites.drawPalmTree(ctx, 560, 205, time);

    // Salão de colunas do Palácio de Osíris
    ctx.fillStyle = '#78350f';
    ctx.fillRect(180, 80, 280, 140);
    ctx.fillStyle = '#451a03';
    ctx.fillRect(190, 90, 260, 130);

    // Colunas de papiro
    for (let c = 200; c <= 440; c += 60) {
      ctx.fillStyle = CONFIG.COLORS.ROYAL_GOLD;
      ctx.fillRect(c - 6, 90, 12, 130);
    }

    // Trono com Osíris majestoso
    this.drawOsirisOnThrone(ctx, 320, 205, time);
  }

  // CENA 2: A INTERRUPÇÃO DO TRONO (SETH E TEMPESTADE)
  renderSethUsurpation(ctx, time) {
    const W = CONFIG.VIRTUAL_WIDTH;
    const H = CONFIG.VIRTUAL_HEIGHT;

    // Céu tempestuoso de Seth (carmesim e fuligem)
    const skyGrad = ctx.createLinearGradient(0, 0, 0, H);
    skyGrad.addColorStop(0, '#450a0a');
    skyGrad.addColorStop(0.5, '#7f1d1d');
    skyGrad.addColorStop(1, '#1c1917');
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, W, H);

    // Faiscas e relâmpagos avermelhados de tempestade de areia
    if (Math.sin(time * 12) > 0.7) {
      ctx.fillStyle = 'rgba(254, 202, 202, 0.25)';
      ctx.fillRect(0, 0, W, H);
    }

    // Colunas rachadas e pilares inclinados
    ctx.fillStyle = '#292524';
    ctx.fillRect(80, 40, 26, 210);
    ctx.fillRect(520, 50, 28, 200);

    // O Trono sagrado quebrado e vazio ao centro
    this.drawBrokenThrone(ctx, 220, 210);

    // Seth imponente à direita, empunhando o cetro das tempestades
    this.drawSethImposing(ctx, 380, 210, time);
  }

  // CENA 3: A FUGA DE ÍSIS
  renderIsisFlight(ctx, time) {
    const W = CONFIG.VIRTUAL_WIDTH;
    const H = CONFIG.VIRTUAL_HEIGHT;

    // Noite mística sobre o Nilo
    const skyGrad = ctx.createLinearGradient(0, 0, 0, H);
    skyGrad.addColorStop(0, '#020617');
    skyGrad.addColorStop(0.6, '#0f172a');
    skyGrad.addColorStop(1, '#1e293b');
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, W, H);

    // Lua cheia prateada
    ctx.fillStyle = '#f8fafc';
    ctx.beginPath();
    ctx.arc(480, 60, 24, 0, Math.PI * 2);
    ctx.fill();

    // Estrelas
    ctx.fillStyle = '#ffffff';
    for (let i = 0; i < 40; i++) {
      const sx = (i * 47) % W;
      const sy = (i * 29) % 150;
      ctx.fillRect(sx, sy, 1.5, 1.5);
    }

    // Água noturna do Nilo
    EnvironmentSprites.drawNileWater(ctx, 0, 160, W, 90, time);

    // Papiros na margem
    EnvironmentSprites.drawPapyrusCluster(ctx, 120, 220, time, 7);
    EnvironmentSprites.drawPapyrusCluster(ctx, 500, 220, time, 6);

    // Ísis em fuga com asas protetoras e o fardo sagrado
    this.drawIsisGoddess(ctx, 280, 215, time);
  }

  // CENA 4: O REFÚGIO DE QUEMIS
  renderChemmisRefuge(ctx, time) {
    const W = CONFIG.VIRTUAL_WIDTH;
    const H = CONFIG.VIRTUAL_HEIGHT;

    // Aurora dourada e verdejante no Delta do Nilo
    const skyGrad = ctx.createLinearGradient(0, 0, 0, H);
    skyGrad.addColorStop(0, '#134e4a');
    skyGrad.addColorStop(0.5, '#065f46');
    skyGrad.addColorStop(1, '#047857');
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, W, H);

    // Águas calmas de Chemmis
    EnvironmentSprites.drawNileWater(ctx, 0, 150, W, 100, time);

    // Bosque denso de papiros e palmeiras
    for (let x = 30; x < W; x += 90) {
      EnvironmentSprites.drawPapyrusCluster(ctx, x, 230, time, 8);
    }
    EnvironmentSprites.drawPalmTree(ctx, 90, 210, time);
    EnvironmentSprites.drawPalmTree(ctx, 550, 215, time);

    // Altar místico de Ísis com flores de lótus
    EnvironmentSprites.drawChemmisAltar(ctx, 320, 225, time, false);

    // Ísis abençoando o jovem Hórus
    this.drawIsisBlessingHorus(ctx, 320, 225, time);
  }

  // Figuras específicas da Cutscene:
  drawPyramid(ctx, x, y, width, height, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(x - width / 2, y);
    ctx.lineTo(x, y - height);
    ctx.lineTo(x + width / 2, y);
    ctx.closePath();
    ctx.fill();

    // Sombra de um dos lados da pirâmide
    ctx.fillStyle = 'rgba(0, 0, 0, 0.2)';
    ctx.beginPath();
    ctx.moveTo(x, y - height);
    ctx.lineTo(x + width / 2, y);
    ctx.lineTo(x, y);
    ctx.closePath();
    ctx.fill();
  }

  // Osíris entronizado com coroa Atef e cetros
  drawOsirisOnThrone(ctx, x, y, time) {
    ctx.save();
    ctx.translate(x, y);

    // Trono de pedra dourada
    ctx.fillStyle = CONFIG.COLORS.ROYAL_GOLD;
    ctx.fillRect(-22, -45, 44, 45);
    ctx.fillStyle = '#92400e';
    ctx.fillRect(-18, -41, 36, 41);

    // Corpo mumiforme verde sagrado de Osíris
    ctx.fillStyle = '#15803d'; // Verde-esmeralda da regeneração vegetal
    ctx.fillRect(-12, -34, 24, 34);

    // Faixas brancas de linho real
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(-10, -28, 20, 4);
    ctx.fillRect(-10, -18, 20, 4);

    // Cetros Heka (cajado) e Nekhakha (mangual) cruzados sobre o peito
    ctx.strokeStyle = CONFIG.COLORS.ROYAL_GOLD;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(-8, -12);
    ctx.lineTo(8, -26);
    ctx.moveTo(8, -12);
    ctx.lineTo(-8, -26);
    ctx.stroke();

    // Rosto sereno verde de Osíris
    ctx.fillStyle = '#22c55e';
    ctx.fillRect(-7, -46, 14, 12);
    ctx.fillStyle = '#000000';
    ctx.fillRect(1, -43, 4, 2); // Olho

    // Barba postiça divina longa
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(-2, -34, 4, 10);

    // Grande Coroa Atef (Coroa Branca com plumas de avestruz e disco solar)
    ctx.fillStyle = '#f8fafc';
    ctx.beginPath();
    ctx.moveTo(-6, -46);
    ctx.lineTo(0, -68);
    ctx.lineTo(6, -46);
    ctx.closePath();
    ctx.fill();

    // Plumas laterais
    ctx.fillStyle = '#dc2626';
    ctx.beginPath();
    ctx.moveTo(-6, -50);
    ctx.lineTo(-14, -62);
    ctx.lineTo(-6, -56);
    ctx.moveTo(6, -50);
    ctx.lineTo(14, -62);
    ctx.lineTo(6, -56);
    ctx.fill();

    ctx.restore();
  }

  // Trono quebrado e vazio
  drawBrokenThrone(ctx, x, y) {
    ctx.save();
    ctx.translate(x, y);

    ctx.fillStyle = '#451a03';
    ctx.fillRect(-22, -45, 20, 45);
    ctx.fillRect(2, -25, 20, 25);

    // Rachaduras em dourado desbotado
    ctx.strokeStyle = CONFIG.COLORS.ROYAL_GOLD;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(-8, -45);
    ctx.lineTo(-2, -20);
    ctx.lineTo(8, -10);
    ctx.stroke();

    ctx.restore();
  }

  // Seth imponente empunhando cetro
  drawSethImposing(ctx, x, y, time) {
    ctx.save();
    ctx.translate(x, y);

    const bob = Math.sin(time * 4) * 2;

    // Corpo musculoso avermelhado
    ctx.fillStyle = '#991b1b';
    ctx.fillRect(-10, -50 + bob, 20, 26);

    // Saia guerreira preta e vermelha
    ctx.fillStyle = '#18181b';
    ctx.fillRect(-12, -26 + bob, 24, 26);
    ctx.fillStyle = '#dc2626';
    ctx.fillRect(-12, -26 + bob, 24, 4);

    // Cabeça do animal de Seth (focinho longo caído e orelhas quadradas)
    ctx.fillStyle = '#7f1d1d';
    ctx.fillRect(-8, -66 + bob, 18, 16);
    ctx.beginPath();
    ctx.moveTo(-8, -60 + bob);
    ctx.lineTo(-22, -54 + bob);
    ctx.lineTo(-8, -50 + bob);
    ctx.closePath();
    ctx.fill();

    // Orelhas retangulares de Seth
    ctx.fillStyle = '#450a0a';
    ctx.fillRect(-6, -78 + bob, 5, 14);
    ctx.fillRect(4, -78 + bob, 5, 14);

    // Olhos vermelhos brilhantes
    ctx.fillStyle = '#ef4444';
    ctx.fillRect(-12, -59 + bob, 4, 3);

    // Cetro Was imponente
    ctx.strokeStyle = CONFIG.COLORS.ROYAL_GOLD;
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(14, 0);
    ctx.lineTo(14, -72 + bob);
    ctx.stroke();

    ctx.restore();
  }

  // Ísis com asas protetoras
  drawIsisGoddess(ctx, x, y, time) {
    ctx.save();
    ctx.translate(x, y);

    const wingFlap = Math.sin(time * 3) * 6;

    // Veste branca divina
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(-8, -40, 16, 40);
    ctx.fillStyle = CONFIG.COLORS.ROYAL_GOLD;
    ctx.fillRect(-8, -32, 16, 3);

    // Cabeça e coroa com chifres de vaca e disco solar (iconografia clássica)
    ctx.fillStyle = '#c68a4c';
    ctx.fillRect(-5, -52, 10, 12);

    // Coroa solar de Ísis
    ctx.fillStyle = '#f59e0b';
    ctx.beginPath();
    ctx.arc(0, -60, 6, 0, Math.PI * 2);
    ctx.fill();

    // Chifres arqueados
    ctx.strokeStyle = CONFIG.COLORS.ROYAL_GOLD;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, -56, 10, Math.PI, 0);
    ctx.stroke();

    // Asas protetoras de penas douradas e turquesa abertas ao redor
    ctx.fillStyle = 'rgba(249, 216, 119, 0.85)';
    // Asa esquerda
    ctx.beginPath();
    ctx.moveTo(-6, -38);
    ctx.quadraticCurveTo(-38, -52 + wingFlap, -48, -24 + wingFlap);
    ctx.lineTo(-6, -24);
    ctx.closePath();
    ctx.fill();

    // Asa direita
    ctx.beginPath();
    ctx.moveTo(6, -38);
    ctx.quadraticCurveTo(38, -52 + wingFlap, 48, -24 + wingFlap);
    ctx.lineTo(6, -24);
    ctx.closePath();
    ctx.fill();

    ctx.restore();
  }

  // Ísis e o jovem Hórus em Chemmis
  drawIsisBlessingHorus(ctx, x, y, time) {
    ctx.save();
    ctx.translate(x, y);

    // Ísis à esquerda
    this.drawIsisGoddess(ctx, -45, -5, time);

    // Jovem Hórus à direita olhando para a mãe
    ctx.save();
    ctx.translate(40, -5);
    ctx.scale(-1, 1); // Olha para a esquerda
    // Hórus jovem
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(-6, -20, 12, 20);
    ctx.fillStyle = '#c68a4c';
    ctx.fillRect(-5, -34, 10, 14);
    ctx.fillStyle = '#f0e6d2';
    ctx.fillRect(-4, -44, 9, 10);
    ctx.fillStyle = CONFIG.COLORS.ROYAL_GOLD;
    ctx.beginPath();
    ctx.moveTo(5, -40);
    ctx.lineTo(10, -38);
    ctx.lineTo(5, -36);
    ctx.closePath();
    ctx.fill();
    // Capa azul pequena
    ctx.fillStyle = '#1c3d5a';
    ctx.fillRect(-8, -32, 4, 20);
    ctx.restore();

    ctx.restore();
  }

  wrapText(ctx, text, x, y, maxWidth, lineHeight) {
    const words = text.split(' ');
    let line = '';

    for (let n = 0; n < words.length; n++) {
      const testLine = line + words[n] + ' ';
      const metrics = ctx.measureText(testLine);
      const testWidth = metrics.width;
      if (testWidth > maxWidth && n > 0) {
        ctx.fillText(line, x, y);
        line = words[n] + ' ';
        y += lineHeight;
      } else {
        line = testLine;
      }
    }
    ctx.fillText(line, x, y);
  }
}
