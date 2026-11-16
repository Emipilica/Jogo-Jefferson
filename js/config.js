/**
 * ENNEAD - Configurações Gerais do Jogo
 */
export const CONFIG = {
  // Resolução virtual interna (16:9 pixel art)
  VIRTUAL_WIDTH: 640,
  VIRTUAL_HEIGHT: 360,

  // Física e movimentação
  PLAYER_SPEED: 140, // pixels por segundo
  GRAVITY: 600,
  JUMP_FORCE: 220,

  // Paleta de Cores Mítica Egípcia
  COLORS: {
    OBSIDIAN: '#121316',
    DEEP_BLUE: '#0b1c2c',
    LAPIS_BLUE: '#1c3d5a',
    SAND_GOLD: '#e5b352',
    ROYAL_GOLD: '#f9d877',
    TERRACOTTA: '#c85a32',
    PAPYRUS: '#f5eedc',
    TEMPLE_STONE: '#343840',
    TEMPLE_WALL: '#21252d',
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
    INTERACT: ['KeyE', 'Enter', 'Space'],
    CODEX: ['KeyC'],
    MENU: ['Escape'],
    MUTE: ['KeyM'],
  }
};