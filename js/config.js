/**
 * ENNEAD - Configurações Gerais do Jogo
 */
export const CONFIG = {
  // Resolução virtual interna (16:9 pixel art)
  VIRTUAL_WIDTH: 640,
  VIRTUAL_HEIGHT: 360,

  // Física e movimentação
  PLAYER_SPEED: 140, // pixels por segundo
  PLAYER_RUN_SPEED: 220,
  GRAVITY: 700,
  JUMP_FORCE: 260,

  // Paleta de Cores Mítica Egípcia (Conforme Seção 3.2 do Documento)
  COLORS: {
    OBSIDIAN: '#0a0d14',
    DEEP_BLUE: '#0b1c2c',
    DARK_NAVY: '#070a10',
    LAPIS_BLUE: '#1c3d5a',
    SKY_BLUE: '#2b6cb0',
    TEAL: '#2c7a7b',
    CYAN_MAGIC: '#00e5ff',
    SAND_GOLD: '#e5b352',
    ROYAL_GOLD: '#f9d877',
    BRONZE: '#b7791f',
    TERRACOTTA: '#c85a32',
    OCHRE: '#d69e2e',
    SETH_RED: '#8b2612',
    SETH_CRIMSON: '#c53030',
    PAPYRUS: '#f5eedc',
    PAPYRUS_GREEN: '#2d6a4f',
    TEMPLE_STONE: '#343840',
    TEMPLE_WALL: '#21252d',
    NILE_WATER_DEEP: '#1a4971',
    NILE_WATER_LIGHT: '#38bdf8',
    TORCH_ORANGE: '#ff8c00',
    TORCH_YELLOW: '#ffd700',
  },

  // Configurações de áudio
  AUDIO: {
    ENABLED: true,
    MASTER_VOLUME: 0.6,
  },

  // Teclas de controle
  KEYS: {
    LEFT: ['ArrowLeft', 'KeyA'],
    RIGHT: ['ArrowRight', 'KeyD'],
    UP: ['ArrowUp', 'KeyW'],
    DOWN: ['ArrowDown', 'KeyS'],
    JUMP: ['Space', 'KeyW', 'ArrowUp'],
    RUN: ['ShiftLeft', 'ShiftRight'],
    INTERACT: ['KeyE', 'Enter', 'Space', 'MOUSE_CLICK'],
    ATTACK: ['KeyJ', 'KeyF'],
    GUARD: ['KeyK', 'KeyG'],
    DODGE: ['KeyL', 'KeyQ'],
    CODEX: ['KeyC'],
    MENU: ['Escape'],
    MUTE: ['KeyM'],
  }
};
