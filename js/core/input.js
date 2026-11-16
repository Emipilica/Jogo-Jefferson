/**
 * Sistema de Entrada (InputManager)
 * Gerencia Teclado, Toque Virtual e Cliques.
 */
import { CONFIG } from '../config.js';
import { Sound } from './sound.js';

class InputManager {
  constructor() {
    this.keysDown = new Set();
    this.keysJustPressed = new Set();
    this.touchControls = {
      left: false,
      right: false,
      action: false
    };

    this.initKeyboard();
    this.initTouch();
  }

  initKeyboard() {
    window.addEventListener('keydown', (e) => {
      Sound.init(); // Ativa áudio no primeiro toque/tecla

      if (!this.keysDown.has(e.code)) {
        this.keysJustPressed.add(e.code);
      }
      this.keysDown.add(e.code);

      // Previne rolagem de página nas setas e espaço
      if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) {
        e.preventDefault();
      }
    });

    window.addEventListener('keyup', (e) => {
      this.keysDown.delete(e.code);
    });
  }

  initTouch() {
    const btnLeft = document.getElementById('vbtn-left');
    const btnRight = document.getElementById('vbtn-right');
    const btnAction = document.getElementById('vbtn-action');

    const bindTouch = (elem, prop) => {
      if (!elem) return;
      const start = (e) => {
        e.preventDefault();
        Sound.init();
        this.touchControls[prop] = true;
      };
      const end = (e) => {
        e.preventDefault();
        this.touchControls[prop] = false;
      };
      elem.addEventListener('touchstart', start);
      elem.addEventListener('touchend', end);
      elem.addEventListener('mousedown', start);
      elem.addEventListener('mouseup', end);
      elem.addEventListener('mouseleave', end);
    };

    bindTouch(btnLeft, 'left');
    bindTouch(btnRight, 'right');
    bindTouch(btnAction, 'action');
  }

  // Verifica se uma ação está pressionada continuamente
  isActionDown(actionName) {
    if (actionName === 'LEFT' && this.touchControls.left) return true;
    if (actionName === 'RIGHT' && this.touchControls.right) return true;
    if (actionName === 'INTERACT' && this.touchControls.action) return true;

    const keyList = CONFIG.KEYS[actionName] || [];
    return keyList.some(k => this.keysDown.has(k));
  }

  // Verifica se uma ação acabou de ser pressionada neste frame
  isActionJustPressed(actionName) {
    const keyList = CONFIG.KEYS[actionName] || [];
    return keyList.some(k => this.keysJustPressed.has(k));
  }

  // Limpa o buffer de teclas pressionadas no fim de cada frame
  update() {
    this.keysJustPressed.clear();
  }
}

export const Input = new InputManager();