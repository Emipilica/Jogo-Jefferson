/**
 * ENNEAD - Balanceamento e Parâmetros de Sensação (Seção 11.2 e 14.2)
 * Valores calibrados para resolução virtual 1280x720 e tiles de 32px.
 */
export const BALANCEAMENTO = {
  VIRTUAL_WIDTH: 1280,
  VIRTUAL_HEIGHT: 720,
  TILE_SIZE: 32,

  // Movimentação e Física (Seção 11.2)
  PLAYER_WALK_SPEED: 220, // px/s (escalado para 1280x720)
  PLAYER_ACCEL_TIME: 0.08,
  GRAVITY: 1180,
  JUMP_FORCE: 520, // ~114px altura máx
  JUMP_CUT_MULT: 0.45, // Altura variável ao soltar botão
  COYOTE_TIME: 0.10,
  JUMP_BUFFER: 0.12,

  // Planeio de Hórus / Ísis
  HORUS_GLIDE_MAX_FALL: 70,
  HORUS_GLIDE_MAX_TIME: 1.4,
  HORUS_GLIDE_SEKHEM_COST: 6, // por segundo
  ISIS_GLIDE_MAX_TIME: 2.2,

  // Esquiva / Rolamento
  DODGE_DURATION: 0.28,
  DODGE_DISTANCE: 150,
  DODGE_IFRAMES: 0.20,
  DODGE_COOLDOWN: 0.55,
  SHU_DASH_MULT: 2.0,
  SHU_DASH_DURATION: 2.0,
  SHU_DASH_COST: 15,

  // Combate e Feedback (Seção 11.2 & 14.2)
  COMBO_BUFFER: 0.18,
  HIT_STOP: 0.06, // 60 ms
  SHAKE_DURATION: 0.12,
  POST_HIT_IFRAMES: 1.0,
  SPEAR_RETURN_TIME: 0.8,
  SPEAR_RANGE: 380,
  FURY_DURATION: 8.0,
  FURY_EXHAUST: 2.0,
  FURY_COST: 40,
  PARRY_WINDOW: 0.20,
  PARRY_SEKHEM_GAIN: 8,
  GUARD_SEKHEM_COST: 3, // por segundo
  GUARD_DAMAGE_MULT: 0.4, // Reduz 60% do dano
  RAJADA_COST: 12,

  // Câmera
  CAMERA_LERP: 0.10,
  CAMERA_LOOKAHEAD: 64,

  // Vida e Recursos (Seção 13)
  HP_PER_ANKH: 4,
  START_ANKHS_CAP2: 2,
  START_ANKHS_DEFAULT: 3,
  MAX_ANKHS: 8,
  MAX_SEKHEM: 100,
  SEKHEM_PER_HIT: 4,
  SEKHEM_REGEN_OUT_OF_COMBAT: 2, // por segundo após 3s
  SEKHEM_REGEN_DELAY: 3.0,

  // Equilíbrio de Ma'at
  MAAT_MIN: -100,
  MAAT_MAX: 100,
  MAAT_HIGH_THRESHOLD: 50,
  MAAT_LOW_THRESHOLD: -50,

  // Dados de Ataques de Hórus (Seção 14.2)
  ATAQUES: {
    garras_1: { dano: 1, inicioMs: 80, ativoMs: 60, recupMs: 100, alcance: 62, knockback: 40 },
    garras_2: { dano: 1, inicioMs: 70, ativoMs: 60, recupMs: 100, alcance: 66, knockback: 50 },
    garras_3: { dano: 2, inicioMs: 120, ativoMs: 80, recupMs: 220, alcance: 78, knockback: 110 },
    lanca_estocada: { dano: 2, inicioMs: 110, ativoMs: 70, recupMs: 180, alcance: 96, knockback: 80 },
    lanca_arremesso: { dano: 3, inicioMs: 140, alcance: 380, retornoSeg: 0.8, knockback: 90 },
    khopesh_1: { dano: 2, inicioMs: 90, ativoMs: 80, recupMs: 200, alcance: 82, knockback: 60 },
    khopesh_2: { dano: 2, inicioMs: 85, ativoMs: 80, recupMs: 200, alcance: 86, knockback: 70 },
    khopesh_3: { dano: 3, inicioMs: 110, ativoMs: 90, recupMs: 260, alcance: 94, knockback: 130 },
    arco: { dano: 2, inicioMs: 200, recupMs: 150, knockback: 50 },
    rajada: { dano: 2, inicioMs: 180, recupMs: 200, isfetMult: 2, custo: 12, knockback: 70 },
    furia: { dano: 5, inicioMs: 250, ativoMs: 300, recupMs: 400, alcance: 110, knockback: 140 },
    // Seth (Seção 12.2)
    cetro_uas_1: { dano: 2, inicioMs: 140, ativoMs: 90, recupMs: 220, alcance: 98, knockback: 110 },
    cetro_uas_2: { dano: 3, inicioMs: 180, ativoMs: 110, recupMs: 280, alcance: 110, knockback: 150 },
    // Ísis (Seção 12.2)
    palavra_poder: { dano: 1, inicioMs: 100, ativoMs: 80, recupMs: 160, alcance: 240, knockback: 60 }
  },

  // Drops (Seção 14.2)
  DROPS: {
    pao: 0.30,
    deben: 0.20,
    fragmento_ankh: 0.05
  }
};
