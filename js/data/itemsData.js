/**
 * ENNEAD - Itens, Armas, Amuletos, Consumíveis e Colecionáveis (Seção 19)
 */
export const ARMAS = {
  garras: {
    id: 'arma.garras',
    nome: 'Garras de Falcão',
    tipo: 'corpo',
    usuario: 'horus',
    danoText: '1 / 1 / 2',
    alcance: 62,
    descricao: 'Combo ágil de 3 golpes naturais do herdeiro-falcão.',
    uso: 'Pressione [J] em sequência para executar o combo de 3 golpes.',
    fonte: 'A',
    obtencao: 'Inicial (Cap. 2)',
    nivelMax: 1
  },
  lanca_real: {
    id: 'arma.lanca_real',
    nome: 'Lança Real (Arpão de Ísis)',
    tipo: 'mista',
    usuario: 'horus',
    danoText: 'Estocada 2 · Arremesso 3 · Retorno 1',
    alcance: 96,
    descricao: 'Lança egípcia equilibrada; no Cap. 6 é reforjada por Ísis em arpão de cobre retornável.',
    uso: '[J] para estocada longa · [K] arremessa e [K] novamente a chama de volta.',
    fonte: 'D/I',
    obtencao: 'Cap. 3 (Onúris) / Forja no Cap. 6',
    melhorias: ['Cobre (Base)', 'Bronze (+1 Dano)', 'Ponta Dourada (+Alcance e Retorno rápido)'],
    custoMelhoria: [40, 70],
    nivelMax: 3
  },
  espada_khopesh: {
    id: 'arma.khopesh',
    nome: 'Espada Cerimonial (Khopesh)',
    tipo: 'corpo',
    usuario: 'horus',
    danoText: '2 / 2 / 3 (Arco amplo)',
    alcance: 88,
    descricao: 'Lâmina curva do Novo Império forjada para varredura contra bandos.',
    uso: 'Ideal contra múltiplos inimigos como os Chacais do Deserto.',
    fonte: 'D',
    obtencao: 'Missão S07 (Vila dos Artesãos)',
    melhorias: ['Bronze Padrão', 'Fio de Bronze (+1 Dano)', 'Gravura Real (+Postura)'],
    custoMelhoria: [45, 75],
    nivelMax: 3
  },
  bastao_horus: {
    id: 'arma.bastao_horus',
    nome: 'Bastão de Hórus',
    tipo: 'distancia',
    usuario: 'horus',
    danoText: 'Rajada Solar: 2 (×2 vs Isfet)',
    alcance: 360,
    custoSekhem: 12,
    descricao: 'Cetro de poder solar que canaliza Heka em rajadas luminosas.',
    uso: 'Pressione [K] equipado para disparar Rajada Solar (12 Sekhem).',
    fonte: 'A',
    obtencao: 'Cap. 7',
    melhorias: ['Foco Inicial', 'Cristal Solar (+Alcance)', 'Luz de Rá (-3 Sekhem)'],
    custoMelhoria: [50, 80],
    nivelMax: 3
  },
  arco_composto: {
    id: 'arma.arco_composto',
    nome: 'Arco Composto',
    tipo: 'distancia',
    usuario: 'horus',
    danoText: '2 (Munição limitada)',
    alcance: 440,
    descricao: 'Arco composto de madeira, chifre e tendão característico do Novo Império.',
    uso: 'Pressione [K] para disparar flechas sem gastar Sekhem.',
    fonte: 'D',
    obtencao: 'Loja de Heliópolis (35 deben)',
    preco: 35,
    melhorias: ['Pontas de Sílex', 'Pontas de Bronze (+1 Dano)', 'Aljava Maior (+10 Flechas)'],
    custoMelhoria: [40, 65],
    nivelMax: 3
  },
  cetro_uas: {
    id: 'arma.cetro_uas',
    nome: 'Cetro Uas (Seth)',
    tipo: 'corpo',
    usuario: 'seth',
    danoText: '2 / 3 (Quebra paredes)',
    alcance: 105,
    descricao: 'Cetro com cabeça do animal de Seth, símbolo de domínio e força.',
    uso: '[J] golpe pesado que destrói barreiras rachadas · [K] Tempestade de Areia.',
    fonte: 'D',
    obtencao: 'Inicial (Seth)',
    nivelMax: 3
  }
};

export const AMULETOS = {
  ankh: {
    id: 'amuleto.ankh',
    nome: 'Amuleto Ankh',
    simbolo: '☥',
    significado: 'Vida e sopro vital.',
    efeitoTexto: '+2 pontos de vida máxima.',
    efeito: { hpMaxBonus: 2 },
    preco: 25,
    fonte: 'D',
    obtencao: 'Loja (25 deben)'
  },
  djed: {
    id: 'amuleto.djed',
    nome: 'Pilar Djed',
    simbolo: '𓊽',
    significado: 'Estabilidade e coluna vertebral de Osíris.',
    efeitoTexto: '+25% de resistência a empurrão e postura.',
    efeito: { posturaBonus: 0.25 },
    fonte: 'D',
    obtencao: 'Missão S10 (Amuleteiro)'
  },
  tyet: {
    id: 'amuleto.tyet',
    nome: 'Tyet (Nó de Ísis)',
    simbolo: '𓎬',
    significado: 'Proteção mágica e sangue de Ísis.',
    efeitoTexto: 'Cura 1 ponto de vida ao poupar ou pacificar um inimigo.',
    efeito: { curaAoPoupar: 1 },
    fonte: 'D',
    obtencao: 'Cap. 2 (Bênção de Ísis)'
  },
  udjat: {
    id: 'amuleto.udjat',
    nome: 'Olho Udjat',
    simbolo: '𓂀',
    significado: 'Integridade, cura e proteção.',
    efeitoTexto: 'Habilidades da Roda do Udjat duram +50%.',
    efeito: { udjatDuracaoMult: 1.5 },
    fonte: 'D',
    obtencao: 'Cap. 7'
  },
  escaravelho: {
    id: 'amuleto.escaravelho',
    nome: 'Escaravelho (Khepri)',
    simbolo: '🪲',
    significado: 'Renascimento e sol nascente.',
    efeitoTexto: '+50% de regeneração de Sekhem.',
    efeito: { sekhemRegenMult: 1.5 },
    preco: 30,
    fonte: 'D',
    obtencao: 'Loja (30 deben)'
  },
  uas: {
    id: 'amuleto.uas',
    nome: 'Cetro Uas',
    simbolo: '𓌀',
    significado: 'Poder e domínio.',
    efeitoTexto: '+10% de dano nos golpes.',
    efeito: { danoMult: 1.1 },
    fonte: 'D',
    obtencao: 'Cap. 5 (Seth)'
  },
  pena_maat: {
    id: 'amuleto.pena_maat',
    nome: 'Pena de Ma’at',
    simbolo: '🪶',
    significado: 'Ordem cósmica, verdade e equilíbrio.',
    efeitoTexto: 'Janela do parry +0,05 s e +1 de Ma’at por parry.',
    efeito: { parryBonusSeg: 0.05, maatPorParry: 1 },
    fonte: 'D',
    obtencao: 'Cap. 10'
  },
  colar_bastet: {
    id: 'amuleto.colar_bastet',
    nome: 'Colar de Bastet',
    simbolo: '🐱',
    significado: 'Proteção felina e memória dos templos.',
    efeitoTexto: 'Miu revela segredos automaticamente e +10% velocidade.',
    efeito: { velocidadeMult: 1.1 },
    fonte: 'D',
    obtencao: 'Achar os 10 Gatos de Bastet (A01)'
  },
  selo_escriba: {
    id: 'amuleto.escriba',
    nome: 'Amuleto do Escriba',
    simbolo: '📜',
    significado: 'Sabedoria preservada nos papiros.',
    efeitoTexto: 'Regenera 1 Sekhem/s passivo e destaca pistas no Debate.',
    efeito: { sekhemPassivo: 1 },
    fonte: 'A',
    obtencao: '100% do Codex'
  }
};

export const ITENS = {
  pao: {
    id: 'item.pao',
    nome: 'Pão Egípcio',
    tipo: 'consumivel',
    efeito: { vida: 2 },
    preco: 1,
    icone: '🍞',
    descricao: 'Pão assado em moldes de barro, alimento básico cotidiano.',
    uso: 'Restaura +2 pontos de vida.',
    fonte: 'D',
    codex: null
  },
  tamaras: {
    id: 'item.tamaras',
    nome: 'Tâmaras Secas',
    tipo: 'consumivel',
    efeito: { vida: 1, sekhem: 10 },
    preco: 1,
    icone: '🫐',
    descricao: 'Fruto doce cultivado nos oásis e margens do Nilo.',
    uso: 'Restaura +1 de vida e +10 de Sekhem.',
    fonte: 'D',
    codex: null
  },
  mel: {
    id: 'item.mel',
    nome: 'Pote de Mel',
    tipo: 'consumivel',
    efeito: { vida: 4, cura: ['veneno'] },
    preco: 5,
    icone: '🍯',
    descricao: 'Usado em remédios, curativos e oferendas.',
    uso: 'Restaura +4 de vida e cura veneno de escorpião.',
    fonte: 'D',
    codex: null
  },
  cerveja: {
    id: 'item.cerveja',
    nome: 'Cerveja de Cevada',
    tipo: 'consumivel',
    efeito: { sekhem: 30 },
    preco: 2,
    icone: '🍺',
    descricao: 'Bebida nutritiva cotidiana; na Vaca Celestial, tingida de vermelho apaziguou Sakhmet.',
    uso: 'Restaura +30 de Sekhem.',
    fonte: 'D',
    codex: 'sakhmet'
  },
  agua_nilo: {
    id: 'item.agua_nilo',
    nome: 'Água do Nilo',
    tipo: 'consumivel',
    efeito: { vida: 1, cura: ['queimadura', 'fumaca'] },
    preco: 1,
    icone: '💧',
    descricao: 'Água pura colhida das cheias benéficas de Hapi.',
    uso: 'Cura estados negativos e restaura +1 de vida.',
    fonte: 'A',
    codex: null
  },
  unguento: {
    id: 'item.unguento',
    nome: 'Unguento Médico',
    tipo: 'consumivel',
    efeito: { vida: 3, cura: ['veneno', 'queimadura'] },
    preco: 6,
    icone: '🏺',
    descricao: 'Preparo medicinal descrito em papiros terapêuticos.',
    uso: 'Cura veneno/queimaduras e restaura +3 de vida.',
    fonte: 'D',
    codex: null
  },
  natrao: {
    id: 'item.natrao',
    nome: 'Sal de Natrão',
    tipo: 'chave',
    icone: '🧂',
    descricao: 'Sal mineral natural usado em rituais de purificação e preservação.',
    uso: 'Usado no Ritual da Restauração (Cap. 1).',
    fonte: 'D',
    codex: null
  },
  leite_gazela: {
    id: 'item.leite_gazela',
    nome: 'Leite de Gazela',
    tipo: 'chave',
    icone: '🥛',
    descricao: 'Recolhido no Deserto com ajuda de Hathor para restaurar a visão de Hórus.',
    uso: 'Item-chave do Cap. 7.',
    fonte: 'D',
    codex: 'hathor'
  },
  rolo_genealogia: {
    id: 'item.rolo_genealogia',
    nome: 'Rolo de Genealogia',
    tipo: 'chave',
    icone: '📜',
    descricao: 'Registro da Casa da Vida listando Osíris (Djed), Ísis (Trono) e Hórus (Falcão).',
    uso: 'Decifra a fechadura da Sala dos Arquivos (P07).',
    fonte: 'D',
    codex: 'trono_isis'
  },
  corda_medir: {
    id: 'item.corda_medir',
    nome: 'Corda de Medir (100 Côvados)',
    tipo: 'chave',
    icone: '🪢',
    descricao: 'Corda esticada por agrimensores reais egípcios (~52,4 m por corda).',
    uso: 'Medir a base da pirâmide em P09 / S06.',
    fonte: 'D',
    codex: null
  },
  anel_ouro_comida: {
    id: 'item.anel_ouro_comida',
    nome: 'Anel de Ouro e Pão',
    tipo: 'chave',
    icone: '💍',
    descricao: 'Oferta escolhida para convencer o barqueiro Anti na margem do Nilo.',
    uso: 'Suborno documentado de Anti (Cap. 4).',
    fonte: 'D',
    codex: 'anti'
  },
  arpao_cobre: {
    id: 'item.arpao_cobre',
    nome: 'Arpão de Cobre',
    tipo: 'chave',
    icone: '🔱',
    descricao: 'Forjado por Ísis para conter o hipopótamo no Grande Verde.',
    uso: 'Aprimora a Lança Real no Cap. 6.',
    fonte: 'D/I',
    codex: 'grande_verde'
  },
  papiro_carta: {
    id: 'item.papiro_carta',
    nome: 'Carta Selada a Osíris',
    tipo: 'chave',
    icone: '✉️',
    descricao: 'Escrita por Thoth e levada por Hórus ao Ocidente atravessando o Duat.',
    uso: 'Item-chave do Cap. 9.',
    fonte: 'D',
    codex: 'oeste'
  }
};

export const RODA_UDJAT = [
  { fracao: '1/2', sentido: 'Olfato', modo: 'Rastro', efeito: 'Mostra o caminho até o próximo objetivo por 5 s.', custo: 0, cap: 2, fonte: 'I' },
  { fracao: '1/4', sentido: 'Visão', modo: 'Visão do Udjat', efeito: 'Revela glifos escondidos, portas secretas e clones sem sombra.', custo: 4, cap: 3, fonte: 'I' },
  { fracao: '1/8', sentido: 'Pensamento', modo: 'Foco de Thoth', efeito: 'Desacelera o tempo (30%) por 2 s.', custo: 6, cap: 6, fonte: 'I' },
  { fracao: '1/16', sentido: 'Audição', modo: 'Escuta', efeito: 'Mostra origem de sons e revela inimigos ocultos.', custo: 3, cap: 7, fonte: 'I' },
  { fracao: '1/32', sentido: 'Paladar', modo: 'Discernimento', efeito: 'Indica água/comida segura e a oferenda correta.', custo: 0, cap: 7, fonte: 'I' },
  { fracao: '1/64', sentido: 'Tato', modo: 'Toque de Heka', efeito: 'Interage com selos mágicos e mecanismos do Duat.', custo: 5, cap: 9, fonte: 'I' }
];
