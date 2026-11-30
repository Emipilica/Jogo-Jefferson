/**
 * ENNEAD - Dados Mestres dos 12 Capítulos (Prólogo + Caps 1-10 + Epílogo)
 * Conforme Seções 5.2, 8, 9, 22.1, 23 e Apêndice A.
 */
export const CAPITULOS = {
  cap0: {
    id: 'cap0',
    num: 0,
    codigo: 'PRÓLOGO',
    titulo: 'A Parede dos Nove',
    subtitulo: 'Templo de Heliópolis — Os Relevos da Criação',
    jogavel: 'miu',
    regiao: 'heliopolis_relevos',
    duracaoMin: 10,
    paleta: {
      skyTop: '#241811',
      skyBot: '#5c3c22',
      accent: '#f2b157',
      ambient: 'rgba(242, 177, 87, 0.14)',
      ground: '#7c5e37',
      groundTop: '#c49a5c'
    },
    ancoras: ['ancora.cap0.eneade_cinco_dias'],
    puzzles: ['p01', 'p02'],
    inimigos: [],
    chefe: null,
    mecanicasNovas: ['mover', 'pular', 'frestas', 'miar', 'codex'],
    destino: {
      fixo: 'A Enéade é formada e a fissura surge no reinado de Osíris',
      agencia: 'Ordem em que Miu explora os painéis e resolve P01/P02',
      falhaSuave: 'Miu não sofre dano; relevos recuam suavemente ao erro'
    },
    camaraSecreta: {
      id: 'camara_cap0',
      nome: 'Nicho da Lista Ritual',
      variacao: 'seth_eneade',
      recompensa: { pergaminho: 'perg.eneade_omissao', fragmentoAnkh: 1 },
      texto: 'Em algumas listas rituais de templos, o nome de Seth era omitido ou substituído por respeito temeroso [D].'
    },
    ecos: [
      { fonte: 'D', texto: 'Genealogia da Enéade de Heliópolis (Atum → Shu/Tefnut → Geb/Nut → Osíris, Ísis, Seth, Néftis) e os cinco dias obtidos por Thoth.' },
      { fonte: 'I', texto: 'A versão da maldição de Rá sobre Nut aparece em Plutarco, fonte grega tardia.' },
      { fonte: 'A', texto: 'O gato Miu como protagonista do Prólogo e relevos de templo que ganham vida interativa.' }
    ],
    recompensaCap: { codex: ['atum', 'shu', 'tefnut', 'geb', 'nut', 'osiris', 'isis', 'seth', 'neftis', 'miu'] }
  },

  cap1: {
    id: 'cap1',
    num: 1,
    codigo: 'CAPÍTULO 1',
    titulo: 'O Trono Interrompido',
    subtitulo: 'Margens do Nilo — A Busca e Restauração de Osíris',
    jogavel: 'isis',
    companheiro: 'neftis',
    regiao: 'margens_nilo',
    duracaoMin: 20,
    paleta: {
      skyTop: '#0b1c2c',
      skyBot: '#1f4e5f',
      accent: '#38bdf8',
      ambient: 'rgba(56, 189, 248, 0.12)',
      ground: '#4a3d28',
      groundTop: '#6b703c'
    },
    ancoras: ['ancora.cap1.osiris_ocidente'],
    puzzles: ['p03', 'p04'],
    inimigos: [],
    chefe: null,
    mecanicasNovas: ['heka', 'pergaminhos', 'altar_maat', 'vento_deserto'],
    destino: {
      fixo: 'Osíris morreu e passa a governar o Ocidente (Duat)',
      agencia: 'Como Ísis conduz a busca, as lanternas e o ritual',
      falhaSuave: 'Tentar ressuscitar Osíris plenamente conclui o ritual com ele como senhor do Ocidente'
    },
    camaraSecreta: {
      id: 'camara_cap1',
      nome: 'Gruta das Lamentações',
      variacao: 'morte_osiris',
      recompensa: { pergaminho: 'perg.plutarco_osiris', fragmentoAnkh: 1 },
      texto: 'Fontes antigas egípcias fazem alusões breves à morte de Osíris [D]; a arca no Nilo e as 14 partes vêm de Plutarco [I].'
    },
    ecos: [
      { fonte: 'D', texto: 'Ísis, com Néftis, busca e restaura Osíris, que passa a governar os mortos; Hórus é concebido por meios mágicos.' },
      { fonte: 'I', texto: 'A caixa lançada ao Nilo e o desmembramento em catorze partes vêm do relato tardio de Plutarco.' },
      { fonte: 'A', texto: 'Jogar como Ísis, acender as Luzes de Néftis e a corrida lateral sob o vento de Seth.' }
    ],
    recompensaCap: { codex: ['osiris', 'neftis', 'djed', 'ankh', 'evento_osiris'], bencao: 'heka_isis' }
  },

  cap2: {
    id: 'cap2',
    num: 2,
    codigo: 'CAPÍTULO 2',
    titulo: 'Quemis, o Refúgio Escondido',
    subtitulo: 'Pântanos do Delta — A Infância Oculta de Hórus',
    jogavel: 'horus_young',
    regiao: 'quemis',
    duracaoMin: 25,
    paleta: {
      skyTop: '#0f3d3e',
      skyBot: '#2c7a7b',
      accent: '#52b788',
      ambient: 'rgba(82, 183, 136, 0.14)',
      ground: '#3c4a2a',
      groundTop: '#587038'
    },
    ancoras: ['ancora.cap2.horus_cresce_delta'],
    puzzles: ['p05', 'p06'],
    inimigos: ['e01', 'e02', 'e03'],
    chefe: 'b1',
    mecanicasNovas: ['garras', 'esquiva', 'furtividade_juncos', 'consumiveis', 'udjat_rastro'],
    destino: {
      fixo: 'Hórus cresce escondido no Delta; o deserto está fora de alcance',
      agencia: 'Como sobrevive, enfrenta feras e explora os canais de Quemis',
      falhaSuave: 'Tentar ir além do limite do pântano: tempestade de areia afasta o jogador; Ísis diz "ainda não"'
    },
    camaraSecreta: {
      id: 'camara_cap2',
      nome: 'Ilhota Flutuante dos Juncos',
      variacao: 'horus_filho_velho',
      recompensa: { pergaminho: 'perg.haroeris', fragmentoAnkh: 1 },
      texto: 'Além de Harsiese (Hórus filho de Ísis), certas tradições cultuam Haroeris, "Hórus o Velho", irmão de Osíris [D/I].'
    },
    ecos: [
      { fonte: 'D', texto: 'Hórus é criado em segredo nos pântanos do Delta; Ísis o protege de escorpiões, serpentes e crocodilos.' },
      { fonte: 'I', texto: 'A ideia de ilha flutuante de Quemis inspira-se em relatos gregos (Heródoto).' },
      { fonte: 'A', texto: 'Combate com garras, chefe Crocodilo do Delta e o puzzle do Coro das Aves.' }
    ],
    recompensaCap: {
      codex: ['horus_young', 'chemmis_sanctuary', 'uadjet', 'sobek', 'tyet', 'evento_quemis'],
      udjat: '1/2',
      amuleto: 'tyet'
    }
  },

  cap3: {
    id: 'cap3',
    num: 3,
    codigo: 'CAPÍTULO 3',
    titulo: 'A Convocação da Enéade',
    subtitulo: 'Heliópolis (Iunu) — O Primeiro Tribunal',
    jogavel: 'horus',
    cameo: 'hathor',
    regiao: 'heliopolis',
    duracaoMin: 30,
    paleta: {
      skyTop: '#0b1c2c',
      skyBot: '#c88b3a',
      accent: '#f2b157',
      ambient: 'rgba(242, 177, 87, 0.10)',
      ground: '#5c4b32',
      groundTop: '#b08948'
    },
    ancoras: ['ancora.cap3.ra_adia', 'ancora.cap3.neith_indica_horus'],
    puzzles: ['p07', 'p08', 'p09', 'p18'],
    inimigos: [],
    chefe: null,
    mecanicasNovas: ['hub', 'lojas', 'debate', 'provas', 'mapa', 'lanca_real', 'velocidade_shu', 'asas_falcao', 'udjat_visao'],
    destino: {
      fixo: 'Rá adia a decisão após o impasse; Neith indica Hórus por carta',
      agencia: 'Quais provas coleta, quais missões cumpre e quais aliados convence',
      falhaSuave: 'Tentar convencer Rá de vez: Rá suspende a sessão ("preciso pensar")'
    },
    camaraSecreta: {
      id: 'camara_cap3',
      nome: 'Estela de Seti I (Subsolo do Templo)',
      variacao: 'ra_preside',
      recompensa: { pergaminho: 'perg.seti_prestige', fragmentoAnkh: 1 },
      texto: 'No Novo Império, o faraó Seti I usava "Seth" em seu próprio nome real, mostrando o prestígio de Seth [D].'
    },
    ecos: [
      { fonte: 'D', texto: 'Tribunal presidido por Rá-Harakhti; apoio de Shu, Onúris e Thoth; carta a Neith em Sais; Babai insulta Rá e Hathor o faz rir.' },
      { fonte: 'I', texto: 'Papel de Banebdjedet e variações sobre Rá-Atum e Geb como juízes.' },
      { fonte: 'A', texto: 'Cartas de Prova no debate, arena de treino com Onúris e minigame de ritmo do sistro de Hathor.' }
    ],
    recompensaCap: {
      codex: ['heliopolis', 're', 'thoth', 'neith', 'banebdjedet', 'ptah_tanen', 'onuris', 'babai', 'hathor', 'evento_tribunal1'],
      udjat: '1/4',
      bencaos: ['lanca_real', 'velocidade_shu', 'asas_falcao']
    }
  },

  cap4: {
    id: 'cap4',
    num: 4,
    codigo: 'CAPÍTULO 4',
    titulo: 'A Ilha-no-Meio',
    subtitulo: 'Margem do Nilo → Ilha-no-Meio — A Astúcia de Ísis',
    jogavel: 'isis',
    regiao: 'ilha_no_meio',
    duracaoMin: 20,
    paleta: {
      skyTop: '#162840',
      skyBot: '#d97736',
      accent: '#f2b157',
      ambient: 'rgba(217, 119, 54, 0.14)',
      ground: '#584b34',
      groundTop: '#8c764e'
    },
    ancoras: ['ancora.cap4.seth_se_condena', 'ancora.cap4.anti_punido'],
    puzzles: ['p10'],
    inimigos: [],
    chefe: null,
    mecanicasNovas: ['disfarce', 'suborno_anti', 'minigame_balsa', 'furtividade_medjay', 'dialogo_puzzle'],
    destino: {
      fixo: 'Seth se condena pelas próprias palavras; Anti é punido',
      agencia: 'Como Ísis monta o disfarce, escolhe os itens de suborno e conduz o caso do rebanho',
      falhaSuave: 'Tentar interceder por Anti: o tribunal mantém a sentença'
    },
    camaraSecreta: {
      id: 'camara_cap4',
      nome: 'Enseada do Barqueiro',
      variacao: 'neftis_seth',
      recompensa: { pergaminho: 'perg.ouro_proibido', fragmentoAnkh: 1 },
      texto: 'A punição ao barqueiro Anti explica tradições cultuais que associavam tabu ao ouro em seu santuário [D/I].'
    },
    ecos: [
      { fonte: 'D', texto: 'Proibição de Rá contra mulheres, disfarce de Ísis, suborno de Anti (comida e anel de ouro) e sua punição.' },
      { fonte: 'I', texto: 'Detalhes da aparência exata assumida por Ísis e variações sobre a parábola do rebanho.' },
      { fonte: 'A', texto: 'Minigame de montagem do disfarce, travessia de balsa e vigilância dos Medjay.' }
    ],
    recompensaCap: {
      codex: ['ilha-no-meio', 'anti', 'evento_ilha'],
      bencao: 'disfarce_isis'
    }
  },

  cap5: {
    id: 'cap5',
    num: 5,
    codigo: 'CAPÍTULO 5',
    titulo: 'As Barcas de Pedra',
    subtitulo: 'Estaleiro de Mênfis e Rio Nilo — A Perspectiva de Seth',
    jogavel: 'seth',
    regiao: 'menfis_estaleiro',
    duracaoMin: 20,
    paleta: {
      skyTop: '#2b120c',
      skyBot: '#b85328',
      accent: '#e80000',
      ambient: 'rgba(232, 0, 0, 0.10)',
      ground: '#594230',
      groundTop: '#8f6f4c'
    },
    ancoras: ['ancora.cap5.barco_afunda'],
    puzzles: ['p11'],
    inimigos: [],
    chefe: null,
    mecanicasNovas: ['kit_seth', 'forca_bruta', 'investida_seth', 'flutuacao', 'corrida_rio'],
    destino: {
      fixo: 'O barco de pedra de Seth afunda; Hórus usa pinho coberto para parecer pedra',
      agencia: 'Como Seth projeta o casco, espiona o estaleiro e conduz o barco no rio',
      falhaSuave: 'Reforçar o casco de pedra não impede o destino: uma onda vira o barco na metade do Nilo'
    },
    camaraSecreta: {
      id: 'camara_cap5',
      nome: 'Oficina das Barcaças de Obelisco',
      variacao: 'barcas_pedra',
      recompensa: { pergaminho: 'perg.barcacas_obelisco', fragmentoAnkh: 1 },
      texto: 'Na realidade histórica, grandes blocos de pedra e obeliscos eram transportados em barcaças de madeira [D].'
    },
    ecos: [
      { fonte: 'D', texto: 'Competição das barcas de pedra (Seth) e de pinho pintado como pedra (Hórus); o barco de pedra afunda.' },
      { fonte: 'I', texto: 'Seth assume forma de hipopótamo para destruir o barco de Hórus.' },
      { fonte: 'A', texto: 'Jogar como Seth no estaleiro, projetar o casco e a onda súbita no rio.' }
    ],
    recompensaCap: {
      codex: ['menfis', 'uas', 'evento_barcos'],
      marcaSeth: 1,
      amuleto: 'uas'
    }
  },

  cap6: {
    id: 'cap6',
    num: 6,
    codigo: 'CAPÍTULO 6',
    titulo: 'Formas do Nilo',
    subtitulo: 'Manguezais e Grande Verde — O Duelo dos Hipopótamos',
    jogavel: 'horus',
    regiao: 'grande_verde',
    duracaoMin: 25,
    paleta: {
      skyTop: '#071c34',
      skyBot: '#1b5e63',
      accent: '#00f0f0',
      ambient: 'rgba(0, 240, 240, 0.10)',
      ground: '#2b3e33',
      groundTop: '#4a6b55'
    },
    ancoras: ['ancora.cap6.isis_impede_horus'],
    puzzles: ['p12'],
    inimigos: ['e03', 'e04'],
    chefe: 'b2',
    mecanicasNovas: ['forja_arpao', 'lanca_arremessavel', 'mergulho_respiro', 'parry_maat', 'furia_falcao', 'udjat_foco'],
    destino: {
      fixo: 'Ísis intervém e não deixa Hórus destruir Seth',
      agencia: 'Como luta no Grande Verde e se aceita ou resiste ao apelo de Ísis',
      falhaSuave: 'Tentar o golpe final em Seth faz o arpão escorregar; Seth escapa'
    },
    camaraSecreta: {
      id: 'camara_cap6',
      nome: 'Santuário de Taweret',
      variacao: 'hipopotamos',
      recompensa: { pergaminho: 'perg.taweret', fragmentoAnkh: 1 },
      texto: 'No Egito, a hipopótama Taweret era protetora do parto e das mães, mostrando que o animal simbolizava proteção além do perigo [D/I].'
    },
    ecos: [
      { fonte: 'D', texto: 'Hórus e Seth mergulham em forma de hipopótamos no Grande Verde; Ísis intervém.' },
      { fonte: 'I', texto: 'Taweret como contraponto protetor do simbolismo do hipopótamo.' },
      { fonte: 'A', texto: 'Forja do arpão de cobre, mergulho comprimido (P12) e chefe Seth-Hipopótamo em 3 fases.' }
    ],
    recompensaCap: {
      codex: ['grande_verde', 'taweret', 'evento_hipopotamos'],
      udjat: '1/8',
      bencaos: ['parry_maat', 'furia_falcao']
    }
  },

  cap7: {
    id: 'cap7',
    num: 7,
    codigo: 'CAPÍTULO 7',
    titulo: 'O Olho Perdido',
    subtitulo: 'Deserto Vermelho (Desheret) e Oásis — A Cura de Hathor',
    jogavel: 'horus',
    regiao: 'deserto_oasis',
    duracaoMin: 25,
    paleta: {
      skyTop: '#4a1c12',
      skyBot: '#d97724',
      accent: '#f2b157',
      ambient: 'rgba(217, 119, 36, 0.16)',
      ground: '#7d3a1e',
      groundTop: '#c46c35'
    },
    ancoras: ['ancora.cap7.hathor_restaura_olhos', 'ancora.cap7.oasis_shenusha'],
    puzzles: ['p13'],
    inimigos: ['e05', 'e06', 'e07', 'e08', 'e09'],
    chefe: null,
    mecanicasNovas: ['visao_parcial', 'udjat_escuta', 'udjat_discernimento', 'leite_gazela', 'bastao_horus', 'rajada_solar'],
    destino: {
      fixo: 'Hathor encontra Hórus e restaura sua visão com leite de gazela',
      agencia: 'Como atravessa Desheret às cegas, aproxima-se da gazela e se esconde no Oásis',
      falhaSuave: 'Tentar curar os olhos sozinho falha: somente Hathor aplica o leite de gazela'
    },
    camaraSecreta: {
      id: 'camara_cap7',
      nome: 'Observatório dos Decanos',
      variacao: 'cura_olho',
      recompensa: { pergaminho: 'perg.thoth_cura', fragmentoAnkh: 1 },
      texto: 'Nas Contendas, Hathor restaura os olhos de Hórus [D]; em outras tradições do Egito, quem cura o olho é Thoth [I].'
    },
    ecos: [
      { fonte: 'D', texto: 'Seth arranca os olhos de Hórus; Hathor o encontra e cura sua visão com leite de gazela; Hórus se esconde sob a árvore Shenusha.' },
      { fonte: 'I', texto: 'Thoth como curandeiro em outras tradições; associação das frações do Udjat (63/64) aos sentidos.' },
      { fonte: 'A', texto: 'Segmento de sobrevivência às cegas com cone de visão mínimo e som direcional.' }
    ],
    recompensaCap: {
      codex: ['desheret', 'oasis_shenusha', 'udjat_simbolo', 'evento_olhos'],
      udjat: ['1/16', '1/32'],
      arma: 'bastao_horus',
      amuleto: 'udjat'
    }
  },

  cap8: {
    id: 'cap8',
    num: 8,
    codigo: 'CAPÍTULO 8',
    titulo: 'A Vingança Silenciosa',
    subtitulo: 'Salão Noturno da Enéade — O Banquete e a Prova das Palavras',
    jogavel: 'seth',
    regiao: 'salao_noite',
    duracaoMin: 20,
    paleta: {
      skyTop: '#050b18',
      skyBot: '#122845',
      accent: '#f2b157',
      ambient: 'rgba(18, 40, 69, 0.25)',
      ground: '#1d263b',
      groundTop: '#3a4f7a'
    },
    ancoras: ['ancora.cap8.teste_thoth_disco'],
    puzzles: ['p14'],
    inimigos: [],
    chefe: null,
    mecanicasNovas: ['tabuleiro_social', 'prova_palavras'],
    destino: {
      fixo: 'Thoth expõe Seth; o disco dourado surge da cabeça de Seth e Thoth o coloca sobre a própria',
      agencia: 'Como Seth organiza os lugares, pratos e brindes do banquete',
      falhaSuave: 'Tentar fugir do salão após a prova: o selo de Ma’at fecha as portas'
    },
    camaraSecreta: {
      id: 'camara_cap8',
      nome: 'Alcova do Disco Lunar',
      variacao: 'origem_thoth',
      recompensa: { pergaminho: 'perg.thoth_disco', fragmentoAnkh: 1 },
      texto: 'O episódio mostra o disco dourado passando de Seth para Thoth [D]; tradições divergem se Thoth é filho de Rá ou figura independente [I].'
    },
    ecos: [
      { fonte: 'D', texto: 'O teste de Thoth diante da Enéade, o surgimento do disco dourado na cabeça de Seth e a declaração a favor de Hórus.' },
      { fonte: 'I', texto: 'Diferentes tradições sobre a origem genealógica de Thoth.' },
      { fonte: 'A', texto: 'Estrutura de banquete-armadilha e metáfora das palavras testemunhando para adequação pedagógica (11–17 anos).' }
    ],
    recompensaCap: {
      codex: ['thoth', 'evento_disco'],
      marcaSeth: 2,
      prova: 'prova_thoth'
    }
  },

  cap9: {
    id: 'cap9',
    num: 9,
    codigo: 'CAPÍTULO 9',
    titulo: 'A Carta de Osíris',
    subtitulo: 'Heliópolis → Abidos → Duat — A Jornada Noturna',
    jogavel: 'horus',
    cameo: 'thoth',
    regiao: 'abidos_duat',
    duracaoMin: 30,
    paleta: {
      skyTop: '#08040f',
      skyBot: '#2b1042',
      accent: '#f2b157',
      ambient: 'rgba(139, 92, 246, 0.14)',
      ground: '#160d24',
      groundTop: '#4c1d95'
    },
    ancoras: ['ancora.cap9.carta_osiris_xois'],
    puzzles: ['p15', 'p16'],
    inimigos: ['e10', 'e11', 'e12'],
    chefe: 'b3',
    mecanicasNovas: ['escrita_carta', 'vento_norte', 'duat_gravidade', 'portas_amduat', 'udjat_toque_heka'],
    destino: {
      fixo: 'A carta de Osíris chega a Rá-Harakhti em Xois',
      agencia: 'Composição dos glifos com Thoth, rota pelo vento norte e travessia das portas do Duat',
      falhaSuave: 'Tentar cruzar uma porta do Duat sem dizer o nome correto devolve ao início do corredor'
    },
    camaraSecreta: {
      id: 'camara_cap9',
      nome: 'Salão da Balança (Conhecimento Complementar)',
      variacao: 'julgamento_mortos',
      recompensa: { pergaminho: 'perg.livro_dos_mortos', fragmentoAnkh: 1 },
      texto: 'A Pesagem do Coração por Anúbis e Thoth pertence ao Livro dos Mortos, fora do julgamento de Hórus e Seth [D].'
    },
    ecos: [
      { fonte: 'D', texto: 'Carta escrita a Osíris, vento do norte enviado ao Oeste, resposta firme de Osíris e leitura por Rá em Xois.' },
      { fonte: 'I', texto: 'Amaunet associada ao vento norte e estrutura das horas do Amduat como cenário.' },
      { fonte: 'A', texto: 'Duat jogável com paleta invertida, gravidade alterada e Sombras de Isfet.' }
    ],
    recompensaCap: {
      codex: ['abidos', 'duat', 'xois', 'oeste', 'amduat', 'anubis', 'amaunet', 'evento_carta'],
      udjat: '1/64',
      prova: 'carta_osiris'
    }
  },

  cap10: {
    id: 'cap10',
    num: 10,
    codigo: 'CAPÍTULO 10',
    titulo: 'O Veredito (“Os Três Desafios”)',
    subtitulo: 'Sala da Enéade · Labirinto de Espelhos · Arena de Tempestade',
    jogavel: 'horus',
    regiao: 'arena_seth',
    duracaoMin: 30,
    paleta: {
      skyTop: '#2a0808',
      skyBot: '#7c1d13',
      accent: '#f2b157',
      ambient: 'rgba(232, 0, 0, 0.14)',
      ground: '#2b1b17',
      groundTop: '#78350f'
    },
    ancoras: ['ancora.cap10.coroa_branca_atum'],
    puzzles: ['p08', 'p17'],
    inimigos: ['e08', 'e10'],
    chefe: 'b4',
    mecanicasNovas: ['debate_final', 'labirinto_ilusoes', 'combate_pacificador', 'coroa_branca'],
    destino: {
      fixo: 'Atum determina a Coroa Branca a Hórus; Seth é colocado sob a autoridade celeste de Rá',
      agencia: 'Argumentos finais com cartas de apoio, navegação no labirinto e pacificação de Seth',
      falhaSuave: 'Tentar golpe mortal final em Seth: Ma’at o protege e a tempestade se dissipa pacificamente'
    },
    camaraSecreta: {
      id: 'camara_cap10',
      nome: 'Pilar das Duas Faces',
      variacao: 'atum_e_ra',
      recompensa: { pergaminho: 'perg.coroa_branca', fragmentoAnkh: 1 },
      texto: 'Nas Contendas, Rá-Harakhti e Atum atuam como figuras distintas; em outras fontes são unidos como Rá-Atum [D/I].'
    },
    ecos: [
      { fonte: 'D', texto: 'Atum determina que Hórus receba a Coroa Branca (Hedjet); Seth é posto sob autoridade de Rá e recebe Anat e Astarte.' },
      { fonte: 'I', texto: 'Hórus e Seth como duas faces complementares da ordem real e fronteiriça.' },
      { fonte: 'A', texto: 'Estrutura em "Os Três Desafios" (Julgamento, Labirinto de Ilusões e Combate Pacificador).' }
    ],
    recompensaCap: {
      codex: ['atum', 'anat', 'astarte', 'coroa_branca', 'evento_veredito'],
      amuleto: 'pena_maat'
    }
  },

  epilogo: {
    id: 'epilogo',
    num: 11,
    codigo: 'EPÍLOGO',
    titulo: 'A Barca de Milhões',
    subtitulo: 'Céu do Amanhecer — Seth na Proa da Barca Solar',
    jogavel: 'seth',
    aliadoIA: 'horus',
    regiao: 'barca_milhoes',
    duracaoMin: 10,
    paleta: {
      skyTop: '#060c1f',
      skyBot: '#f2b157',
      accent: '#f9d877',
      ambient: 'rgba(249, 216, 119, 0.14)',
      ground: '#6b4214',
      groundTop: '#d49a3a'
    },
    ancoras: ['ancora.epilogo.seth_defende_barca'],
    puzzles: [],
    inimigos: ['e10'],
    chefe: 'b5',
    mecanicasNovas: ['combate_bordo', 'defesa_barca', 'marca_trovao'],
    destino: {
      fixo: 'Seth defende a Barca de Milhões de Rá contra Apófis até o amanhecer',
      agencia: 'Como Seth combate as ondas de Isfet ao lado de Hórus',
      falhaSuave: 'Não há derrota definitiva a bordo: a barca solar sempre segue sua jornada'
    },
    camaraSecreta: {
      id: 'camara_epilogo',
      nome: 'Proa da Barca Solar',
      variacao: 'seth_defensor',
      recompensa: { pergaminho: 'perg.barca_milhoes', fragmentoAnkh: 1 },
      texto: 'Na cosmologia egípcia, Seth não é o "mal" absoluto, mas a força impetuosa necessária para deter Apófis a cada noite [D].'
    },
    ecos: [
      { fonte: 'D', texto: 'Seth afirma no papiro que combate o inimigo de Rá todos os dias na proa da Barca de Milhões.' },
      { fonte: 'I', texto: 'Ma’at é equilíbrio dinâmico obtido ao colocar cada força em seu devido lugar.' },
      { fonte: 'A', texto: 'Hórus lutando como aliado na barca solar e batalha jogável contra Apófis.' }
    ],
    recompensaCap: {
      codex: ['apofis', 'barca_milhoes'],
      marcaSeth: 3
    }
  }
};

export const CHAPTER_ORDER = [
  'cap0', 'cap1', 'cap2', 'cap3', 'cap4', 'cap5',
  'cap6', 'cap7', 'cap8', 'cap9', 'cap10', 'epilogo'
];
