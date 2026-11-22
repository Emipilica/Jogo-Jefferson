/**
 * ENNEAD - Ponto de Entrada Principal (Bootstrap)
 */
import { Engine } from './core/engine.js';
import { Scenes } from './scenes/sceneManager.js';
import { MenuScene } from './scenes/menuScene.js';
import { LoadingScene } from './scenes/loadingScene.js';
import { CutsceneScene } from './scenes/cutsceneScene.js';
import { Phase1Scene } from './scenes/phase1Scene.js';
import { IntroScene } from './scenes/introScene.js';
import { Act1Scene } from './scenes/act1Scene.js';
import { Sound } from './core/sound.js';
import { Codex } from './systems/codex.js';

window.addEventListener('DOMContentLoaded', () => {
  // 1. Inicializa o Motor do Jogo
  const engine = new Engine('gameCanvas');

  // 2. Registra todas as Cenas do Jogo (Preservando as existentes e adicionando a Introdução, Loading e Fase 1)
  Scenes.register('Menu', new MenuScene());
  Scenes.register('Loading', new LoadingScene());
  Scenes.register('Cutscene', new CutsceneScene());
  Scenes.register('Phase1', new Phase1Scene());
  Scenes.register('Intro', new IntroScene());
  Scenes.register('Act1', new Act1Scene());

  // Conecta o SceneManager ao Engine
  engine.setScene(Scenes);

  // 3. Configura Botões do HUD
  const btnSound = document.getElementById('btn-sound');
  const btnMenu = document.getElementById('btn-menu');
  const btnCodex = document.getElementById('btn-codex');

  if (btnSound) {
    btnSound.addEventListener('click', () => {
      Sound.init();
      const isMuted = Sound.toggleMute();
      btnSound.innerHTML = `<span class="btn-icon">${isMuted ? '🔇' : '🔊'}</span>`;
    });
  }

  if (btnMenu) {
    btnMenu.addEventListener('click', () => {
      Scenes.goTo('Menu');
    });
  }

  if (btnCodex) {
    btnCodex.addEventListener('click', () => {
      Codex.open();
    });
  }

  // Atalho de teclado para Mute
  window.addEventListener('keydown', (e) => {
    if (e.code === 'KeyM') {
      const isMuted = Sound.toggleMute();
      if (btnSound) {
        btnSound.innerHTML = `<span class="btn-icon">${isMuted ? '🔇' : '🔊'}</span>`;
      }
    }
  });

  // 4. Inicia na Tela de Menu Principal
  Scenes.goTo('Menu');
  engine.start();

  console.log('🏛️ ENNEAD: As Contendas de Hórus e Seth inicializado com sucesso.');
});
