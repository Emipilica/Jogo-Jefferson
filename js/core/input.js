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
      up: false,
      down: false,
      jump: false,
      action: false,
      attack: false,
      guard: false,
      dodge: false
    };

    this.lastClick = null;

    this.initKeyboard();
    this.initTouch();
    this.initMouse();
  }

  initMouse() {
    window.addEventListener('click', (e) => {
      Sound.init();
      const canvas = document.getElementById('gameCanvas');
      if (canvas) {
        const rect = canvas.getBoundingClientRect();
        const scaleX = CONFIG.VIRTUAL_WIDTH / rect.width;
        const scaleY = CONFIG.VIRTUAL_HEIGHT / rect.height;
        const x = (e.clientX - rect.left) * scaleX;
        const y = (e.clientY - rect.top) * scaleY;
        this.lastClick = { x, y };
      }
      this.keysJustPressed.add('MOUSE_CLICK');
    });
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
    const btnJump = document.getElementById('vbtn-jump');
    const btnAttack = document.getElementById('vbtn-attack');
    const btnGuard = document.getElementById('vbtn-guard');

    const bindTouch = (elem, prop) => {
      if (!elem) return;
      const start = (e) => {
        e.preventDefault();
        Sound.init();
        this.touchControls[prop] = true;
        this.keysJustPressed.add('VIRTUAL_' + prop.toUpperCase());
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
    bindTouch(btnJump, 'jump');
    bindTouch(btnAttack, 'attack');
    bindTouch(btnGuard, 'guard');
  }

  // Verifica se uma ação está pressionada continuamente
  isActionDown(actionName) {
    if (actionName === 'LEFT' && this.touchControls.left) return true;
    if (actionName === 'RIGHT' && this.touchControls.right) return true;
    if (actionName === 'JUMP' && this.touchControls.jump) return true;
    if (actionName === 'INTERACT' && this.touchControls.action) return true;
    if (actionName === 'ATTACK' && this.touchControls.attack) return true;
    if (actionName === 'GUARD' && this.touchControls.guard) return true;
    if (actionName === 'DODGE' && this.touchControls.dodge) return true;

    const keyList = CONFIG.KEYS[actionName] || [];
    return keyList.some(k => this.keysDown.has(k));
  }

  // Verifica se uma ação acabou de ser pressionada neste frame
  isActionJustPressed(actionName) {
    if (actionName === 'JUMP' && this.keysJustPressed.has('VIRTUAL_JUMP')) return true;
    if (actionName === 'INTERACT' && this.keysJustPressed.has('VIRTUAL_ACTION')) return true;
    if (actionName === 'ATTACK' && this.keysJustPressed.has('VIRTUAL_ATTACK')) return true;
    if (actionName === 'GUARD' && this.keysJustPressed.has('VIRTUAL_GUARD')) return true;

    const keyList = CONFIG.KEYS[actionName] || [];
    return keyList.some(k => this.keysJustPressed.has(k));
  }

  // Limpa o buffer de teclas pressionadas no fim de cada frame
  update() {
    this.keysJustPressed.clear();
    this.lastClick = null;
  }
}

export const Input = new InputManager();