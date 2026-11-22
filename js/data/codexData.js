/**
 * Base de Dados do Codex Mitológico e Histórico
 * Extraído diretamente do Documento-codex-ENNEAD.pdf
 */
export const CODEX_DATA = [
  // NÚCLEO DA ENÉADE HELIOPOLITANA
  {
    id: 'atum',
    name: 'Atum',
    icon: '🌅',
    category: 'eneade',
    subtitle: 'O Criador Primordial',
    who: 'Deus criador primordial da tradição heliopolitana. Seu nome deriva do termo egípcio associado à "completude" ou totalidade. É descrito como um ser existente em potência dentro do nada primordial, antes da própria criação.',
    family: 'Pai de Shu e Tefnut, os primeiros "filhos" surgidos de si mesmo; ancestral de toda a Enéade.',
    contendas: 'Autoridade primordial no Papiro Chester Beatty I que participa das decisões e finalmente determina que Hórus receba a Coroa Branca.',
    sources: 'UCL — Deities and Creation; Global Egyptian Museum.'
  },
  {
    id: 're',
    name: 'Rá / Pré-Harakhti',
    icon: '☀️',
    category: 'eneade',
    subtitle: 'Senhor do Universo e Chefe do Tribunal',
    who: 'Deus solar supremo, centro de culto em Heliópolis. Atua como "Senhor de Maat" e preside o Tribunal Divino.',
    family: 'Associado a Atum (Rá-Atum); avô mítico da linhagem de Osíris, Ísis, Seth e Néftis.',
    contendas: 'Autoridade máxima nos julgamentos. Inicialmente favorece Seth por considerá-lo forte e defensor da barca contra Apófis, desdenhando a juventude de Hórus, até o desfecho final.',
    sources: 'Global Egyptian Museum — verbete "Ré"; UCL.'
  },
  {
    id: 'shu',
    name: 'Shu',
    icon: '🌬️',
    category: 'eneade',
    subtitle: 'Deus do Ar e do Vento',
    who: 'Sustenta o espaço da criação, mantendo a terra (Geb) e o céu (Nut) separados.',
    family: 'Filho de Atum, par de Tefnut; pai de Geb e Nut.',
    contendas: 'Membro da Enéade; logo no início apoia abertamente Hórus, defendendo a entrega do cargo real ao filho legítimo de Osíris.',
    sources: 'Global Egyptian Museum — verbete "Shu".'
  },
  {
    id: 'osiris',
    name: 'Osíris (Onnophris)',
    icon: '👑',
    category: 'eneade',
    subtitle: 'Soberano do Mundo dos Mortos',
    who: 'Antigo rei mítico do Egito ligado à vegetação e à fertilidade. Após ser assassinado e desmembrado por Seth, é restaurado por Ísis e passa a reinar no Ocidente (reino dos mortos).',
    family: 'Filho de Geb e Nut; esposo de Ísis; pai de Hórus; irmão de Seth e Néftis.',
    contendas: 'Sua sucessão é o eixo de toda a disputa. Mesmo do além, intervém via carta confrontando Rá com grande autoridade cósmica.',
    sources: 'The Contendings of Horus and Seth; UCL Creation.'
  },
  {
    id: 'isis',
    name: 'Ísis',
    icon: '🪶',
    category: 'eneade',
    subtitle: 'Grande da Magia e Protetora Materna',
    who: 'Deusa da magia, restauração e maternidade. Reuniu o corpo de Osíris, concebeu Hórus e o criou em segredo nos pântanos do Delta.',
    family: 'Filha de Geb e Nut; esposa de Osíris; mãe de Hórus.',
    contendas: 'Interfere ativamente no tribunal através de astúcia, disfarces e armadilhas (como a da Ilha-no-Meio e das alfaces) para garantir a vitória do filho.',
    sources: 'The Metropolitan Museum of Art; Global Egyptian Museum.'
  },
  {
    id: 'seth',
    name: 'Seth',
    icon: '⚡',
    category: 'eneade',
    subtitle: 'Senhor das Tempestades e da Força Bruta',
    who: 'Divindade associada ao deserto, às tempestades e à força bélica indispensável na proa da barca solar contra Apófis. Não deve ser lido simplesmente como o "mal" cristão.',
    family: 'Filho de Geb e Nut; irmão de Osíris, Ísis e Néftis.',
    contendas: 'Rival de Hórus. Reivindica o trono por sua idade, capacidade guerreira e utilidade. Ao final, é integrado junto a Rá para troar no céu.',
    sources: 'Chester Beatty I; UCL.'
  },

  // PROTAGONISTA
  {
    id: 'horus',
    name: 'Hórus (Harsiese)',
    icon: '🦅',
    category: 'contendas',
    subtitle: 'Herdeiro Legítimo e Protagonista',
    who: 'Deus-falcão representativo do rei vivo. Reivindica o trono e o cargo de seu pai Osíris com base no direito de primogenitura e sucessão de sangue.',
    family: 'Filho póstumo de Osíris e Ísis.',
    contendas: 'Passa por 80 anos de contendas judiciais e desafios físicos contra Seth, perdendo e recuperando a visão, até ser coroado com a Coroa Branca.',
    sources: 'Papiro Chester Beatty I; British Museum.'
  },

  // DIVINDADES DAS CONTENDAS
  {
    id: 'thoth',
    name: 'Thoth',
    icon: '📝',
    category: 'contendas',
    subtitle: 'Senhor da Sabedoria e Escriba Divino',
    who: 'Deus da escrita, da contagem do tempo e das leis divinas. Atua como escriba oficial do Tribunal da Enéade.',
    family: 'Origem mítica diversa; em tradições antigas liga-se ao nascimento pelo falo/testa entre Hórus e Seth.',
    contendas: 'Redige as correspondências oficiais a Neith e Osíris e preside o teste mágico da semente dourada.',
    sources: 'Global Egyptian Museum — verbete "Thoth".'
  },
  {
    id: 'neith',
    name: 'Neith',
    icon: '🏹',
    category: 'contendas',
    subtitle: 'Deusa Antiga de Sais',
    who: 'Antiga deusa da caça e da tecelagem, reverenciada em Sais e vista como mãe de Rá em algumas tradições.',
    family: 'Mãe mítica de Sobek; companheira de Seth em antigas fontes.',
    contendas: 'Consultada pela Enéade, dá o veredito decisivo a favor de Hórus, recomendando compensação material a Seth com Anat e Astarte.',
    sources: 'Global Egyptian Museum — verbete "Neith".'
  },
  {
    id: 'banebdjedet',
    name: 'Banebdjedet',
    icon: '🐏',
    category: 'contendas',
    subtitle: 'O Carneiro Sagrado de Mendes',
    who: 'Divindade de Djedet (Mendes) no Delta, personificando o poder divino de quatro gerações: Rá, Shu, Geb e Osíris.',
    family: 'Conexão quádrupla primordial.',
    contendas: 'Convocado para julgar o caso, recusa-se a decidir sozinho e aconselha consultar a antiga deusa Neith.',
    sources: 'UCL — Deities and Creation.'
  },

  // LOCAIS SAGRADOS
  {
    id: 'heliopolis',
    name: 'Heliópolis (Iunu)',
    icon: '🏛️',
    category: 'locais',
    subtitle: 'Cidade do Sol e Sede da Enéade',
    who: 'Principal centro de culto solar do Egito Antigo, onde Atum emergiu das águas primordiais do Nun. Cenário onde o Tribunal Divino se reúne para deliberar sobre o trono.',
    family: 'Sítio sagrado de Rá-Atum.',
    contendas: 'Palco principal de abertura e encerramento das sessões de julgamento de Hórus e Seth.',
    sources: 'UCL Digital Egypt.'
  },
  {
    id: 'ilha-no-meio',
    name: 'Ilha-no-Meio',
    icon: '🏝️',
    category: 'locais',
    subtitle: 'Refúgio Isolado do Tribunal',
    who: 'Ilha reservada pelos deuses após as ameaças violentas de Seth e as interpelações de Ísis, com ordem expressa de proibir a travessia de qualquer mulher.',
    family: 'Cenário exclusivo do Chester Beatty I.',
    contendas: 'Local onde Ísis ludibria o barqueiro Anti e aplica a astuta armadilha do pastor e do gado contra Seth.',
    sources: 'Papiro Chester Beatty I.'
  },

  // FONTES ACADÊMICAS
  {
    id: 'chester-beatty',
    name: 'Papiro Chester Beatty I',
    icon: '📜',
    category: 'fontes',
    subtitle: 'XX Dinastia, Período Raméssida',
    who: 'O manuscrito em escrita hierática mais extenso e completo sobrevivente com a narrativa contínua das Contendas de Hórus e Seth. Preservado na Biblioteca Chester Beatty em Dublin.',
    family: 'Documento primário.',
    contendas: 'Fonte primordial de diálogos, enredo, vereditos e provas do jogo ENNEAD.',
    sources: 'Chester Beatty Library / Edições acadêmicas de Gardiner & Broze.'
  },

  // EXPANSÃO: PRIMEIRA FASE — O TRONO INTERROMPIDO
  {
    id: 'horus_young',
    name: 'Hórus Jovem (Harpokrates)',
    icon: '🪶',
    category: 'contendas',
    subtitle: 'O Herdeiro nos Pântanos do Delta',
    who: 'A personificação de Hórus em sua infância e juventude, protegido por Ísis contra os perigos e conspirações de Seth entre os juncos de Chemmis. Representado na tradição clássica com o dedo aos lábios ou como jovem príncipe guerreiro.',
    family: 'Filho de Ísis e Osíris.',
    contendas: 'Fase inicial de sobrevivência e aprendizado da sabedoria sagrada e artes da coragem antes da apresentação de sua reivindicação ao tribunal de Heliópolis.',
    sources: 'Textos das Pirâmides, Papiro Chester Beatty I, UCL Digital Egypt.'
  },
  {
    id: 'chemmis_sanctuary',
    name: 'Quemis (Akh-bity)',
    icon: '🌿',
    category: 'locais',
    subtitle: 'O Refúgio Sagrado do Delta',
    who: 'Ilha flutuante mítica e região pantanosa de papiros no Baixo Egito, onde a deusa Ísis escondeu o infante Hórus após o assassinato de Osíris, criando-o a salvo dos espiões de Seth.',
    family: 'Santuário de Ísis e Hórus.',
    contendas: 'Ponto de partida da primeira fase jogável de ENNEAD: o refúgio das águas e berço da linhagem divina restaurada.',
    sources: 'Heródoto (Histórias II), Papiro de Turim, UCL Digital Egypt.'
  },
  {
    id: 'crocodile_sobek',
    name: 'Feras do Nilo (Crocodilo Sagrado)',
    icon: '🐊',
    category: 'contendas',
    subtitle: 'Os Perigos Naturais do Delta',
    who: 'Os crocodilos do rio Nilo, predadores ancestrais temidos e respeitados na ecologia egípcia antiga, associados tanto ao deus Sobek quanto aos perigos mortais enfrentados pelos viajantes nos pântanos.',
    family: 'Fauna do Nilo / Manifestação de forças primitivas.',
    contendas: 'Primeiro confronto de sobrevivência de Hórus jovem, superado através da esquiva, do bastão e do escudo protetor de luz divina concedido por Ísis.',
    sources: 'Zoologia Histórica do Antigo Egito / British Museum.'
  },
  {
    id: 'scroll_chemmis',
    name: 'O Pergaminho de Quemis',
    icon: '🏺',
    category: 'fontes',
    subtitle: 'Registro Antigo do Primeiro Refúgio',
    who: 'Rolo de papiro sagrado resgatado no antigo altar de Ísis, contendo o registro do voto de proteção materna e o direito inalienável do filho de Osíris de herdar a coroa das Duas Terras.',
    family: 'Relíquia da Linhagem de Osíris.',
    contendas: 'Primeiro documento colecionável resgatado na fase "O Trono Interrompido".',
    sources: 'Documento-codex-ENNEAD (Seção 6).'
  }
];