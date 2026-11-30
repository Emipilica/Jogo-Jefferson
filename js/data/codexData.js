/**
 * Base de Dados Completa do "CODEX DE DEUSES"
 * Estruturada fielmente conforme a tela do Codex da Imagem 4
 */
export const CODEX_DATA = [
  {
    id: 'thoth',
    name: 'THOTH',
    title: 'O DEUS DA SABEDORIA',
    icon: '📝',
    tradition: 'Heliópolis (Enéade)',
    source: 'Textos das Pirâmides, Textos dos Sarcófagos',
    period: 'Novo Império (c. 1550–1070 a.C.)',
    quote: '"Thoth escreve o que foi, o que é e o que será." — Textos dos Sarcófagos',
    attributes: [
      { icon: '📖', label: 'Sabedoria' },
      { icon: '👁️', label: 'Conhecimento' },
      { icon: '🪶', label: 'Escrita' },
      { icon: '✦', label: 'Magia' }
    ],
    relationships: [
      'Aliado de Hórus',
      'Filho de Rá (em algumas tradições)',
      'Companheiro de Ma\'at (em algumas tradições)'
    ],
    tabs: {
      sobre: 'Thoth é o deus da sabedoria, da escrita, da magia e da justiça. Representado com cabeça de íbis, ele é associado ao conhecimento, à memória e à organização do mundo. É também o inventor da escrita e o guardião dos registros dos deuses e dos homens.',
      papel: 'Thoth atua como conselheiro supremo dos deuses e auxilia Hórus em sua busca por justiça e legitimidade. Seu conhecimento é essencial para o funcionamento do tribunal divino e para o equilíbrio entre as forças de Ma\'at (ordem) e Isfet (caos).',
      iconografia: 'Representado com corpo humano e cabeça da ave íbis, ostentando o bico recurvado, ou na forma de um babuíno sagrado. Porta o cálamo e o papiro de escriba, e frequentemente carrega o cetro sagrado ou o disco lunar.',
      curiosidades: 'Os egípcios acreditavam que Thoth havia criado os hieróglifos ("palavras dos deuses") e que ele pesava as almas junto a Anúbis na Sala das Duas Verdades.'
    }
  },
  {
    id: 'horus',
    name: 'HÓRUS',
    title: 'O HERDEIRO LEGÍTIMO E REI VIVO',
    icon: '🦅',
    tradition: 'Heliópolis / Delta (Chemmis)',
    source: 'Papiro Chester Beatty I, Textos das Pirâmides',
    period: 'Pré-Dinástico ao Período Romano',
    quote: '"O falcão ergue-se nos céus; o herdeiro de Osíris assume a Coroa Branca." — Papiro Chester Beatty I',
    attributes: [
      { icon: '👑', label: 'Realeza' },
      { icon: '🦅', label: 'Visão Celestial' },
      { icon: '⚔️', label: 'Coragem' },
      { icon: '⚖️', label: 'Justiça' }
    ],
    relationships: [
      'Filho póstumo de Osíris e Ísis',
      'Sobrinho e rival jurado de Seth',
      'Protegido de Hathor e Thoth'
    ],
    tabs: {
      sobre: 'Hórus é o deus-falcão supremo associado aos céus, à luz e à realeza egípcia. Todo faraó governante era considerado a encarnação viva de Hórus na Terra. Seus dois olhos representam o Sol e a Lua.',
      papel: 'Protagonista de "As Contendas". Reivindica o cargo e trono de seu pai Osíris após sua morte, enfrentando 80 anos de debates jurídicos e duelos físicos contra Seth até ser consagrado rei com a Coroa Branca.',
      iconografia: 'Falcão peregrino ou homem com cabeça de falcão, vestindo a Coroa Dupla (Pschent) ou a Coroa Branca (Hedjet), envolto em uma aura ciana reluzente e empunhando o Cetro Was.',
      curiosidades: 'O Olho de Hórus (Udjat), arrancado por Seth durante a contenda e restaurado por Hathor, tornou-se o mais poderoso amuleto de proteção e cura de todo o Egito Antigo.'
    }
  },
  {
    id: 'seth',
    name: 'SÉT (SETE)',
    title: 'O DEUS DA TEMPESTADE E DO DESERTO',
    icon: '🐺',
    tradition: 'Ombos / Alto Egito',
    source: 'Papiro Chester Beatty I, Textos das Pirâmides',
    period: 'Todas as dinastias (com auge na XIX Dinastia)',
    quote: '"Sou filho de Nut, o mais forte entre todos. Enfrento a serpente Apófis todos os dias na proa da grande barca!" — Seth',
    attributes: [
      { icon: '⚡', label: 'Tempestade' },
      { icon: '🏜️', label: 'Deserto' },
      { icon: '💪', label: 'Força Bruta' },
      { icon: '🔥', label: 'Fogo / Trovão' }
    ],
    relationships: [
      'Filho de Geb e Nut',
      'Irmão de Osíris, Ísis e Néftis',
      'Defensor da Barca Solar de Rá'
    ],
    tabs: {
      sobre: 'Seth personifica as forças tempestuosas, a terra vermelha do deserto (Deshret) e o poder militar irresistível. Longe de ser apenas um "vilão", cumpria a função cósmica indispensável de repelir a serpente Apófis todas as noites.',
      papel: 'Principal rival de Hórus na disputa pelo trono de Osíris. Argumenta pelo mérito de sua força guerreira e idade. Ao final da contenda, é acolhido por Rá nos céus para ser a voz do trovão.',
      iconografia: 'Criatura fantástica conhecida como "Animal de Seth" (Sha), com orelhas retangulares cortadas no topo, focinho longo e curvo, corpo musculoso envolto em aura carmesim e lança de ponta dupla.',
      curiosidades: 'Vários faraós famosos carregaram seu nome com orgulho, como Seti I e Sethnakht, evidenciando seu prestígio militar entre os antigos egípcios.'
    }
  },
  {
    id: 'isis',
    name: 'ÍSIS',
    title: 'A GRANDE DA MAGIA E MÃE DIVINA',
    icon: '🪶',
    tradition: 'Heliópolis / Filas / Abidos',
    source: 'Textos dos Sarcófagos, Livro dos Mortos',
    period: 'Antigo Império ao século VI d.C.',
    quote: '"Minha magia é mais forte que o veneno; minhas palavras restauram o que foi desfeito." — Hino a Ísis',
    attributes: [
      { icon: '✨', label: 'Alta Magia' },
      { icon: '🛡️', label: 'Proteção' },
      { icon: '🌿', label: 'Cura' },
      { icon: '🧠', label: 'Astúcia' }
    ],
    relationships: [
      'Esposa e irmã de Osíris',
      'Mãe protetora de Hórus',
      'Filha primogênita de Geb e Nut'
    ],
    tabs: {
      sobre: 'Ísis é a deusa da maternidade, da cura e dos mistérios mágicos. É a guardiã suprema de Hórus, tendo recolhido os pedaços de Osíris e ressuscitado o marido para conceber o sucessor real.',
      papel: 'Intervém repetidamente no Tribunal da Enéade com inteligência aguçada e disfarces mágicos (como na Ilha-no-Meio e na armadilha do gado), virando as armadilhas de Seth contra ele mesmo.',
      iconografia: 'Mulher graciosa vestida em vermelho e branco, usando sobre a cabeça o hieróglifo do trono real egípcio e asas protetoras emplumadas abertas.',
      curiosidades: 'O templo de Ísis na ilha de Filas foi o último grande templo pagão a resistir no mundo ocidental, permanecendo ativo até ser fechado pelo imperador Justiniano em 537 d.C.'
    }
  },
  {
    id: 'osiris',
    name: 'OSÍRIS',
    title: 'O SOBERANO DO MUNDO DOS MORTOS',
    icon: '👑',
    tradition: 'Abidos / Busíris / Heliópolis',
    source: 'Textos das Pirâmides, Livro dos Mortos',
    period: 'V Dinastia até o Período Romano',
    quote: '"Fui eu quem criou os grãos que vos alimentam; todos os seres vivos virão descansar em meu reino." — Carta de Osíris',
    attributes: [
      { icon: '🌾', label: 'Agricultura' },
      { icon: '🌱', label: 'Ressurreição' },
      { icon: '👑', label: 'Rei do Além' },
      { icon: '⚖️', label: 'Julgamento' }
    ],
    relationships: [
      'Pai de Hórus e esposo de Ísis',
      'Irmão assassinado por Seth',
      'Rei coroado do Ocidente (Amente)'
    ],
    tabs: {
      sobre: 'Primeiro rei mítico do Egito, associado à fertilidade do Nilo e ao crescimento do trigo e da cevada. Após seu martírio por Seth, tornou-se o juiz das almas e soberano de Duat.',
      papel: 'Sua sucessão desencadeia toda a narrativa. Do além, envia cartas firmes a Rá e à Enéade, lembrando aos deuses celestes que todos eles, no final dos tempos, cruzarão para seu reino.',
      iconografia: 'Corpo envolto em faixas de múmia branca com a pele verde simbolizando a renovação vegetal, usando a coroa Atef e segurando o cajado Heka e o mangual Nekhakha cruzados no peito.',
      curiosidades: 'Os egípcios construíam "leitos de Osíris" nos túmulos — bandejas moldadas com a forma do deus cheias de terra e sementes de cevada que germinavam no escuro, simbolizando a vida eterna.'
    }
  },
  {
    id: 'anubis',
    name: 'ANÚBIS',
    title: 'O GUARDIÃO DAS TÚMBAS E MUMIFICAÇÃO',
    icon: '🐺',
    tradition: 'Cinópolis / Mênfis',
    source: 'Livro dos Mortos, Textos das Pirâmides',
    period: 'Desde o Período Pré-Dinástico',
    quote: '"Não temas a escuridão do túmulo; teme apenas o peso que carregas em teu coração." — Anúbis',
    attributes: [
      { icon: '⚱️', label: 'Embalsamamento' },
      { icon: '⚖️', label: 'Pesagem' },
      { icon: '🖤', label: 'Guardião' },
      { icon: '🕯️', label: 'Psicopompo' }
    ],
    relationships: [
      'Filho de Néftis com Osíris (ou Rá)',
      'Aliado e auxiliar de Ísis na mumificação de Osíris',
      'Condutor do Tribunal da Sala das Duas Verdades'
    ],
    tabs: {
      sobre: 'Deus com cabeça de chacal associado à proteção dos cemitérios, ao embalsamamento e à condução dos mortos até a balança de Ma\'at.',
      papel: 'Preserva a integridade do corpo de Osíris e apoia o tribunal divino, garantindo que os ritos funerários sejam cumpridos segundo as leis sagradas.',
      iconografia: 'Homem com cabeça de chacal de pelo negro luzidio (cor que simbolizava a terra fértil do Nilo e a renovação), usando colar dourado e portando o cetro Was.',
      curiosidades: 'Os sacerdotes egípcios responsáveis pela mumificação usavam máscaras de madeira entalhada representando o rosto de Anúbis para agir em seu nome divino.'
    }
  },
  {
    id: 'hathor',
    name: 'HATHOR',
    title: 'SENHORA DO CÉU, AMOR E CURA',
    icon: '🐄',
    category: 'contendas',
    subtitle: 'Senhora do Céu, Amor e Cura',
    who: 'Deusa da fertilidade, da maternidade, da dança, da música e da doçura da vida. É também a "Senhora da Vida" adorada em todo o Egito.',
    family: 'Filha/Olho de Rá, mãe e consorte simbólica do governante.',
    contendas: 'No Chester Beatty I, salva Hórus após Seth ter arrancado seus olhos, curando sua visão no oásis aplicando leite de gazela milagroso. Também apazigua a ira de Rá quando este se ofende com Babai.',
    sources: 'Mito da Vaca Celestial, Papiro Chester Beatty I, Global Egyptian Museum.',
    tradition: 'Dendera / Tebas',
    source: 'Mito da Vaca Celestial, Papiro Chester Beatty I',
    period: 'Do Período Tinita à Época Romana',
    quote: '"A alegria também é uma forma de força; não te esqueças disso, jovem Hórus." — Hathor',
    attributes: [
      { icon: '❤️', label: 'Amor' },
      { icon: '🎵', label: 'Música / Sistro' },
      { icon: '🥛', label: 'Cura Cósmica' },
      { icon: '☀️', label: 'Olho de Rá' }
    ],
    relationships: [
      'Filha/Olho de Rá',
      'Mãe/Consorte simbólica do governante',
      'Salvadora da visão de Hórus'
    ],
    tabs: {
      sobre: 'Deusa da fertilidade, da maternidade, da dança, da música e da doçura da vida. É também a "Senhora da Vida" adorada em todo o Egito.',
      papel: 'No Chester Beatty I, salva Hórus após Seth ter arrancado seus olhos, curando sua visão no oásis aplicando leite de gazela milagroso. Também apazigua a ira de Rá quando este se ofende com Babai.',
      iconografia: 'Mulher bela com touca de chifres de vaca segurando o disco solar dourado, ou representada como a própria vaca celeste nutritiva.',
      curiosidades: 'Seu instrumento sagrado era o sistro (chocalho de bronze), cujo som afastava espíritos malévolos e restabelecia a paz entre os deuses.'
    }
  },
  {
    id: 'sekhmet',
    name: 'SEKHMET',
    title: 'A PODEROSA E FÚRIA SOLAR',
    icon: '🦁',
    category: 'contendas',
    subtitle: 'A Poderosa e Fúria Solar',
    who: 'A deusa-leoa de terrível força bélica, defensora feroz de Rá e destruidora implacável dos inimigos da ordem cósmica.',
    family: 'Esposa de Ptah em Mênfis, mãe de Nefertum, manifestação feroz do Olho de Rá.',
    contendas: 'Simboliza a força destruidora irresistível enviada pelo deus solar no Mito da Vaca Celestial, que precisou ser embriagada com cerveja vermelha para poupar a humanidade.',
    sources: 'Mito da Destruição da Humanidade, Global Egyptian Museum.',
    tradition: 'Mênfis / Heliópolis',
    source: 'Mito da Destruição da Humanidade',
    period: 'Antigo Império até o Período Tardio',
    quote: '"Meu rugido é o vento ardente do meio-dia; ninguém escapa ao calor de meu olhar." — Sekhmet',
    attributes: [
      { icon: '🦁', label: 'Fúria Guerreira' },
      { icon: '🔥', label: 'Fogo Solar' },
      { icon: '⚔️', label: 'Guerra' },
      { icon: '🧪', label: 'Medicina' }
    ],
    relationships: [
      'Esposa de Ptah em Mênfis',
      'Mãe de Nefertum',
      'Manifestação feroz do Olho de Rá'
    ],
    tabs: {
      sobre: 'A deusa-leoa de terrível força bélica, defensora feroz de Rá e destruidora implacável dos inimigos da ordem cósmica.',
      papel: 'Simboliza a força destruidora irresistível enviada pelo deus solar no Mito da Vaca Celestial, que precisou ser embriagada com cerveja vermelha para poupar a humanidade.',
      iconografia: 'Mulher com imponente cabeça de leoa, sobre a qual repousa o disco solar e a serpente Uraeus, vestindo túnica carmesim.',
      curiosidades: 'Os médicos e cirurgiões do Egito Antigo eram frequentemente sacerdotes de Sekhmet, pois acreditava-se que aquela que controlava as pragas e pestes era a única capaz de curá-las.'
    }
  },
  {
    id: 'chester-beatty',
    name: 'Papiro Chester Beatty I',
    title: 'A FONTE PRIMÁRIA DAS CONTENDAS',
    icon: '📜',
    category: 'fontes',
    subtitle: 'XX Dinastia, Período Raméssida',
    who: 'O manuscrito em escrita hierática mais extenso e completo sobrevivente com a narrativa contínua das Contendas de Hórus e Seth. Preservado na Biblioteca Chester Beatty em Dublin.',
    family: 'Documento primário.',
    contendas: 'Fonte primordial de diálogos, enredo, vereditos e provas do jogo ENNEAD.',
    sources: 'Chester Beatty Library / Edições acadêmicas de Gardiner & Broze.',
    tradition: 'Tebas / Deir el-Medina',
    source: 'Chester Beatty Library (Dublin)',
    period: 'XX Dinastia (c. 1150 a.C.)',
    quote: '"Eis o relato do julgamento de Hórus e Seth perante o Mestre do Universo."',
    attributes: [
      { icon: '📜', label: 'Papiro Hierático' },
      { icon: '⚖️', label: '80 Anos de Disputa' },
      { icon: '🏛️', label: 'Tribunal da Enéade' },
      { icon: '👑', label: 'Sucessão Real' }
    ],
    relationships: [
      'Registrado por escribas reais raméssidas',
      'Principal fonte histórica de ENNEAD'
    ],
    tabs: {
      sobre: 'O manuscrito em escrita hierática mais extenso e completo sobrevivente com a narrativa contínua das Contendas de Hórus e Seth. Preservado na Biblioteca Chester Beatty em Dublin.',
      papel: 'Fonte primordial de diálogos, enredo, vereditos e provas do jogo ENNEAD.',
      iconografia: 'Rolos de papiro amarelado com escrita cursiva hierática em tinta preta e títulos em rubro.',
      curiosidades: 'Descoberto na aldeia de operários e escribas de Deir el-Medina, em Tebas ocidental.'
    }
  },

  // EXPANSÃO: PRIMEIRA FASE — O TRONO INTERROMPIDO
  {
    id: 'horus_young',
    name: 'Hórus Jovem (Harpokrates)',
    title: 'O HERDEIRO NOS PÂNTANOS DO DELTA',
    icon: '🪶',
    category: 'contendas',
    subtitle: 'O Herdeiro nos Pântanos do Delta',
    who: 'A personificação de Hórus em sua infância e juventude, protegido por Ísis contra os perigos e conspirações de Seth entre os juncos de Chemmis. Representado na tradição clássica com o dedo aos lábios ou como jovem príncipe guerreiro.',
    family: 'Filho de Ísis e Osíris.',
    contendas: 'Fase inicial de sobrevivência e aprendizado da sabedoria sagrada e artes da coragem antes da apresentação de sua reivindicação ao tribunal de Heliópolis.',
    sources: 'Textos das Pirâmides, Papiro Chester Beatty I, UCL Digital Egypt.',
    tradition: 'Delta (Chemmis / Akh-bity)',
    source: 'Textos das Pirâmides, Papiro Chester Beatty I',
    period: 'Antigo Império à Época Greco-Romana',
    quote: '"Minha mãe Ísis teceu o manto de minha proteção entre as águas secretas." — Hórus',
    attributes: [
      { icon: '🌿', label: 'Inocência & Coragem' },
      { icon: '🛡️', label: 'Escudo de Ísis' },
      { icon: '🦯', label: 'Bastão de Lótus' },
      { icon: '☀️', label: 'Linhagem Solar' }
    ],
    relationships: [
      'Filho de Ísis e Osíris',
      'Alvo das perseguições de Seth'
    ],
    tabs: {
      sobre: 'A personificação de Hórus em sua infância e juventude, protegido por Ísis contra os perigos e conspirações de Seth entre os juncos de Chemmis. Representado na tradição clássica com o dedo aos lábios ou como jovem príncipe guerreiro.',
      papel: 'Fase inicial de sobrevivência e aprendizado da sabedoria sagrada e artes da coragem antes da apresentação de sua reivindicação ao tribunal de Heliópolis.',
      iconografia: 'Jovem príncipe com a trança lateral da infância real, portando o bastão e envolto pela aura dourada da magia materna.',
      curiosidades: 'Na época greco-romana, Harpokrates era venerado com o dedo indicador sobre os lábios, interpretado erroneamente pelos gregos como um símbolo de silêncio místico.'
    }
  },
  {
    id: 'chemmis_sanctuary',
    name: 'Quemis (Akh-bity)',
    title: 'O REFÚGIO SAGRADO DO DELTA',
    icon: '🌿',
    category: 'locais',
    subtitle: 'O Refúgio Sagrado do Delta',
    who: 'Ilha flutuante mítica e região pantanosa de papiros no Baixo Egito, onde a deusa Ísis escondeu o infante Hórus após o assassinato de Osíris, criando-o a salvo dos espiões de Seth.',
    family: 'Santuário de Ísis e Hórus.',
    contendas: 'Ponto de partida da primeira fase jogável de ENNEAD: o refúgio das águas e berço da linhagem divina restaurada.',
    sources: 'Heródoto (Histórias II), Papiro de Turim, UCL Digital Egypt.',
    tradition: 'Baixo Egito (Pântanos do Nilo)',
    source: 'Papiro de Turim, Heródoto, UCL Digital Egypt',
    period: 'Mítico / Tradição Pré-Dinástica',
    quote: '"Entre os canaviais que o vento não curva, o falcão aguarda a hora de seu voo."',
    attributes: [
      { icon: '🌊', label: 'Águas Sagradas' },
      { icon: '🌿', label: 'Juncos de Papiro' },
      { icon: '🏺', label: 'Altar de Ísis' },
      { icon: '🛡️', label: 'Santuário Oculto' }
    ],
    relationships: [
      'Berço secreto de Hórus',
      'Santuário mágico de Ísis'
    ],
    tabs: {
      sobre: 'Ilha flutuante mítica e região pantanosa de papiros no Baixo Egito, onde a deusa Ísis escondeu o infante Hórus após o assassinato de Osíris, criando-o a salvo dos espiões de Seth.',
      papel: 'Ponto de partida da primeira fase jogável de ENNEAD: o refúgio das águas e berço da linhagem divina restaurada.',
      iconografia: 'Labirinto aquático verdejante cercado por altas hastes de papiro e flores de lótus, iluminado pela névoa da aurora.',
      curiosidades: 'Segundo a lenda contada a Heródoto, Quemis era uma ilha que flutuava nas águas do lago de Buto para fugir de qualquer invasor.'
    }
  },
  {
    id: 'crocodile_sobek',
    name: 'Feras do Nilo (Crocodilo Sagrado)',
    title: 'OS PERIGOS NATURAIS DO DELTA',
    icon: '🐊',
    category: 'contendas',
    subtitle: 'Os Perigos Naturais do Delta',
    who: 'Os crocodilos do rio Nilo, predadores ancestrais temidos e respeitados na ecologia egípcia antiga, associados tanto ao deus Sobek quanto aos perigos mortais enfrentados pelos viajantes nos pântanos.',
    family: 'Fauna do Nilo / Manifestação de forças primitivas.',
    contendas: 'Primeiro confronto de sobrevivência de Hórus jovem, superado através da esquiva, do bastão e do escudo protetor de luz divina concedido por Ísis.',
    sources: 'Zoologia Histórica do Antigo Egito / British Museum.',
    tradition: 'Fauna do Nilo / Tradição de Sobek',
    source: 'Zoologia Histórica do Antigo Egito, British Museum',
    period: 'Todas as Dinastias',
    quote: '"Nas águas calmas repousa o terror verdejante do Nilo."',
    attributes: [
      { icon: '🐊', label: 'Força Primitiva' },
      { icon: '🌊', label: 'Predador Aquático' },
      { icon: '⚡', label: 'Fúria Repentina' },
      { icon: '🛡️', label: 'Armadura de Escamas' }
    ],
    relationships: [
      'Habitantes selvagens do Delta',
      'Associados misticamente ao deus Sobek'
    ],
    tabs: {
      sobre: 'Os crocodilos do rio Nilo, predadores ancestrais temidos e respeitados na ecologia egípcia antiga, associados tanto ao deus Sobek quanto aos perigos mortais enfrentados pelos viajantes nos pântanos.',
      papel: 'Primeiro confronto de sobrevivência de Hórus jovem, superado através da esquiva, do bastão e do escudo protetor de luz divina concedido por Ísis.',
      iconografia: 'Grande réptil anfíbio com dorso blindado de escamas escuras, garras afiadas e mandíbulas devastadoras.',
      curiosidades: 'Em locais como Kom Ombo e Fayum, crocodilos eram reverenciados em templos, mumificados e adornados com joias de ouro.'
    }
  },
  {
    id: 'scroll_chemmis',
    name: 'O Pergaminho de Quemis',
    title: 'REGISTRO ANTIGO DO PRIMEIRO REFÚGIO',
    icon: '🏺',
    category: 'fontes',
    subtitle: 'Registro Antigo do Primeiro Refúgio',
    who: 'Rolo de papiro sagrado resgatado no antigo altar de Ísis, contendo o registro do voto de proteção materna e o direito inalienável do filho de Osíris de herdar a coroa das Duas Terras.',
    family: 'Relíquia da Linhagem de Osíris.',
    contendas: 'Primeiro documento colecionável resgatado na fase "O Trono Interrompido".',
    sources: 'Documento-codex-ENNEAD (Seção 6).',
    tradition: 'Memória Sagrada de Ísis',
    source: 'Documento-codex-ENNEAD (Seção 6)',
    period: 'XX Dinastia / Papiro Mitológico',
    quote: '"Que aquele que ler estas palavras saiba que a verdade nunca se afoga nas águas da mentira."',
    attributes: [
      { icon: '📜', label: 'Papiro Antigo' },
      { icon: '🪶', label: 'Palavras de Ísis' },
      { icon: '⚖️', label: 'Direito ao Trono' },
      { icon: '✧', label: 'Relíquia' }
    ],
    relationships: [
      'Escrito por Ísis durante o exílio de Hórus',
      'Testemunho da sucessão legítima'
    ],
    tabs: {
      sobre: 'Rolo de papiro sagrado resgatado no antigo altar de Ísis, contendo o registro do voto de proteção materna e o direito inalienável do filho de Osíris de herdar a coroa das Duas Terras.',
      papel: 'Primeiro documento colecionável resgatado na fase "O Trono Interrompido".',
      iconografia: 'Rolo atado com cordel de linho e selo de cera com o emblema do nó de Ísis (Tyet).',
      curiosidades: 'Os pergaminhos colecionáveis no jogo liberam notas pedagógicas sobre ritos e tradições do Reino Novo.'
    }
  }
  }
];