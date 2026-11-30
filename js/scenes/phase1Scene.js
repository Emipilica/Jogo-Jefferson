/**
 * ENNEAD - Primeira Fase Jogável: "O Trono Interrompido"
 * Implementa os 5 Momentos Narrativos e Mecânicos (Seção 7 e 10 do Documento)
 */
import { Scene } from './scene.js';
import { CONFIG } from '../config.js';
import { Camera } from '../core/camera.js';
import { Input } from '../core/input.js';
import { Sound } from '../core/sound.js';
import { Storage } from '../core/storage.js';
import { Scenes } from './sceneManager.js';
import { Player } from '../entities/player.js';
import { Crocodile } from '../entities/crocodile.js';
import { EnvironmentSprites } from '../graphics/environmentSprites.js';
import { Dialogue } from '../systems/dialogue.js';
import { Codex } from '../systems/codex.js';

export class Phase1Scene extends Scene {
  constructor() {
    super('Phase1');
    this.worldWidth = 2400;
    this.camera = new Camera();
    this.player = null;
    this.crocodile = null;
    this.time = 0;

    // Plataformas elevadas do Momento 1 e 2
    this.platforms = [
      // Ruínas do Palácio (Momento 1)
      { x: 140, y: 250, width: 120, height: 18 },
      { x: 300, y: 205, width: 140, height: 18 },
      { x: 480, y: 240, width: 110, height: 18 },

      // Trampolins de pedra sobre a margem do Nilo (Momento 2)
      { x: 740, y: 260, width: 70, height: 20 },
      { x: 860, y: 235, width: 80, height: 20 },
      { x: 990, y: 260, width: 75, height: 20 },

      // Estrutura do Canal do Puzzle (Momento 3)
      { x: 1200, y: 265, width: 340, height: 22 },
    ];

    // Elementos do Puzzle: O Caminho das Águas (Momento 3)
    this.puzzle = {
      // 3 segmentos de canal com ângulos de rotação (0° = alinhado para a direita)
      segments: [
        { x: 1240, y: 245, angle: 90 },  // Desalinhado inicialmente
        { x: 1340, y: 245, angle: 180 }, // Desalinhado
        { x: 1440, y: 245, angle: 270 }  // Desalinhado
      ],
      lever: { x: 1520, y: 265, pulled: false },
      gate: { x: 1580, y: 300, openAmount: 0 },
      isSolved: false,
      isFlowing: false
    };

    // Objetos interativos do cenário
    this.urns = [
      { x: 260, y: 300, inspected: false, text: 'Vaso cerâmico com oferendas de mirra e linho preservadas do reinado de Osíris.' },
      { x: 540, y: 240, inspected: false, text: 'Fragmento de estela com o relevo do cajado de Osíris (Heka) oculto sob os escombros.' },
      { x: 1120, y: 300, inspected: false, text: 'Inscrição ritual com a invocação de Hapi: "As águas correm retas para onde a justiça as conduz". Pista do puzzle!' }
    ];

    // Momento 5: Altar de Quemis e Pergaminho
    this.altar = {
      x: 2250,
      y: 300,
      scrollCollected: false
    };

    // Mensagem / Overlay de Conclusão do Capítulo
    this.chapterComplete = false;
    this.chapterTimer = 0;
    this.scrollModalOpen = false;

    // Dicas do Tutorial
    this.tutorialMessage = 'Use [A / D] para mover, [W / ESPAÇO] para pular, [SHIFT] para correr, [E] para interagir.';
  }

  enter() {
    this.time = 0;
    this.chapterComplete = false;
    this.scrollModalOpen = false;

    // Configuração da Câmera
    this.camera.setBounds(0, this.worldWidth, 0, CONFIG.VIRTUAL_HEIGHT);

    // Inicializa o Jogador (Hórus Jovem)
    this.player = new Player(80, 300);
    this.player.bounds = { minX: 40, maxX: this.worldWidth - 60 };
    this.player.groundY = 300;
    this.camera.follow(this.player);

    // Inicializa Crocodilo no Pântano (Momento 4)
    this.crocodile = new Crocodile(1840, 300);

    // Atualiza HUD superior
    this.updateHUD();

    // Mostra HUD e banner de objetivo
    const hud = document.getElementById('game-hud');
    const objBanner = document.getElementById('objective-banner');
    if (hud) hud.classList.remove('hidden');
    if (objBanner) objBanner.classList.remove('hidden');

    Sound.startAmbient();
  }

  updateHUD() {
    const actEl = document.getElementById('hud-act');
    const sceneEl = document.getElementById('hud-scene');
    const objEl = document.getElementById('objective-text');

    if (actEl) actEl.textContent = 'PRÓLOGO JOGÁVEL';
    if (sceneEl) sceneEl.textContent = 'Fase 1: O Trono Interrompido';

    if (objEl) {
      if (!this.puzzle.isSolved) {
        objEl.textContent = 'Atravesse as ruínas do palácio e encontre o caminho das águas ao longo do Nilo.';
      } else if (this.crocodile && this.crocodile.health > 0 && this.crocodile.state !== 'RETREATED') {
        objEl.textContent = 'Sobreviva ao predador do pântano! Use [K] para o Escudo de Luz e [J] para golpear.';
      } else if (!this.altar.scrollCollected) {
        objEl.textContent = 'Avance até o Refúgio de Quemis e resgate o Primeiro Pergaminho sagrado de Ísis [E].';
      } else {
        objEl.textContent = 'Capítulo concluído com sucesso! Prossiga para a corte de Heliópolis.';
      }
    }

    // Atualiza barras de status de vida e energia
    this.updateStatusBars();
  }

  updateStatusBars() {
    const hpFill = document.getElementById('hp-fill');
    const hpText = document.getElementById('hp-text');
    const mpFill = document.getElementById('mp-fill');
    const mpText = document.getElementById('mp-text');

    if (hpFill && this.player) {
      const hpPct = Math.max(0, Math.min(100, (this.player.health / this.player.maxHealth) * 100));
      hpFill.style.width = `${hpPct}%`;
    }
    if (hpText && this.player) {
      hpText.textContent = `${Math.ceil(this.player.health)}/${this.player.maxHealth}`;
    }

    if (mpFill && this.player) {
      const mpPct = Math.max(0, Math.min(100, (this.player.energy / this.player.maxEnergy) * 100));
      mpFill.style.width = `${mpPct}%`;
    }
    if (mpText && this.player) {
      mpText.textContent = `${Math.ceil(this.player.energy)}/${this.player.maxEnergy}`;
    }
  }

  update(dt) {
    this.time += dt;

    // Se o diálogo ou modal estiver ativo, jogador não se move
    this.player.canMove = !Dialogue.isActive() && !Codex.isOpen() && !this.scrollModalOpen && !this.chapterComplete;

    // Atualiza jogador com plataformas
    this.player.update(dt, this.platforms);

    // Atualiza Crocodilo
    if (this.crocodile) {
      this.crocodile.update(dt, this.player);

      // Checa se o ataque de Hórus acerta o crocodilo
      if (this.player.isAttacking && this.player.attackHitbox && this.crocodile.state !== 'RETREATED') {
        const box = this.player.attackHitbox;
        const cLeft = this.crocodile.x - 30;
        const cRight = this.crocodile.x + 30;
        const cTop = this.crocodile.y - 25;
        const cBottom = this.crocodile.y;

        if (box.x < cRight && box.x + box.width > cLeft && box.y < cBottom && box.y + box.height > cTop) {
          this.crocodile.takeDamage(22);
          this.camera.shake(0.2, 3);
          this.player.attackHitbox = null; // Um golpe por swing
        }
      }
    }

    // Atualiza animação da comporta se o puzzle foi resolvido
    if (this.puzzle.isSolved && this.puzzle.gate.openAmount < 1) {
      this.puzzle.gate.openAmount = Math.min(1, this.puzzle.gate.openAmount + dt * 0.8);
    }

    // Atualiza Câmera
    this.camera.update(dt);

    // Atualiza HUD
    this.updateStatusBars();

    // Atualiza sistemas de diálogo e codex
    Dialogue.update(dt);
    Codex.update();

    // Checa interações via [E / Enter]
    if (Input.isActionJustPressed('INTERACT') && this.player.canMove) {
      this.handleInteractions();
    }

    // Atualiza mensagens contextuais do tutorial conforme posição de Hórus
    if (this.player.x < 650) {
      this.tutorialMessage = 'MOMENTO 1: Ruínas do Palácio — Use [A/D] para andar, [W/ESPAÇO] para pular, [SHIFT] para correr.';
    } else if (this.player.x < 1150) {
      this.tutorialMessage = 'MOMENTO 2: Margem do Nilo — Salte pelas pedras sobre a correnteza para atravessar o canal.';
    } else if (this.player.x < 1600 && !this.puzzle.isSolved) {
      this.tutorialMessage = 'MOMENTO 3: O Caminho das Águas — Gire os 3 anéis da calha com [E] até alinhá-los e puxe a alavanca.';
    } else if (this.player.x < 2050 && this.crocodile && this.crocodile.state !== 'RETREATED') {
      this.tutorialMessage = 'MOMENTO 4: Pântano do Delta — [J] Atacar com bastão · [K] Escudo de Luz de Ísis · [L] Esquivar.';
    } else if (!this.altar.scrollCollected) {
      this.tutorialMessage = 'MOMENTO 5: O Refúgio de Quemis — Aproxime-se do altar de Ísis e recolha o pergaminho sagrado [E].';
    }

    // Modal de Conclusão do Capítulo
    if (this.chapterComplete) {
      this.chapterTimer += dt;
      if (Input.isActionJustPressed('INTERACT') && this.chapterTimer > 1.5) {
        // Avança para o Ato I (Tribunal de Heliópolis)
        Scenes.goTo('Act1');
      } else if (Input.isActionJustPressed('MENU') && this.chapterTimer > 1.5) {
        Scenes.goTo('Menu');
      }
    }
  }

  handleInteractions() {
    const px = this.player.x;
    const py = this.player.y;

    // 1. Interação com Ânforas/Vasos
    for (const urn of this.urns) {
      if (Math.hypot(px - urn.x, py - urn.y) < 40) {
        urn.inspected = true;
        Sound.playInteract();
        Dialogue.startSequence([
          { speaker: 'Hórus', tag: 'A', text: urn.text }
        ]);
        return;
      }
    }

    // 2. Interação com Segmentos do Puzzle Hidráulico
    for (const seg of this.puzzle.segments) {
      if (Math.hypot(px - seg.x, py - seg.y) < 42 && !this.puzzle.isSolved) {
        seg.angle = (seg.angle + 90) % 360;
        Sound.playLever();
        return;
      }
    }

    // 3. Interação com a Alavanca do Puzzle
    if (Math.hypot(px - this.puzzle.lever.x, py - this.puzzle.lever.y) < 48 && !this.puzzle.isSolved) {
      this.checkPuzzleSolution();
      return;
    }

    // 4. Interação com o Altar de Quemis (Coleta do Primeiro Pergaminho)
    if (Math.hypot(px - this.altar.x, py - this.altar.y) < 55 && !this.altar.scrollCollected) {
      this.collectFirstScroll();
      return;
    }
  }

  checkPuzzleSolution() {
    Sound.playLever();
    this.puzzle.lever.pulled = true;

    // Verifica se todos os 3 segmentos estão alinhados horizontalmente (ângulo 0°)
    const allAligned = this.puzzle.segments.every(s => s.angle % 360 === 0);

    if (allAligned) {
      this.puzzle.isSolved = true;
      this.puzzle.isFlowing = true;
      Sound.playPuzzleSolved();
      this.camera.shake(0.6, 6);

      Dialogue.startSequence([
        {
          speaker: 'Hórus',
          tag: 'A',
          text: 'Os canais alinharam-se! A água do Nilo flui para o contrapeso e a comporta de pedra se ergue!'
        }
      ], null, 'Nota Histórica [A]: Antigos sistemas de irrigação e represamento no Egito utilizavam a força das cheias do Nilo e comportas de contrapeso para fertilizar os campos de cereais.');

      this.updateHUD();
    } else {
      // Feedback de erro visual e sonoro discreto
      this.camera.shake(0.15, 2);
      Dialogue.startSequence([
        {
          speaker: 'Hórus',
          tag: 'A',
          text: 'A água não alcançou o contrapeso. As calhas de pedra ainda estão tortas. Preciso girá-las com [E] até que apontem na direção do fluxo.'
        }
      ]);
      // Reseta alavanca
      setTimeout(() => {
        this.puzzle.lever.pulled = false;
      }, 500);
    }
  }

  collectFirstScroll() {
    this.altar.scrollCollected = true;
    Sound.playFanfare();
    this.camera.shake(0.3, 4);

    // Desbloqueia no Storage e Codex
    Storage.unlockCodexEntry('chemmis_sanctuary');
    Storage.unlockCodexEntry('horus_young');
    Storage.unlockCodexEntry('crocodile_sobek');
    Storage.unlockCodexEntry('scroll_chemmis');

    this.chapterComplete = true;
    this.chapterTimer = 0;
    this.updateHUD();
  }

  render(ctx) {
    const W = CONFIG.VIRTUAL_WIDTH;
    const H = CONFIG.VIRTUAL_HEIGHT;

    // 1. Aplica Câmera com Shake e Suavização
    this.camera.apply(ctx);

    // 2. FUNDO PARALLAX: Céu do Entardecer e Pirâmides Distantes
    this.renderParallaxBackground(ctx);

    // 3. ESTRUTURAS E TERRENO DO CENÁRIO (2400 pixels de extensão)
    this.renderWorldEnvironment(ctx);

    // 4. ELEMENTOS INTERATIVOS DO PUZZLE E VASOS
    this.renderInteractiveObjects(ctx);

    // 5. CROCODILO DO PÂNTANO (Momento 4)
    if (this.crocodile) {
      this.crocodile.render(ctx);
    }

    // 6. JOGADOR (Hórus Jovem)
    this.player.render(ctx);

    // 7. RESTAURA CÂMERA
    this.camera.restore(ctx);

    // 8. OVERLAY DE BANNER DE TUTORIAL E OBJETIVO
    this.renderTutorialHUD(ctx);

    // 9. TELA DE VITÓRIA / CONCLUSÃO DO CAPÍTULO
    if (this.chapterComplete) {
      this.renderChapterCompleteOverlay(ctx);
    }
  }

  // Fundo Parallax em camadas
  renderParallaxBackground(ctx) {
    const camX = this.camera.x;

    // Camada 1: Céu crepuscular do Egito (Dourado, Âmbar e Azul Profundo)
    const skyGrad = ctx.createLinearGradient(0, 0, 0, 240);
    skyGrad.addColorStop(0, '#0f2027');
    skyGrad.addColorStop(0.4, '#203a43');
    skyGrad.addColorStop(0.7, '#d97706');
    skyGrad.addColorStop(1, '#fde68a');
    ctx.fillStyle = skyGrad;
    ctx.fillRect(camX, 0, CONFIG.VIRTUAL_WIDTH, 240);

    // Sol dourado no horizonte
    ctx.fillStyle = '#fef08a';
    ctx.beginPath();
    ctx.arc(420 + camX * 0.1, 95, 26, 0, Math.PI * 2);
    ctx.fill();

    // Camada 2: Pirâmides distantes (movem-se a 20% da velocidade da câmera)
    const pyrOffsetX = camX * 0.2;
    this.drawParallaxPyramid(ctx, 240 + pyrOffsetX, 220, 180, 110, '#b45309');
    this.drawParallaxPyramid(ctx, 480 + pyrOffsetX, 220, 240, 145, '#92400e');
    this.drawParallaxPyramid(ctx, 880 + pyrOffsetX, 220, 190, 120, '#b45309');
    this.drawParallaxPyramid(ctx, 1340 + pyrOffsetX, 220, 260, 150, '#78350f');

    // Aves migratórias voando ao longe sobre o Nilo
    ctx.strokeStyle = '#451a03';
    ctx.lineWidth = 1.5;
    for (let b = 0; b < 5; b++) {
      const bx = ((this.time * 25 + b * 45) % (this.worldWidth + 200)) - 100;
      const by = 40 + Math.sin(this.time * 3 + b) * 12 + b * 8;
      ctx.beginPath();
      ctx.moveTo(bx - 6, by + 3);
      ctx.quadraticCurveTo(bx - 3, by - 3, bx, by);
      ctx.quadraticCurveTo(bx + 3, by - 3, bx + 6, by + 3);
      ctx.stroke();
    }
  }

  drawParallaxPyramid(ctx, x, y, width, height, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(x - width / 2, y);
    ctx.lineTo(x, y - height);
    ctx.lineTo(x + width / 2, y);
    ctx.closePath();
    ctx.fill();

    // Sombra da vertente oeste
    ctx.fillStyle = 'rgba(0, 0, 0, 0.25)';
    ctx.beginPath();
    ctx.moveTo(x, y - height);
    ctx.lineTo(x + width / 2, y);
    ctx.lineTo(x, y);
    ctx.closePath();
    ctx.fill();
  }

  // Renderiza todo o mundo através dos 5 momentos
  renderWorldEnvironment(ctx) {
    const time = this.time;

    // 1. PISO BASE (Arenito nas ruínas e areia/lama nas margens do Nilo)
    // Ruínas do Palácio (x: 0 a 650)
    EnvironmentSprites.drawStonePlatform(ctx, 0, 300, 680, 60);

    // Margem e Rio Nilo (x: 680 a 1150)
    // Água fluindo no leito do rio
    EnvironmentSprites.drawNileWater(ctx, 680, 290, 480, 70, time);

    // Terraço do Canal do Puzzle (x: 1150 a 1620)
    EnvironmentSprites.drawStonePlatform(ctx, 1150, 300, 480, 60);

    // Pântano denso de Chemmis (x: 1620 a 2400)
    EnvironmentSprites.drawNileWater(ctx, 1620, 290, 780, 70, time);
    // Margem final do santuário
    EnvironmentSprites.drawStonePlatform(ctx, 2180, 300, 220, 60);

    // 2. PLATAFORMAS ELEVADAS
    this.platforms.forEach(p => {
      EnvironmentSprites.drawStonePlatform(ctx, p.x, p.y, p.width, p.height);
    });

    // 3. VEGETAÇÃO, COLUNAS E DETALHES VISUAIS POR BIOMA

    // Momento 1: Colunas de Lótus quebradas e muros de arenito
    for (let cx = 80; cx <= 560; cx += 160) {
      this.drawRuinedColumn(ctx, cx, 300, 110 + (cx % 30));
    }

    // Momento 2: Palmeiras e Papiros nas margens do Nilo
    EnvironmentSprites.drawPalmTree(ctx, 720, 290, time);
    EnvironmentSprites.drawPapyrusCluster(ctx, 800, 290, time, 6);
    EnvironmentSprites.drawPalmTree(ctx, 1080, 290, time);
    EnvironmentSprites.drawPapyrusCluster(ctx, 1110, 290, time, 7);

    // Momento 4: Pântano denso onde espreita o crocodilo
    for (let px = 1640; px <= 2120; px += 75) {
      EnvironmentSprites.drawPapyrusCluster(ctx, px, 295, time, 8);
    }

    // Momento 5: Altar de Quemis
    EnvironmentSprites.drawChemmisAltar(ctx, this.altar.x, this.altar.y, time, this.altar.scrollCollected);
    EnvironmentSprites.drawPalmTree(ctx, 2220, 300, time);
    EnvironmentSprites.drawPalmTree(ctx, 2360, 300, time);
  }

  // Renderiza objetos interativos: vasos, anéis giratórios, alavanca e comporta
  renderInteractiveObjects(ctx) {
    const px = this.player.x;
    const py = this.player.y;

    // 1. Vasos / Ânforas
    this.urns.forEach(urn => {
      EnvironmentSprites.drawUrn(ctx, urn.x, urn.y, urn.inspected);
      // Dica flutuante [E] se perto
      if (Math.hypot(px - urn.x, py - urn.y) < 40) {
        this.drawInteractHint(ctx, urn.x, urn.y - 28, '[E] Examinar Ânfora');
      }
    });

    // 2. Segmentos do Puzzle Hidráulico (Momento 3)
    this.puzzle.segments.forEach((seg, idx) => {
      EnvironmentSprites.drawChannelSegment(ctx, seg.x, seg.y, seg.angle, this.puzzle.isFlowing);
      // Dica de girar se o puzzle não estiver resolvido
      if (Math.hypot(px - seg.x, py - seg.y) < 42 && !this.puzzle.isSolved) {
        this.drawInteractHint(ctx, seg.x, seg.y - 30, `[E] Girar Canal (${seg.angle}°)`);
      }
    });

    // 3. Alavanca do Puzzle
    EnvironmentSprites.drawLever(ctx, this.puzzle.lever.x, this.puzzle.lever.y, this.puzzle.lever.pulled);
    if (Math.hypot(px - this.puzzle.lever.x, py - this.puzzle.lever.y) < 48 && !this.puzzle.isSolved) {
      this.drawInteractHint(ctx, this.puzzle.lever.x, this.puzzle.lever.y - 30, '[E] Acionar Alavanca');
    }

    // 4. Comporta de Pedra
    EnvironmentSprites.drawSluiceGate(ctx, this.puzzle.gate.x, this.puzzle.gate.y, this.puzzle.gate.openAmount, this.time);

    // 5. Pergaminho no Altar (Momento 5)
    if (!this.altar.scrollCollected && Math.hypot(px - this.altar.x, py - this.altar.y) < 55) {
      this.drawInteractHint(ctx, this.altar.x, this.altar.y - 56, '✧ [E] Resgatar Pergaminho Sagrado ✧');
    }
  }

  // Coluna em ruínas estilizada
  drawRuinedColumn(ctx, x, groundY, height) {
    ctx.save();
    ctx.fillStyle = '#6b4f2c';
    ctx.fillRect(x - 12, groundY - height, 24, height);

    // Fuste com topo rachado
    ctx.fillStyle = '#4a361e';
    ctx.beginPath();
    ctx.moveTo(x - 12, groundY - height);
    ctx.lineTo(x - 2, groundY - height - 8);
    ctx.lineTo(x + 12, groundY - height + 4);
    ctx.lineTo(x + 12, groundY - height);
    ctx.closePath();
    ctx.fill();

    // Faixas douradas antigas
    ctx.fillStyle = CONFIG.COLORS.SAND_GOLD;
    ctx.fillRect(x - 12, groundY - height * 0.7, 24, 4);
    ctx.fillRect(x - 12, groundY - height * 0.35, 24, 4);

    // Base
    ctx.fillStyle = '#2c1e10';
    ctx.fillRect(x - 16, groundY - 8, 32, 8);
    ctx.restore();
  }

  // Balão de dica interativa flutuante [E]
  drawInteractHint(ctx, x, y, text) {
    ctx.save();
    const floatY = Math.sin(this.time * 6) * 3;
    ctx.font = 'bold 9px Cinzel, serif';
    const tw = ctx.measureText(text).width;

    ctx.fillStyle = 'rgba(7, 11, 20, 0.92)';
    ctx.strokeStyle = CONFIG.COLORS.ROYAL_GOLD;
    ctx.lineWidth = 1;
    ctx.fillRect(x - tw / 2 - 6, y + floatY - 12, tw + 12, 16);
    ctx.strokeRect(x - tw / 2 - 6, y + floatY - 12, tw + 12, 16);

    ctx.fillStyle = CONFIG.COLORS.ROYAL_GOLD;
    ctx.textAlign = 'center';
    ctx.fillText(text, x, y + floatY);
    ctx.restore();
  }

  // Tutorial / Dica na parte inferior do HUD
  renderTutorialHUD(ctx) {
    const W = CONFIG.VIRTUAL_WIDTH;
    const H = CONFIG.VIRTUAL_HEIGHT;

    ctx.save();
    ctx.fillStyle = 'rgba(10, 13, 20, 0.85)';
    ctx.strokeStyle = 'rgba(229, 179, 82, 0.3)';
    ctx.lineWidth = 1;

    const pad = 8;
    const boxW = W - 32;
    const boxH = 22;
    const boxX = 16;
    const boxY = H - boxH - 6;

    ctx.fillRect(boxX, boxY, boxW, boxH);
    ctx.strokeRect(boxX, boxY, boxW, boxH);

    ctx.font = '9px Cinzel, serif';
    ctx.fillStyle = '#fef08a';
    ctx.textAlign = 'center';
    ctx.fillText(this.tutorialMessage, W / 2, boxY + 14);
    ctx.restore();
  }

  // TELA DE CONCLUSÃO DO CAPÍTULO (MOMENTO 5)
  renderChapterCompleteOverlay(ctx) {
    const W = CONFIG.VIRTUAL_WIDTH;
    const H = CONFIG.VIRTUAL_HEIGHT;

    ctx.save();
    // Escurecimento translúcido
    ctx.fillStyle = 'rgba(2, 6, 12, 0.88)';
    ctx.fillRect(0, 0, W, H);

    const boxW = 460;
    const boxH = 250;
    const boxX = W / 2 - boxW / 2;
    const boxY = H / 2 - boxH / 2 - 10;

    // Painel com moldura dourada
    ctx.fillStyle = '#0a101d';
    ctx.fillRect(boxX, boxY, boxW, boxH);
    ctx.strokeStyle = CONFIG.COLORS.ROYAL_GOLD;
    ctx.lineWidth = 2;
    ctx.strokeRect(boxX, boxY, boxW, boxH);

    // Cantoneiras
    ctx.fillStyle = CONFIG.COLORS.ROYAL_GOLD;
    ctx.fillRect(boxX, boxY, 12, 4);
    ctx.fillRect(boxX, boxY, 4, 12);
    ctx.fillRect(boxX + boxW - 12, boxY, 12, 4);
    ctx.fillRect(boxX + boxW - 4, boxY, 4, 12);
    ctx.fillRect(boxX, boxY + boxH - 4, 12, 4);
    ctx.fillRect(boxX, boxY + boxH - 12, 4, 12);
    ctx.fillRect(boxX + boxW - 12, boxY + boxH - 4, 12, 4);
    ctx.fillRect(boxX + boxW - 4, boxY + boxH - 12, 4, 12);

    // Título de Conclusão
    ctx.textAlign = 'center';
    ctx.font = '900 18px Cinzel, serif';
    ctx.fillStyle = CONFIG.COLORS.ROYAL_GOLD;
    ctx.fillText('CAPÍTULO CONCLUÍDO', W / 2, boxY + 36);

    ctx.font = 'bold 12px Cinzel, serif';
    ctx.fillStyle = '#fde68a';
    ctx.letterSpacing = '1px';
    ctx.fillText('O TRONO INTERROMPIDO', W / 2, boxY + 54);

    ctx.font = '16px serif';
    ctx.fillText('🪶  ⚖️  🦅', W / 2, boxY + 80);

    // Registros Desbloqueados
    ctx.font = 'bold 11px Cinzel, serif';
    ctx.fillStyle = CONFIG.COLORS.ROYAL_GOLD;
    ctx.fillText('NOVOS REGISTROS DESBLOQUEADOS NO CODEX:', W / 2, boxY + 106);

    ctx.font = '10px Cinzel, serif';
    ctx.fillStyle = '#cbd5e1';
    ctx.fillText('✔ Hórus Jovem (Harpokrates) — O Herdeiro nos Pântanos', W / 2, boxY + 126);
    ctx.fillText('✔ Quemis (Akh-bity) — O Refúgio Sagrado do Delta', W / 2, boxY + 144);
    ctx.fillText('✔ Feras do Nilo (Crocodilo Sagrado) — Ameaça do Pântano', W / 2, boxY + 162);
    ctx.fillText('✔ Primeiro Pergaminho de Quemis — Sabedoria de Ísis', W / 2, boxY + 180);

    // Ações de Continuação
    const pulse = Math.sin(this.chapterTimer * 5) * 0.3 + 0.7;
    ctx.font = 'bold 11px Cinzel, serif';
    ctx.fillStyle = `rgba(249, 216, 119, ${pulse})`;
    ctx.fillText('► Pressione [ESPAÇO / ENTER] para prosseguir ao Tribunal de Heliópolis (Ato I) ◄', W / 2, boxY + 215);

    ctx.font = '9px Cinzel, serif';
    ctx.fillStyle = '#94a3b8';
    ctx.fillText('Pressione [ESC] para retornar ao Menu Principal', W / 2, boxY + 233);

    ctx.restore();
  }
}
