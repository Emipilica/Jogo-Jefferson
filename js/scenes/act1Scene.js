/**
 * Cena Interativa do ATO I — O Direito ao Trono
 * Implementa a Cena 1 (A reivindicação de Hórus) e Cena 2 (Coroação e Contestação)
 */
import { Scene } from './scene.js';
import { CONFIG } from '../config.js';
import { Camera } from '../core/camera.js';
import { Input } from '../core/input.js';
import { Sound } from '../core/sound.js';
import { Storage } from '../core/storage.js';
import { SceneRenderer } from '../graphics/renderer.js';
import { Player } from '../entities/player.js';
import { NPC } from '../entities/npc.js';
import { Dialogue } from '../systems/dialogue.js';
import { Codex } from '../systems/codex.js';
import { ACTS_DATA } from '../data/actsData.js';

export class Act1Scene extends Scene {
  constructor() {
    super('Act1');
    this.worldWidth = 1400;
    this.camera = new Camera();
    this.renderer = new SceneRenderer();

    this.player = null;
    this.npcs = [];
    this.state = 'EXPLORATION'; // 'EXPLORATION', 'DIALOGUE', 'CUTSCENE'
    this.currentSceneId = 1;
    this.actData = ACTS_DATA[0];
    this.time = 0;
  }

  enter() {
    this.time = 0;
    this.currentSceneId = 1;

    // Configura a Câmera
    this.camera.setBounds(0, this.worldWidth, 0, CONFIG.VIRTUAL_HEIGHT);

    // Inicializa o Jogador (Hórus)
    this.player = new Player(120, 300);
    this.player.bounds = { minX: 40, maxX: this.worldWidth - 60 };
    this.camera.follow(this.player);

    // Inicializa NPCs do Tribunal de Heliópolis
    this.initNPCs();

    // Atualiza HUD
    this.updateHUD();

    // Desbloqueia entradas essenciais do Codex
    Storage.unlockCodexEntry('horus');
    Storage.unlockCodexEntry('re');
    Storage.unlockCodexEntry('thoth');
    Storage.unlockCodexEntry('seth');
    Storage.unlockCodexEntry('heliopolis');

    // Inicia som ambiente místico
    Sound.startAmbient();
  }

  initNPCs() {
    this.npcs = [
      // Tochas de iluminação ao longo do salão
      new NPC('torch_1', 'TORCH', 180, 210),
      new NPC('torch_2', 'TORCH', 400, 210),
      new NPC('torch_3', 'TORCH', 620, 210),
      new NPC('torch_4', 'TORCH', 860, 210),
      new NPC('torch_5', 'TORCH', 1100, 210),

      // Thoth e o Olho Sagrado (Udjat)
      new NPC('eye_horus', 'EYE', 480, 270, 'Olho Sagrado (Udjat)', '[E] Inspecionar Olho'),
      new NPC('thoth', 'THOTH', 520, 300, 'Thoth', '[E] Falar com Thoth'),

      // Seth ao lado do estrado
      new NPC('seth', 'SETH', 880, 300, 'Seth', '[E] Confrontar Seth'),

      // Rá / Pré-Harakhti no Trono
      new NPC('ra', 'RA', 1040, 300, 'Rá (Senhor do Universo)', '[E] Reivindicar Trono')
    ];
  }

  updateHUD() {
    const actEl = document.getElementById('hud-act');
    const sceneEl = document.getElementById('hud-scene');
    const objEl = document.getElementById('objective-text');

    if (actEl) actEl.textContent = 'ATO I';
    if (sceneEl) sceneEl.textContent = this.currentSceneId === 1 ? 'Cena 1: A Reivindicação' : 'Cena 2: O Impasse';
    if (objEl) {
      if (this.currentSceneId === 1) {
        objEl.textContent = 'Aproxime-se do Tribunal e apresente a reivindicação de Hórus perante Rá [E]';
      } else {
        objEl.textContent = 'A Enéade está em conflito. Converse com Thoth ou Seth para acompanhar o julgamento.';
      }
    }
  }

  update(dt) {
    this.time += dt;

    // Se o diálogo está aberto, o jogador fica pausado
    this.player.canMove = !Dialogue.isActive() && !Codex.isOpen();

    // Atualiza jogador
    this.player.update(dt);

    // Atualiza NPCs
    this.npcs.forEach(npc => npc.update(dt, this.player));

    // Atualiza partículas de poeira e luz
    this.renderer.updateParticles(dt);

    // Atualiza câmera
    this.camera.update(dt);

    // Atualiza sistemas de diálogo e codex
    Dialogue.update(dt);
    Codex.update();

    // Checa interações via botão de ação [E]
    if (Input.isActionJustPressed('INTERACT') && this.player.canMove) {
      this.handleInteractions();
    }
  }

  handleInteractions() {
    // Procura o NPC mais próximo do jogador dentro do raio de interação
    const targetNPC = this.npcs
      .filter(npc => npc.isNearPlayer && npc.type !== 'TORCH')
      .sort((a, b) => Math.abs(a.x - this.player.x) - Math.abs(b.x - this.player.x))[0];

    if (!targetNPC) return;

    if (targetNPC.id === 'thoth' || targetNPC.id === 'eye_horus') {
      this.triggerThothDialogue();
    } else if (targetNPC.id === 'ra') {
      this.triggerCourtHearing();
    } else if (targetNPC.id === 'seth') {
      this.triggerSethConfrontation();
    }
  }

  // Interação com Thoth
  triggerThothDialogue() {
    Sound.playInteract();
    Dialogue.startSequence([
      {
        speaker: 'Thoth',
        tag: 'D',
        text: 'Saudações, Hórus, filho de Osíris. Eu porto o Olho Sagrado perante o deus solar.'
      },
      {
        speaker: 'Hórus',
        tag: 'A',
        text: 'Thoth, o escriba divino. A Enéade concederá o trono legítimo a mim?'
      },
      {
        speaker: 'Thoth',
        tag: 'D',
        text: 'Não há justiça em dar o cargo de Osíris a Seth enquanto seu filho vivo o reivindica. Avance até o estrado de Rá e faça ouvir sua voz.'
      }
    ], () => {
      Storage.unlockCodexEntry('thoth');
    }, 'Informação Educativa: Thoth desempenha no mito a função indispensável de escriba e árbitro do tribunal divino, garantindo o registro de tudo conforme Maat.');
  }

  // Audiência Principal perante Rá (Cena 1 do Roteiro)
  triggerCourtHearing() {
    Sound.playGavel();
    this.camera.shake(0.4, 4);

    const scene1 = this.actData.scenes[0];
    Dialogue.startSequence(
      scene1.dialogues,
      () => {
        // Ao concluir a Cena 1, dispara a deliberação da Cena 2
        this.triggerDeliberation();
      },
      scene1.educationalNote
    );
  }

  // Cena 2: Deliberação da Enéade e Contestação Furiosa de Seth
  triggerDeliberation() {
    this.currentSceneId = 2;
    this.updateHUD();
    Sound.playGavel();

    const scene2 = this.actData.scenes[1];
    setTimeout(() => {
      Dialogue.startSequence(
        scene2.dialogues,
        () => {
          this.camera.shake(0.6, 6);
          Sound.playFanfare();
          Storage.unlockCodexEntry('banebdjedet');
          Storage.unlockCodexEntry('shu');
          Storage.unlockCodexEntry('isis');
          Storage.unlockCodexEntry('atum');
        },
        scene2.educationalNote
      );
    }, 400);
  }

  // Confronto direto com Seth
  triggerSethConfrontation() {
    Sound.playInteract();
    this.camera.shake(0.2, 3);
    Dialogue.startSequence([
      {
        speaker: 'Seth',
        tag: 'D',
        text: 'Tu és apenas um rapaz de membros fracos! Sou eu quem enfrenta a serpente Apófis todos os dias na proa da barca solar. O trono pertence ao mais forte!'
      },
      {
        speaker: 'Hórus',
        tag: 'D',
        text: 'O trono é a herança de sangue de meu pai Osíris. A força sem justiça não constitui a realeza legítima.'
      }
    ], null, 'Informação Educativa: Seth defende a sucessão pelo mérito da força e sua utilidade vital na barca do Sol, enquanto Hórus defende a sucessão hereditária e dinástica.');
  }

  render(ctx) {
    // 1. Aplica matriz de visão da Câmera
    this.camera.apply(ctx);

    // 2. Renderiza arquitetura monumental do Templo de Heliópolis
    this.renderer.renderTempleHall(ctx, this.camera, this.worldWidth, this.time);

    // 3. Renderiza NPCs e Tochas
    this.npcs.forEach(npc => npc.render(ctx));

    // 4. Renderiza o Jogador (Hórus)
    this.player.render(ctx);

    // 5. Restaura contexto da Câmera
    this.camera.restore(ctx);
  }
}