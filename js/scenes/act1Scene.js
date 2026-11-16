/**
 * Cena do ATO I — O Tribunal dos Deuses
 * Fielmente ambientada conforme os Cenários e Duelo das Imagens 2, 3 e 4
 */
import { Scene } from './scene.js';
import { CONFIG } from '../config.js';
import { Camera } from '../core/camera.js';
import { Input } from '../core/input.js';
import { Sound } from '../core/sound.js';
import { Storage } from '../core/storage.js';
import { SceneRenderer } from '../graphics/renderer.js';
import { Sprites } from '../graphics/sprites.js';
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
    this.currentSceneId = 1;
    this.actData = ACTS_DATA[0];
    this.time = 0;
    this.inSethDuelMode = false;
  }

  enter() {
    this.time = 0;
    this.currentSceneId = 1;
    this.inSethDuelMode = false;

    // Configura a Câmera 2D
    this.camera.setBounds(0, this.worldWidth, 0, CONFIG.VIRTUAL_HEIGHT);

    // Inicializa o Jogador (Hórus com capa azul e aura ciana da Imagem 5)
    this.player = new Player(140, 300);
    this.player.bounds = { minX: 40, maxX: this.worldWidth - 60 };
    this.camera.follow(this.player);

    // Inicializa NPCs e Altares no Templo Monumental
    this.initEntities();

    // Ativa HUD do jogador e esconde Boss bar inicialmente
    const hud = document.getElementById('game-hud');
    const bossHud = document.getElementById('boss-hud');
    if (hud) hud.classList.remove('hidden');
    if (bossHud) bossHud.classList.add('hidden');

    // Desbloqueia entradas essenciais
    Storage.unlockCodexEntry('horus');
    Storage.unlockCodexEntry('re');

    Sound.startAmbient();
  }

  initEntities() {
    this.npcs = [
      // Tochas nas colunas
      new NPC('torch_1', 'TORCH', 180, 200),
      new NPC('torch_2', 'TORCH', 440, 200),
      new NPC('torch_3', 'TORCH', 640, 200),
      new NPC('torch_4', 'TORCH', 920, 200),
      new NPC('torch_5', 'TORCH', 1200, 200),

      // Thoth (Escriba Sagrado da Imagem 4)
      new NPC('thoth', 'THOTH', 480, 300, 'Thoth', '[E] Falar com Thoth'),

      // Altar do Ankh Flamejante no centro do Tribunal (Imagem 2 - Painel 2)
      new NPC('ankh_altar', 'ANKH_ALTAR', 540, 300, 'Altar do Ankh', '[E] Orar perante o Ankh'),

      // Rá / Pré-Harakhti no Trono Supremo
      new NPC('ra', 'RA', 980, 300, 'Rá (Senhor do Universo)', '[E] Apresentar Reivindicação'),

      // Seth (Sete - O Rival com Aura Vermelha e Lança da Imagem 2 e 5)
      new NPC('seth', 'SETH', 1140, 300, 'Sete', '[E] Confrontar Sete')
    ];
  }

  update(dt) {
    this.time += dt;

    // Jogador só se move fora de diálogos e menus
    this.player.canMove = !Dialogue.isActive() && !Codex.isOpen();
    this.player.update(dt);

    // Atualiza NPCs e partículas
    this.npcs.forEach(npc => npc.update(dt, this.player));
    this.renderer.updateParticles(dt);

    this.camera.update(dt);
    Dialogue.update(dt);
    Codex.update();

    if (Input.isActionJustPressed('INTERACT') && this.player.canMove) {
      this.handleInteractions();
    }
  }

  handleInteractions() {
    const targetNPC = this.npcs
      .filter(npc => npc.isNearPlayer && npc.type !== 'TORCH')
      .sort((a, b) => Math.abs(a.x - this.player.x) - Math.abs(b.x - this.player.x))[0];

    if (!targetNPC) return;

    if (targetNPC.id === 'thoth') {
      this.triggerThothDialogue();
    } else if (targetNPC.id === 'ra') {
      this.triggerCourtHearing();
    } else if (targetNPC.id === 'seth') {
      this.triggerSethDuel();
    } else if (targetNPC.id === 'ankh_altar') {
      Sound.playFanfare();
      Dialogue.startSequence([
        {
          speaker: 'Voz dos Deuses',
          tag: 'D',
          text: 'O Ankh flameja no centro do santuário. A vida eterna e a ordem cósmica (Maat) sustentam a legitimidade do trono do Egito.'
        }
      ], null, 'Informação Educativa: O Ankh simboliza a vida eterna e a força vital divina dada pelos deuses aos legítimos faraós.');
    }
  }

  // Diálogo com Thoth com Múltipla Escolha (Imagem 4 - Topo Esquerdo)
  triggerThothDialogue() {
    Sound.playInteract();

    // Dispara a Notificação de Desbloqueio do Thoth (Imagem 4 Topo Direito)
    if (Storage.unlockCodexEntry('thoth')) {
      Codex.showUnlockNotification('thoth');
    }

    Dialogue.startSequence([
      {
        speaker: 'Thoth',
        tag: 'D',
        text: 'O conhecimento é uma luz que não se apaga, Hórus. Ele não apenas ilumina o caminho, mas também revela os muitos caminhos que existem.',
        choices: [
          {
            text: 'O que você quer dizer?',
            onSelect: () => {
              Sound.playInteract();
            }
          },
          {
            text: 'Qual é o meu papel nisso?',
            onSelect: () => {
              Sound.playInteract();
            }
          },
          {
            text: 'Vou continuar até Rá.',
            onSelect: () => {
              Sound.playInteract();
            }
          }
        ]
      },
      {
        speaker: 'Hórus',
        tag: 'A',
        text: 'Thoth, o tribunal dos deuses reconhecerá meu direito de herança?'
      },
      {
        speaker: 'Thoth',
        tag: 'D',
        text: 'Não há justiça em conceder o cargo de Osíris a Seth enquanto seu filho legítimo vive. Apresente-se perante o trono de Rá!'
      }
    ], null, 'Informação Educativa: Thoth desempenha no mito a função indispensável de conselheiro e árbitro, registrando todos os vereditos segundo Maat.');
  }

  // Julgamento perante Rá
  triggerCourtHearing() {
    Sound.playGavel();
    this.camera.shake(0.4, 5);

    const scene1 = this.actData.scenes[0];
    Dialogue.startSequence(
      scene1.dialogues,
      () => {
        this.triggerDeliberation();
      },
      scene1.educationalNote
    );
  }

  // Deliberação da Enéade
  triggerDeliberation() {
    this.currentSceneId = 2;
    Sound.playGavel();

    const scene2 = this.actData.scenes[1];
    setTimeout(() => {
      Dialogue.startSequence(
        scene2.dialogues,
        () => {
          this.camera.shake(0.5, 6);
          Sound.playFanfare();
          Storage.unlockCodexEntry('isis');
          Storage.unlockCodexEntry('seth');
          Storage.unlockCodexEntry('osiris');
        },
        scene2.educationalNote
      );
    }, 400);
  }

  // Confronto com Seth (Ativa Barra de Boss "SETE" da Imagem 2 e 3)
  triggerSethDuel() {
    Sound.playGavel();
    this.camera.shake(0.4, 6);
    this.inSethDuelMode = true;

    // Ativa a barra de Boss de SETE no HUD
    const bossHud = document.getElementById('boss-hud');
    if (bossHud) bossHud.classList.remove('hidden');

    Dialogue.startSequence([
      {
        speaker: 'Seth',
        tag: 'D',
        text: 'Tu és apenas um garoto de membros frágeis! Sou eu quem enfrenta a grande serpente Apófis todos os dias na proa da barca solar. Esse trono deve ser meu!'
      },
      {
        speaker: 'Hórus',
        tag: 'D',
        text: 'Meu pai Osíris governou com sabedoria e retidão. O trono me pertence por sangue e justiça perante toda a Enéade!'
      }
    ], () => {
      Codex.showUnlockNotification('seth');
    }, 'Informação Educativa: O confronto entre Hórus e Seth opõe a legitimidade dinástica hereditária contra o poder da força militar bruta.');
  }

  render(ctx) {
    this.camera.apply(ctx);

    // Renderiza o Templo Sagrado com Estátuas Colossais de Anúbis (Imagem 2 - Painel 2)
    this.renderer.renderAnubisTemple(ctx, this.camera, this.worldWidth, this.time);

    // Renderiza o Altar do Ankh Flamejante no centro
    Sprites.drawAnkhAltar(ctx, 540, 300, this.time);

    // Renderiza Entidades e NPCs
    this.npcs.forEach(npc => {
      if (npc.type === 'THOTH') {
        Sprites.drawThoth(ctx, npc.x, npc.y, this.time);
      } else if (npc.type === 'RA') {
        Sprites.drawRa(ctx, npc.x, npc.y, this.time);
      } else if (npc.type === 'SETH') {
        Sprites.drawSeth(ctx, npc.x, npc.y, this.time, false, true);
      } else if (npc.type === 'TORCH') {
        Sprites.drawTorch(ctx, npc.x, npc.y, this.time);
      }
      npc.render(ctx);
    });

    // Renderiza o Jogador (Hórus com Capa Azul e Aura Ciana - Imagem 5)
    this.player.render(ctx);

    this.camera.restore(ctx);
  }
}