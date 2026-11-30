/**
 * ENNEAD - Bestiário (E01-E12) e Chefes (B1-B5) (Seções 14 e 15)
 * Telegraphs sempre usam cor + forma geométrica para acessibilidade.
 */
export const INIMIGOS = {
  e01: {
    id: 'e01',
    nome: 'Escorpião do Pântano',
    onde: [1, 2],
    hp: 2,
    dano: 1,
    veneno: { dps: 0.5, duracao: 3 },
    postura: 2,
    tamanho: [36, 28],
    ia: { tipo: 'patrulha', estados: ['patrulha', 'telegraph', 'estocada', 'recupera'], telegraphSeg: 0.5 },
    ataques: [{ id: 'ferrao', cor: 'dourado', forma: 'circulo', dano: 1, alcance: 48 }],
    drops: { deben: 0.25, mel: 0.25 },
    dica: 'Esquivar ou aparar o brilho dourado e golpear por trás; mel cura o veneno.',
    fonte: 'D',
    codex: 'chemmis_sanctuary'
  },
  e02: {
    id: 'e02',
    nome: 'Serpente do Papiro',
    onde: [2, 6],
    hp: 2,
    dano: 1,
    postura: 2,
    tamanho: [42, 24],
    ia: { tipo: 'emboscada', estados: ['oculta', 'telegraph', 'salto', 'recuo'], telegraphSeg: 0.4 },
    ataques: [{ id: 'bote', cor: 'vermelho', forma: 'triangulo', dano: 1, alcance: 90 }],
    drops: { deben: 0.20, pao: 0.30 },
    dica: 'Escuta ou Visão a revelam nos juncos; golpeie quando recuar após o salto.',
    fonte: 'D',
    codex: 'uadjet'
  },
  e03: {
    id: 'e03',
    nome: 'Crocodilo do Nilo',
    onde: [2, 6],
    hp: 8,
    dano: 2,
    postura: 6,
    tamanho: [96, 40],
    ia: { tipo: 'emboscada', estados: ['submerso', 'bolhas', 'mordida', 'atordoado'], telegraphSeg: 0.6 },
    ataques: [{ id: 'mordida', cor: 'vermelho', forma: 'triangulo', dano: 2, alcance: 74 }],
    drops: { deben: 0.35, pao: 0.35 },
    dica: 'Espere a mordida falhar ou bloqueie no tempo certo para atordoar por 1,5 s.',
    fonte: 'D',
    codex: 'sobek'
  },
  e04: {
    id: 'e04',
    nome: 'Hipopótamo Selvagem',
    onde: [6, 2],
    hp: 12,
    dano: 2,
    postura: 8,
    tamanho: [112, 64],
    ia: { tipo: 'investida', estados: ['patrulha', 'bufa', 'investida', 'atordoado'], telegraphSeg: 0.7 },
    ataques: [{ id: 'investida', cor: 'vermelho', forma: 'triangulo', dano: 2, alcance: 120 }],
    drops: { deben: 0.4, tamaras: 0.4 },
    dica: 'Desvie para o lado ou salte sobre a investida e ataque os flancos.',
    fonte: 'D',
    codex: 'taweret'
  },
  e05: {
    id: 'e05',
    nome: 'Víbora-de-Chifres',
    onde: [7],
    hp: 3,
    dano: 1,
    postura: 2,
    tamanho: [40, 24],
    ia: { tipo: 'emboscada', estados: ['enterrada', 'chocalho', 'salto', 'recupera'], telegraphSeg: 0.5 },
    ataques: [{ id: 'salto_lateral', cor: 'vermelho', forma: 'triangulo', dano: 1, alcance: 80 }],
    drops: { deben: 0.25, mel: 0.2 },
    dica: 'Use Escuta (1/16) para ouvir o chocalho na areia.',
    fonte: 'D',
    codex: 'desheret'
  },
  e06: {
    id: 'e06',
    nome: 'Escorpião Vermelho',
    onde: [7],
    hp: 3,
    dano: 1,
    postura: 3,
    tamanho: [40, 30],
    ia: { tipo: 'patrulha', estados: ['patrulha', 'telegraph', 'combo_duplo', 'recupera'], telegraphSeg: 0.45 },
    ataques: [{ id: 'combo', cor: 'dourado', forma: 'circulo', dano: 1, hits: 2, alcance: 54 }],
    drops: { deben: 0.3, unguento: 0.2 },
    dica: 'Variante veloz que desfere duas estocadas seguidas.',
    fonte: 'A',
    codex: 'desheret'
  },
  e07: {
    id: 'e07',
    nome: 'Chacais do Deserto',
    onde: [7],
    hp: 2,
    dano: 1,
    postura: 2,
    tamanho: [46, 36],
    ia: { tipo: 'flanqueio', estados: ['cercar', 'telegraph', 'onda', 'recupera'], telegraphSeg: 0.8 },
    ataques: [{ id: 'bote_bando', cor: 'dourado', forma: 'circulo', dano: 1, alcance: 62 }],
    drops: { deben: 0.2, pao: 0.3 },
    dica: 'Não são Anúbis; mantenha as costas protegidas e use golpes amplos.',
    fonte: 'D',
    codex: 'anubis'
  },
  e08: {
    id: 'e08',
    nome: 'Tempestade de Seth',
    onde: [1, 2, 7, 10],
    hp: 999,
    indestrutivel: true,
    dano: 1,
    postura: 99,
    tamanho: [48, 200],
    ia: { tipo: 'perigo_ambiental', estados: ['ruge', 'avanca'], telegraphSeg: 1.0 },
    ataques: [{ id: 'rajada_areia', cor: 'vermelho', forma: 'triangulo', dano: 1, empurra: 90 }],
    drops: {},
    dica: 'Indestrutível: abrigue-se atrás de rochas ou use esquiva / Velocidade de Shu.',
    fonte: 'A',
    codex: 'seth'
  },
  e09: {
    id: 'e09',
    nome: 'Abutre do Deserto',
    onde: [7],
    hp: 2,
    dano: 1,
    postura: 2,
    tamanho: [48, 32],
    ia: { tipo: 'aereo', estados: ['planando', 'sombra', 'mergulho', 'sobe'], telegraphSeg: 0.6 },
    ataques: [{ id: 'mergulho', cor: 'vermelho', forma: 'triangulo', dano: 1, alcance: 44 }],
    drops: { deben: 0.25, tamaras: 0.25 },
    dica: 'Observe a sombra no chão por 0,6 s; derrube com arco ou Rajada Solar.',
    fonte: 'D',
    codex: 'desheret'
  },
  e10: {
    id: 'e10',
    nome: 'Sombra de Isfet',
    onde: [9, 10, 11],
    hp: 4,
    dano: 1,
    postura: 3,
    tamanho: [44, 56],
    ehIsfet: true,
    ia: { tipo: 'flutuante', estados: ['orbita', 'telegraph', 'orbe_azul', 'recupera'], telegraphSeg: 0.6 },
    ataques: [{ id: 'orbe_azul', cor: 'azul', forma: 'losango', dano: 1, projetil: true, velocidade: 185 }],
    drops: { deben: 0.3, cerveja: 0.25 },
    dica: 'Reflita o orbe azul com Proteção de Ma’at [U] ou destrua com Rajada Solar (×2 dano).',
    fonte: 'D/A',
    codex: 'duat'
  },
  e11: {
    id: 'e11',
    nome: 'Serpente-Guardiã da Porta',
    onde: [9],
    hp: 3,
    dano: 2,
    postura: 99,
    tamanho: [64, 96],
    ia: { tipo: 'guardia_porta', estados: ['vigia', 'ruge'], telegraphSeg: 0.5 },
    ataques: [{ id: 'cauda', cor: 'vermelho', forma: 'triangulo', dano: 2, alcance: 80 }],
    drops: {},
    dica: 'Só ataca se disser o nome errado na porta (P16).',
    fonte: 'D',
    codex: 'amduat'
  },
  e12: {
    id: 'e12',
    nome: 'Mensageiro do Ocidente',
    onde: [9],
    hp: 6,
    dano: 2,
    postura: 5,
    tamanho: [48, 72],
    ia: { tipo: 'patrulha', estados: ['vigia', 'telegraph', 'golpe', 'recupera'], telegraphSeg: 0.6 },
    ataques: [{ id: 'lamina_ocidente', cor: 'dourado', forma: 'circulo', dano: 2, alcance: 68 }],
    drops: { deben: 0.4, agua_nilo: 0.3 },
    dica: 'Hostil sem o passe de Thoth; evite seu campo de visão ou apare o golpe dourado.',
    fonte: 'D/I',
    codex: 'oeste'
  }
};

export const CHEFES = {
  b1: {
    id: 'b1',
    cap: 2,
    nome: 'Crocodilo do Delta',
    subtitulo: 'Soberano dos Canais de Quemis',
    hpMax: 20,
    posturaMax: 8,
    fases: [
      { limiar: 1.0, nome: 'Fase 1 · Emboscada na Margem', ataques: ['mordida_emboscada', 'chicote_cauda'] },
      { limiar: 0.5, nome: 'Fase 2 · Rolamento no Canal', ataques: ['mordida_emboscada', 'rolamento', 'chicote_cauda'] }
    ],
    vitoria: 'Ao zerar a vida, o crocodilo afunda e foge em respeito ao animal sagrado.',
    recompensa: { fragmentoAnkh: 1, udjat: '1/2', codex: ['sobek', 'chemmis_sanctuary'] },
    fonte: 'D/A'
  },
  b2: {
    id: 'b2',
    cap: 6,
    nome: 'Seth-Hipopótamo',
    subtitulo: 'O Duelo do Grande Verde',
    hpMax: 40,
    posturaMax: 12,
    fases: [
      { limiar: 1.0, nome: 'Fase 1 · Superfície', ataques: ['investida_hipo', 'gotas_lama_azul'] },
      { limiar: 0.66, nome: 'Fase 2 · Submersão', ataques: ['ataque_submerso', 'gotas_lama_azul'] },
      { limiar: 0.33, nome: 'Fase 3 · Onda de Lama', ataques: ['onda_lama', 'investida_hipo'] }
    ],
    vitoria: 'Preso pela Lança Real; Ísis pede que poupe Seth (Destino o mantém vivo).',
    recompensa: { udjat: '1/8', bencao: 'furia_falcao', codex: ['grande_verde', 'taweret'] },
    fonte: 'D'
  },
  b3: {
    id: 'b3',
    cap: 9,
    nome: 'Serpente-Guardiã do Amduat',
    subtitulo: 'Guardiã dos Três Selos do Duat',
    hpMax: 3, // 3 olhos (puzzle-chefe)
    posturaMax: 3,
    isPuzzleBoss: true,
    fases: [
      { limiar: 1.0, nome: 'Despertar dos Nomes Sagrados', ataques: ['simbolos_porta', 'golpe_cauda'] }
    ],
    vitoria: 'Três olhos atingidos pela Lança após dizer os nomes certos -> a porta do salão de Osíris se abre.',
    recompensa: { udjat: '1/64', codex: ['amduat'] },
    fonte: 'D/A'
  },
  b4: {
    id: 'b4',
    cap: 10,
    nome: 'Seth, Senhor da Tempestade',
    subtitulo: 'O Terceiro Desafio da Contenda',
    hpMax: 60,
    posturaMax: 15,
    fases: [
      { limiar: 1.0, nome: 'Fase 1 · Força Bruta', ataques: ['cetro_uas_arco', 'investida_arena'] },
      { limiar: 0.66, nome: 'Fase 2 · Tempestade', ataques: ['invocar_e08', 'relampagos_chao', 'cetro_uas_arco'] },
      { limiar: 0.33, nome: 'Fase 3 · Ilusão', ataques: ['clones_sombra', 'investida_arena'] },
      { limiar: 0.10, nome: 'Final · Proteção de Ma’at', ataques: ['pacificar_maat'] }
    ],
    vitoria: 'Hórus segura [U] Proteção de Ma’at; a tempestade se dissipa e Atum decreta: "Basta."',
    recompensa: { amuleto: 'pena_maat', codex: ['seth', 'coroa_branca'] },
    fonte: 'D/A'
  },
  b5: {
    id: 'b5',
    cap: 11,
    nome: 'Apófis',
    subtitulo: 'A Serpente do Caos na Proa da Barca',
    hpMax: 50,
    posturaMax: 12,
    vitoriaGarantida: true,
    fases: [
      { limiar: 1.0, nome: 'Fase 1 · Bote ao Convés', ataques: ['bote_conves'] },
      { limiar: 0.66, nome: 'Fase 2 · Ondas de Isfet', ataques: ['chamar_e10', 'bote_conves'] },
      { limiar: 0.33, nome: 'Fase 3 · Devorar a Barca', ataques: ['boca_apofis'] }
    ],
    vitoria: 'Seth lança Tempestade de Areia na boca de Apófis enquanto Hórus acerta a Lança; o amanhecer raia.',
    recompensa: { marcaSeth: 3, codex: ['apofis', 'barca_milhoes'] },
    fonte: 'D'
  }
};
