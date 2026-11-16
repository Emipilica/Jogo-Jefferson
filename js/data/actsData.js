/**
 * Roteiro Estruturado em Atos e Cenas
 * Baseado fielmente no documento 'História do ENNEAD — Roteiro Base da Contenda.pdf'
 */
export const ACTS_DATA = [
  {
    id: 1,
    title: 'ATO I — O DIREITO AO TRONO',
    scenes: [
      {
        id: 1,
        title: 'Cena 1: A reivindicação de Hórus',
        playableChar: 'HÓRUS',
        objective: 'Aproxime-se do Tribunal da Enéade e declare sua reivindicação perante Rá.',
        dialogues: [
          {
            speaker: 'Thoth',
            tag: 'A',
            text: 'Eis o Olho sagrado, trazido diante daquele que preside sobre tudo no universo.'
          },
          {
            speaker: 'Rá',
            tag: 'A',
            text: 'Fala, então, jovem Hórus. Que reivindicação trazes a este tribunal de deuses?'
          },
          {
            speaker: 'Hórus',
            tag: 'A',
            text: 'Meu pai Osíris está morto e reina agora sobre o Ocidente. O cargo e o trono que eram dele me pertencem por direito!'
          },
          {
            speaker: 'Rá',
            tag: 'A',
            text: 'Que a Enéade ouça essa reivindicação e delibere em justiça.'
          }
        ],
        educationalNote: 'O Olho Sagrado (Udjat), apresentado por Thoth ao deus solar, integra rituais da ordem cósmica (Maat). Reúne diversas tradições: o olho curado de Hórus, a deusa Hathor e o próprio ciclo do Sol e da Lua.'
      },
      {
        id: 2,
        title: 'Cena 2: Coroação e contestação',
        playableChar: 'SEM CONTROLE (NARRATIVA)',
        objective: 'Testemunhe a deliberação dos deuses da Enéade.',
        dialogues: [
          {
            speaker: 'Shu',
            tag: 'D',
            text: 'Toda justiça é poderosa... dê o cargo real a Hórus!'
          },
          {
            speaker: 'Thoth',
            tag: 'D',
            text: 'Certo, um milhão de vezes certo!'
          },
          {
            speaker: 'Ísis',
            tag: 'D',
            text: 'Vento Norte, vá para o Oeste e leve as boas notícias a Onnophris (Osíris)!'
          },
          {
            speaker: 'Atum',
            tag: 'D',
            text: 'Como assim tomaram essa decisão sem mim?'
          },
          {
            speaker: 'Seth',
            tag: 'D',
            text: 'Que ele seja lançado fora comigo, para que eu faça vocês verem minha mão prevalecendo sobre a dele diante de todos!'
          },
          {
            speaker: 'Thoth',
            tag: 'D',
            text: 'Não há justiça em dar o cargo de Osíris a Seth enquanto seu filho legítimo ainda vive.'
          },
          {
            speaker: 'Atum',
            tag: 'D',
            text: 'Convoquem Banebdjedet de Mendes. Que ele venha e julgue os dois!'
          }
        ],
        educationalNote: 'A Enéade não era um grupo imutável em todo o Egito, variando entre tradições. O Oeste (Amente) era associado ao reino dos mortos onde Osíris reina como Onnophris.'
      },
      {
        id: 3,
        title: 'Cena 3: A carta a Neith',
        playableChar: 'HÓRUS',
        objective: 'Acompanhe a decisão de Neith perante a convocação do tribunal.',
        dialogues: [
          {
            speaker: 'Banebdjedet',
            tag: 'D',
            text: 'Prefiro não arriscar um veredito precipitado. Enviem uma carta a Neith — farei o que ela decidir.'
          },
          {
            speaker: 'Thoth',
            tag: 'D',
            text: 'Há oitenta anos estes dois estão diante do tribunal, e ninguém decide entre eles. O que devemos fazer?'
          },
          {
            speaker: 'Neith (Resposta)',
            tag: 'D',
            text: 'Deem o cargo de Osíris a Hórus, seu filho — não a outro! Se fizerem diferente, o próprio céu cairá sobre a terra. Para que Seth não saia com mãos vazias, dobrem suas posses e dai-lhe Anat e Astarte.'
          }
        ],
        educationalNote: 'Neith, venerada em Sais no Delta, era uma divindade primordial antiquíssima respeitada até pelo próprio deus Rá, o que tornava sua opinião quase inquestionável.'
      }
    ]
  },
  {
    id: 2,
    title: 'ATO II — VOZES DIVIDIDAS',
    scenes: [
      { id: 1, title: 'Cena 1: Rá rejeita Hórus', playableChar: 'HÓRUS' },
      { id: 2, title: 'Cena 2: Cada um por si', playableChar: 'SETH / HÓRUS' },
      { id: 3, title: 'Cena 3: O juramento de Ísis e a fuga para a ilha', playableChar: 'NARRATIVA' }
    ]
  },
  {
    id: 3,
    title: 'ATO III — A ILHA E AS ÁGUAS',
    scenes: [
      { id: 1, title: 'Cena 1: O disfarce de Ísis', playableChar: 'ÍSIS' },
      { id: 2, title: 'Cena 2: A armadilha do gado', playableChar: 'ÍSIS' },
      { id: 3, title: 'Cena 3: A coroação contestada', playableChar: 'HÓRUS / SETH' },
      { id: 4, title: 'Cena 4: O duelo dos hipopótamos', playableChar: 'HÓRUS / ÍSIS' }
    ]
  },
  {
    id: 4,
    title: 'ATO IV — FERIDAS',
    scenes: [
      { id: 1, title: 'Cena 1: A fúria de Hórus', playableChar: 'NARRATIVA' },
      { id: 2, title: 'Cena 2: Cegueira e cura', playableChar: 'HÓRUS' },
      { id: 3, title: 'Cena 3: A armadilha do jardim', playableChar: 'ÍSIS' },
      { id: 4, title: 'Cena 4: O teste de Thoth', playableChar: 'NARRATIVA' }
    ]
  },
  {
    id: 5,
    title: 'ATO V — O RECURSO ÀS MAIORES AUTORIDADES',
    scenes: [
      { id: 1, title: 'Cena 1: Veredito e os barcos de pedra', playableChar: 'HÓRUS / SETH' },
      { id: 2, title: 'Cena 2: O apelo final a Neith', playableChar: 'HÓRUS' },
      { id: 3, title: 'Cena 3: A carta a Osíris', playableChar: 'NARRATIVA' },
      { id: 4, title: 'Cena 4: O confronto entre Rá e Osíris', playableChar: 'NARRATIVA' }
    ]
  },
  {
    id: 6,
    title: 'ATO VI — A COROAÇÃO DE HÓRUS',
    scenes: [
      { id: 1, title: 'Cena 1: Julgamento final e desfecho', playableChar: 'HÓRUS' }
    ]
  }
];