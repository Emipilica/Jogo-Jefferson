/**
 * ENNEAD - Menu Principal / Tela de Título Cinematográfica
 * Redesenhada com estética egípcia clássica (Pirâmides, Nilo, Busto de Hórus e Moldura Dourada)
 */
import { Scene } from './scene.js';
import { CONFIG } from '../config.js';
import { Input } from '../core/input.js';
import { Sound } from '../core/sound.js';
import { Storage } from '../core/storage.js';
import { Scenes } from './sceneManager.js';
import { Codex } from '../systems/codex.js';
import { EnvironmentSprites } from '../graphics/environmentSprites.js';

export class MenuScene extends Scene {
  constructor() {
    super('Menu');
    this.options = [
      { text: 'NOVO JOGO', action: () => this.startNewGame() },
      { text: 'CONTINUAR', action: () => this.continueGame() },
      { text: 'TRIBUNAL DE RÁ (ATO I)', action: () => Scenes.goTo('Act1') },
      { text: 'CODEX DE DEUSES', action: () => Codex.open() },
      { text: 'PRÓLOGO: REGISTRO DAS PAREDES', action: () => Scenes.goTo('Intro') },
      { text: 'OPÇÕES & CONTROLES', action: () => this.openOptions() },
      { text: 'SAIR', action: () => this.exitGame() }
    ];
    this.selectedIndex = 0;
    this.timer = 0;

    // Estados de modais do Menu
    this.showOptionsModal = false;
    this.showExitMessage = false;
    this.noticeMessage = '';
    this.noticeTimer = 0;
  }

  enter() {
    this.showOptionsModal = false;
    this.showExitMessage = false;
    this.noticeMessage = '';

    // Esconde HUD superior
    const hud = document.getElementById('game-hud');
    if (hud) hud.classList.add('hidden');
    const objBanner = document.getElementById('objective-banner');
    if (objBanner) objBanner.classList.add('hidden');

    Sound.startAmbient();
  }

  exit() {
    const hud = document.getElementById('game-hud');
    if (hud) hud.classList.remove('hidden');
    const objBanner = document.getElementById('objective-banner');
    if (objBanner) objBanner.classList.remove('hidden');
  }

  startNewGame() {
    Sound.playInteract();
    // Transiciona para a Tela de Carregamento Cósmica, que então abre a Cutscene Cinematográfica
    Scenes.goTo('Loading');
  }

  continueGame() {
    Sound.playInteract();
    const save = Storage.load();
    if (save && save.currentAct) {
      if (save.currentAct === 1 && save.completedActs && save.completedActs.includes('Phase1')) {
        Scenes.goTo('Act1');
      } else {
        Scenes.goTo('Loading');
      }
    } else {
      this.showNotice('Nenhum progresso anterior encontrado. Iniciando Nova Jornada...');
      setTimeout(() => {
        Scenes.goTo('Loading');
      }, 1200);
    }
  }

  openOptions() {
    Sound.playInteract();
    this.showOptionsModal = true;
  }

  exitGame() {
    Sound.playInteract();
    this.showExitMessage = true;
  }

  showNotice(msg) {
    this.noticeMessage = msg;
    this.noticeTimer = 3.0;
  }

  update(dt) {
    this.timer += dt;

    if (this.noticeTimer > 0) {
      this.noticeTimer -= dt;
      if (this.noticeTimer <= 0) this.noticeMessage = '';
    }

    // Se estiver na tela de Opções
    if (this.showOptionsModal) {
      if (Input.isActionJustPressed('MENU') || Input.isActionJustPressed('INTERACT')) {
        Sound.playInteract();
        this.showOptionsModal = false;
      }
      return;
    }

    // Se estiver na mensagem de saída
    if (this.showExitMessage) {
      if (Input.isActionJustPressed('MENU') || Input.isActionJustPressed('INTERACT')) {
        Sound.playInteract();
        this.showExitMessage = false;
      }
      return;
    }

    // Navegação vertical no Menu
    if (Input.isActionJustPressed('UP')) {
      this.selectedIndex = (this.selectedIndex - 1 + this.options.length) % this.options.length;
      Sound.playInteract();
    }
    if (Input.isActionJustPressed('DOWN')) {
      this.selectedIndex = (this.selectedIndex + 1) % this.options.length;
      Sound.playInteract();
    }
    if (Input.isActionJustPressed('INTERACT')) {
      this.options[this.selectedIndex].action();
    }

    // Suporte a clique direto do mouse ou toque nas opções do Menu
    if (Input.lastClick) {
      const click = Input.lastClick;
      const centerX = CONFIG.VIRTUAL_WIDTH * 0.65;
      this.options.forEach((opt, idx) => {
        const optY = 142 + idx * 26;
        if (click.x >= centerX - 120 && click.x <= centerX + 120 && click.y >= optY - 14 && click.y <= optY + 14) {
          this.selectedIndex = idx;
          this.options[idx].action();
        }
      });
    }
  }

  render(ctx) {
    // 1. PLANO DE FUNDO: PAISAGEM DO EGITO AO ENTARDECER
    this.renderDuskBackground(ctx);

    // 2. LADO ESQUERDO: HÓRUS EM DESTAQUE (PROTAGONISTA)
    this.renderHeroHorus(ctx);

    // 3. CENTRO E LADO DIREITO: TÍTULO ENNEAD, SÍMBOLO E OPÇÕES
    this.renderTitleAndOptions(ctx);

    // 4. MOLDURA DOURADA DA TELA COM CANTONEIRAS
    this.renderScreenFrame(ctx);

    // 5. MODAIS OVERLAY (Opções ou Saída)
    if (this.showOptionsModal) {
      this.renderOptionsModal(ctx);
    } else if (this.showExitMessage) {
      this.renderExitModal(ctx);
    } else if (this.noticeMessage) {
      this.renderNoticeBanner(ctx);
    }
  }

  // Fundo crepuscular com pirâmides, Nilo e palmeiras
  renderDuskBackground(ctx) {
    const W = CONFIG.VIRTUAL_WIDTH;
    const H = CONFIG.VIRTUAL_HEIGHT;

    // Céu azul profundo com transição dourada quente
    const skyGrad = ctx.createLinearGradient(0, 0, 0, H * 0.7);
    skyGrad.addColorStop(0, '#09152b'); // Azul-marinho profundo
    skyGrad.addColorStop(0.35, '#1e3a5f');
    skyGrad.addColorStop(0.65, '#c25e1a'); // Terracota / laranja quente
    skyGrad.addColorStop(1, '#fbc02d'); // Dourado do poente
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, W, H * 0.7);

    // Sol poente próximo ao horizonte
    const sunY = 160;
    const sunGrad = ctx.createRadialGradient(W * 0.58, sunY, 6, W * 0.58, sunY, 32);
    sunGrad.addColorStop(0, '#fffbeb');
    sunGrad.addColorStop(0.4, '#f59e0b');
    sunGrad.addColorStop(1, 'rgba(217, 119, 6, 0)');
    ctx.fillStyle = sunGrad;
    ctx.beginPath();
    ctx.arc(W * 0.58, sunY, 32, 0, Math.PI * 2);
    ctx.fill();

    // Silhuetas de pirâmides no horizonte
    this.drawBackgroundPyramid(ctx, W * 0.46, 210, 160, 105, '#5c2409');
    this.drawBackgroundPyramid(ctx, W * 0.62, 210, 220, 135, '#3b1604');
    this.drawBackgroundPyramid(ctx, W * 0.78, 210, 140, 85, '#5c2409');

    // Rio Nilo refletindo a luz dourada e azul
    EnvironmentSprites.drawNileWater(ctx, 0, 210, W, H - 210, this.timer);

    // Palmeiras no horizonte direito
    EnvironmentSprites.drawPalmTree(ctx, W * 0.88, 240, this.timer);
    EnvironmentSprites.drawPalmTree(ctx, W * 0.94, 245, this.timer);

    // Partículas de poeira dourada flutuando ao vento
    ctx.fillStyle = CONFIG.COLORS.ROYAL_GOLD;
    for (let i = 0; i < 25; i++) {
      const px = (W * 0.3 + (i * 37 + this.timer * 15)) % (W * 0.7);
      const py = 40 + ((i * 23 + this.timer * 8) % (H * 0.5));
      const size = (i % 3 === 0) ? 2 : 1;
      ctx.globalAlpha = 0.3 + Math.sin(this.timer * 2 + i) * 0.25;
      ctx.fillRect(px, py, size, size);
    }
    ctx.globalAlpha = 1.0;
  }

  drawBackgroundPyramid(ctx, x, y, width, height, color) {
    ctx.save();
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(x, y - height);
    ctx.lineTo(x - width / 2, y);
    ctx.lineTo(x + width / 2, y);
    ctx.closePath();
    ctx.fill();

    // Sombra oeste
    ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';
    ctx.beginPath();
    ctx.moveTo(x, y - height);
    ctx.lineTo(x + width / 2, y);
    ctx.lineTo(x, y);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  // HÓRUS EM DESTAQUE NO LADO ESQUERDO
  renderHeroHorus(ctx) {
    ctx.save();
    ctx.translate(130, 290);

    const bob = Math.sin(this.timer * 3) * 2;
    const capeWave = Math.sin(this.timer * 2.5) * 6;

    // Sombra no chão
    ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
    ctx.beginPath();
    ctx.ellipse(0, 0, 32, 10, 0, 0, Math.PI * 2);
    ctx.fill();

    // Escala ampliada do protagonista para a tela inicial
    ctx.scale(2.2, 2.2);

    // 1. Capa Azul Real majestosa esvoaçando
    ctx.fillStyle = '#1c3d5a';
    ctx.beginPath();
    ctx.moveTo(-8, -45 + bob);
    ctx.quadraticCurveTo(-28 + capeWave, -22 + bob, -24 + capeWave, -2 + bob);
    ctx.lineTo(-4, -28 + bob);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = CONFIG.COLORS.ROYAL_GOLD;
    ctx.lineWidth = 1;
    ctx.stroke();

    // 2. Pernas e Sandálias Douradas
    ctx.fillStyle = '#b27a3c';
    ctx.fillRect(-7, -14, 5, 14);
    ctx.fillRect(2, -14, 5, 14);

    ctx.fillStyle = CONFIG.COLORS.ROYAL_GOLD;
    ctx.fillRect(-7, -2, 7, 2);
    ctx.fillRect(2, -2, 7, 2);

    // 3. Saia Shendyt Real Branca e Dourada
    ctx.fillStyle = '#f8f9fa';
    ctx.fillRect(-9, -28 + bob, 18, 15);
    ctx.fillStyle = CONFIG.COLORS.ROYAL_GOLD;
    ctx.fillRect(-9, -28 + bob, 18, 3.5);
    ctx.fillRect(-2, -25 + bob, 4, 13);

    // 4. Peitoral e Colar Usekh
    ctx.fillStyle = '#c68a4c';
    ctx.fillRect(-8, -44 + bob, 16, 17);

    ctx.fillStyle = '#2b6cb0';
    ctx.fillRect(-9, -46 + bob, 18, 5);
    ctx.fillStyle = CONFIG.COLORS.ROYAL_GOLD;
    ctx.fillRect(-8, -45 + bob, 16, 2.5);

    // 5. Cabeça de Falcão Detalhada
    ctx.fillStyle = '#f0e6d2';
    ctx.fillRect(-6, -57 + bob, 12, 12);

    // Bico de falcão curvo dourado
    ctx.fillStyle = CONFIG.COLORS.ROYAL_GOLD;
    ctx.beginPath();
    ctx.moveTo(6, -53 + bob);
    ctx.lineTo(15, -51 + bob);
    ctx.lineTo(6, -48 + bob);
    ctx.closePath();
    ctx.fill();

    // Olho divino de falcão com traço de maquiagem cerimonial
    ctx.fillStyle = '#d97706';
    ctx.fillRect(2, -55 + bob, 4, 4);
    ctx.fillStyle = '#000000';
    ctx.fillRect(1, -52 + bob, 6, 1.5);
    ctx.fillRect(4, -51 + bob, 1.5, 4);

    // Coroa Nemes Branca com Uraeus
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.moveTo(-7, -57 + bob);
    ctx.lineTo(0, -72 + bob);
    ctx.lineTo(6, -57 + bob);
    ctx.closePath();
    ctx.fill();

    // Disco solar dourado de Rá sobre a coroa
    ctx.fillStyle = CONFIG.COLORS.ROYAL_GOLD;
    ctx.beginPath();
    ctx.arc(0, -74 + bob, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ef4444';
    ctx.fillRect(-1, -80 + bob, 2, 5);

    // 6. Bastão / Lança de Ouro nas mãos
    ctx.fillStyle = CONFIG.COLORS.ROYAL_GOLD;
    ctx.fillRect(10, -56 + bob, 3, 56);
    // Ponta da lança
    ctx.fillStyle = '#fde047';
    ctx.beginPath();
    ctx.moveTo(11.5, -64 + bob);
    ctx.lineTo(15.5, -56 + bob);
    ctx.lineTo(7.5, -56 + bob);
    ctx.closePath();
    ctx.fill();

    ctx.restore();
  }

  // Título ENNEAD e as Opções do Menu
  renderTitleAndOptions(ctx) {
    const W = CONFIG.VIRTUAL_WIDTH;
    const centerX = W * 0.65;

    ctx.save();
    ctx.textAlign = 'center';

    // 1. TÍTULO ENNEAD EM LETRAS SERIFADAS DOURADAS
    ctx.font = '900 44px Cinzel, serif';
    ctx.fillStyle = '#070b14';
    ctx.fillText('ENNEAD', centerX + 2, 66);

    const glow = Math.sin(this.timer * 3) * 4;
    ctx.shadowColor = 'rgba(249, 216, 119, 0.6)';
    ctx.shadowBlur = 10 + glow;
    ctx.fillStyle = '#fbbf24';
    ctx.fillText('ENNEAD', centerX, 64);
    ctx.shadowBlur = 0;

    // Olho alado de Hórus sob o título
    this.drawEyeUnderline(ctx, centerX, 78);

    // Subtítulo
    ctx.font = 'bold 10px Cinzel, serif';
    ctx.fillStyle = CONFIG.COLORS.SAND_GOLD;
    ctx.letterSpacing = '1.5px';
    ctx.fillText('AS CONTENDAS DE HÓRUS E SETH', centerX, 96);

    ctx.font = 'italic 8px serif';
    ctx.fillStyle = '#cbd5e1';
    ctx.letterSpacing = '0px';
    ctx.fillText('Adaptação Educativa do Papiro Chester Beatty I (XX Dinastia Raméssida)', centerX, 108);

    // 2. OPÇÕES DO MENU
    const startY = 132;
    const spacing = 26;

    this.options.forEach((opt, idx) => {
      const y = startY + idx * spacing;
      const isSelected = idx === this.selectedIndex;

      const boxW = 230;
      const boxH = 22;
      const boxX = centerX - boxW / 2;
      const boxY = y - 15;

      if (isSelected) {
        ctx.fillStyle = 'rgba(229, 179, 82, 0.22)';
        ctx.fillRect(boxX, boxY, boxW, boxH);
        ctx.strokeStyle = CONFIG.COLORS.ROYAL_GOLD;
        ctx.lineWidth = 1.5;
        ctx.strokeRect(boxX, boxY, boxW, boxH);

        // Cantoneiras douradas na opção selecionada
        ctx.fillStyle = CONFIG.COLORS.ROYAL_GOLD;
        ctx.fillRect(boxX, boxY, 5, 2);
        ctx.fillRect(boxX, boxY, 2, 5);
        ctx.fillRect(boxX + boxW - 5, boxY, 5, 2);
        ctx.fillRect(boxX + boxW - 2, boxY, 2, 5);
        ctx.fillRect(boxX, boxY + boxH - 2, 5, 2);
        ctx.fillRect(boxX, boxY + boxH - 5, 2, 5);
        ctx.fillRect(boxX + boxW - 5, boxY + boxH - 2, 5, 2);
        ctx.fillRect(boxX + boxW - 2, boxY + boxH - 5, 2, 5);

        // Texto destacado
        ctx.fillStyle = CONFIG.COLORS.ROYAL_GOLD;
        ctx.font = 'bold 11px Cinzel, serif';
        ctx.fillText(`► ${opt.text} ◄`, centerX, y);
      } else {
        ctx.fillStyle = '#cbd5e1';
        ctx.font = '600 11px Cinzel, serif';
        ctx.fillText(opt.text, centerX, y);
      }
    });

    // Rodapé de navegação
    ctx.font = '9px Cinzel, serif';
    ctx.fillStyle = '#94a3b8';
    ctx.fillText('Navegue com [SETAS / W S] e confirme com [ENTER / ESPAÇO]', centerX, 332);

    ctx.restore();
  }

  // Olho de Hórus alado sob o título ENNEAD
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

  // Moldura decorativa externa com cantoneiras egípcias
  renderScreenFrame(ctx) {
    const W = CONFIG.VIRTUAL_WIDTH;
    const H = CONFIG.VIRTUAL_HEIGHT;

    ctx.save();
    ctx.strokeStyle = CONFIG.COLORS.SAND_GOLD;
    ctx.lineWidth = 2;
    ctx.strokeRect(12, 12, W - 24, H - 24);

    // 4 Cantoneiras
    this.drawCorner(ctx, 12, 12);
    this.drawCorner(ctx, W - 12, 12, true, false);
    this.drawCorner(ctx, 12, H - 12, false, true);
    this.drawCorner(ctx, W - 12, H - 12, true, true);
    ctx.restore();
  }

  drawCorner(ctx, x, y, flipX = false, flipY = false) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(flipX ? -1 : 1, flipY ? -1 : 1);
    ctx.fillStyle = CONFIG.COLORS.ROYAL_GOLD;
    ctx.fillRect(0, 0, 14, 3);
    ctx.fillRect(0, 0, 3, 14);
    ctx.restore();
  }

  // Modal de Configurações / Opções
  renderOptionsModal(ctx) {
    const W = CONFIG.VIRTUAL_WIDTH;
    const H = CONFIG.VIRTUAL_HEIGHT;

    ctx.save();
    ctx.fillStyle = 'rgba(7, 11, 20, 0.92)';
    ctx.fillRect(0, 0, W, H);

    const boxW = 440;
    const boxH = 240;
    const boxX = W / 2 - boxW / 2;
    const boxY = H / 2 - boxH / 2;

    ctx.fillStyle = '#0f172a';
    ctx.fillRect(boxX, boxY, boxW, boxH);
    ctx.strokeStyle = CONFIG.COLORS.ROYAL_GOLD;
    ctx.lineWidth = 2;
    ctx.strokeRect(boxX, boxY, boxW, boxH);

    ctx.textAlign = 'center';
    ctx.font = 'bold 16px Cinzel, serif';
    ctx.fillStyle = CONFIG.COLORS.ROYAL_GOLD;
    ctx.fillText('CONFIGURAÇÕES & CONTROLES', W / 2, boxY + 34);

    ctx.font = '10px Cinzel, serif';
    ctx.fillStyle = '#e2e8f0';
    ctx.textAlign = 'left';

    const startY = boxY + 68;
    const lines = [
      '• Movimento: [A / D] ou [Setas Esquerda / Direita]',
      '• Pulo / Plataformas: [W / Espaço / Seta Cima]',
      '• Corrida: Segurar [Shift Esquerdo]',
      '• Interagir / Diálogo / Rotação: [E / Enter]',
      '• Ataque com Bastão Real: [J / F]',
      '• Escudo Divino de Luz (Ísis): [K / G]',
      '• Esquiva / Rolamento: [L / Q]',
      '• Consultar Codex Mitológico: Tecla [C] ou Botão no HUD',
      '• Alternar Áudio / Mute: Tecla [M]'
    ];

    lines.forEach((line, i) => {
      ctx.fillText(line, boxX + 32, startY + i * 16);
    });

    ctx.textAlign = 'center';
    ctx.font = 'bold 11px Cinzel, serif';
    ctx.fillStyle = CONFIG.COLORS.ROYAL_GOLD;
    ctx.fillText('Pressione [ESC / ENTER] para voltar ao Menu', W / 2, boxY + boxH - 18);

    ctx.restore();
  }

  // Modal de Despedida / Sair
  renderExitModal(ctx) {
    const W = CONFIG.VIRTUAL_WIDTH;
    const H = CONFIG.VIRTUAL_HEIGHT;

    ctx.save();
    ctx.fillStyle = 'rgba(7, 11, 20, 0.94)';
    ctx.fillRect(0, 0, W, H);

    const boxW = 420;
    const boxH = 180;
    const boxX = W / 2 - boxW / 2;
    const boxY = H / 2 - boxH / 2;

    ctx.fillStyle = '#0f172a';
    ctx.fillRect(boxX, boxY, boxW, boxH);
    ctx.strokeStyle = CONFIG.COLORS.ROYAL_GOLD;
    ctx.lineWidth = 2;
    ctx.strokeRect(boxX, boxY, boxW, boxH);

    ctx.textAlign = 'center';
    ctx.font = 'bold 16px Cinzel, serif';
    ctx.fillStyle = CONFIG.COLORS.ROYAL_GOLD;
    ctx.fillText('ATÉ O PRÓXIMO DESPERTAR', W / 2, boxY + 44);

    ctx.font = '11px Cinzel, serif';
    ctx.fillStyle = '#cbd5e1';
    ctx.fillText('Que os deuses da Enéade guardem sua jornada pelas Duas Terras.', W / 2, boxY + 80);
    ctx.fillText('Para encerrar a sessão, basta fechar a aba do navegador.', W / 2, boxY + 104);

    ctx.font = 'bold 10px Cinzel, serif';
    ctx.fillStyle = CONFIG.COLORS.SAND_GOLD;
    ctx.fillText('Pressione [ESC / ENTER] para retornar', W / 2, boxY + 148);

    ctx.restore();
  }

  // Notificação flutuante
  renderNoticeBanner(ctx) {
    const W = CONFIG.VIRTUAL_WIDTH;
    ctx.save();
    ctx.fillStyle = 'rgba(18, 19, 22, 0.95)';
    ctx.strokeStyle = CONFIG.COLORS.ROYAL_GOLD;
    ctx.lineWidth = 1;
    ctx.fillRect(W / 2 - 200, 140, 400, 32);
    ctx.strokeRect(W / 2 - 200, 140, 400, 32);

    ctx.font = '10px Cinzel, serif';
    ctx.fillStyle = '#fef08a';
    ctx.textAlign = 'center';
    ctx.fillText(this.noticeMessage, W / 2, 160);
    ctx.restore();
  }
}
