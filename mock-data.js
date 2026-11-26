
/**
 * Configuração Oficial de Municípios do Estado de Pernambuco
 * Conectado aos Portais da Transparência Oficiais e Coordenadas Geográficas
 */
const MUNICIPIOS_CONFIG = {
  "cabo": {
    id: "cabo",
    name: "Cabo de Santo Agostinho",
    fullName: "Município do Cabo de Santo Agostinho - PE",
    subtitle: "Cabo de Santo Agostinho • SEOBP",
    secretary: "Secretaria Executiva de Obras Públicas (SEOBP)",
    center: [-8.2833, -35.0333],
    zoom: 12,
    neighborhoodsDesc: "Investimentos mapeados em Cidade Garapu, Gaibu, Ponte dos Carvalhos, Cohab, Suape e Destilaria.",
    websiteUrl: "https://cabo.pe.gov.br",
    transparencyUrl: "https://transparencia.cabo.pe.gov.br/app/pe/cabo-de-santo-agostinho",
    transparencyLabel: "Fonte: Portal da Transparência (Cabo de Santo Agostinho)",
    gmapsQuery: "Cabo de Santo Agostinho PE",
    quickLocs: [
      { name: "Cidade Garapu", query: "Cidade Garapu Cabo de Santo Agostinho PE" },
      { name: "Praia de Gaibu", query: "Gaibu Cabo de Santo Agostinho PE" },
      { name: "Ponte dos Carvalhos", query: "Ponte dos Carvalhos Cabo de Santo Agostinho PE" },
      { name: "Cohab", query: "Cohab Cabo de Santo Agostinho PE" },
      { name: "Porto de Suape", query: "Porto de Suape PE" }
    ]
  },
  "recife": {
    id: "recife",
    name: "Recife",
    fullName: "Prefeitura da Cidade do Recife - PE (Capital)",
    subtitle: "Recife • EMLURB / SEINFRA",
    secretary: "Autarquia de Manutenção e Limpeza Urbana (EMLURB) / SEINFRA",
    center: [-8.0578, -34.8829],
    zoom: 12,
    neighborhoodsDesc: "Obras estratégicas em Pina, Boa Viagem, Monteiro, Areias, Iputinga, Córrego da Areia e Derby.",
    websiteUrl: "https://recife.pe.gov.br",
    transparencyUrl: "https://transparencia.recife.pe.gov.br",
    transparencyLabel: "Fonte: Portal da Transparência (Prefeitura do Recife)",
    gmapsQuery: "Recife PE",
    quickLocs: [
      { name: "Pina / Aeroclube", query: "Pina Recife PE" },
      { name: "Boa Viagem", query: "Boa Viagem Recife PE" },
      { name: "Monteiro / Iputinga", query: "Iputinga Recife PE" },
      { name: "Areias / Tejipió", query: "Areias Recife PE" },
      { name: "Agamenon Magalhães", query: "Avenida Agamenon Magalhaes Recife PE" }
    ]
  },
  "jaboatao": {
    id: "jaboatao",
    name: "Jaboatão dos Guararapes",
    fullName: "Município do Jaboatão dos Guararapes - PE",
    subtitle: "Jaboatão dos Guararapes • SEINFRA",
    secretary: "Secretaria Municipal de Infraestrutura e Obras",
    center: [-8.1764, -35.0153],
    zoom: 12,
    neighborhoodsDesc: "Acompanhamento em Piedade, Candeias, Prazeres, Muribeca, Monte Verde e Curado.",
    websiteUrl: "https://jaboatao.pe.gov.br",
    transparencyUrl: "https://portaldatransparencia.jaboatao.pe.gov.br/recursos-humanos/folhaservidor",
    transparencyLabel: "Fonte: Portal da Transparência (Jaboatão dos Guararapes)",
    gmapsQuery: "Jaboatao dos Guararapes PE",
    quickLocs: [
      { name: "Orla de Piedade", query: "Piedade Jaboatao dos Guararapes PE" },
      { name: "Prazeres", query: "Prazeres Jaboatao dos Guararapes PE" },
      { name: "Candeias", query: "Candeias Jaboatao dos Guararapes PE" },
      { name: "Muribeca", query: "Muribeca Jaboatao dos Guararapes PE" }
    ]
  },
  "olinda": {
    id: "olinda",
    name: "Olinda",
    fullName: "Município de Olinda - PE (Patrimônio Histórico)",
    subtitle: "Olinda • SEINFRA",
    secretary: "Secretaria de Infraestrutura e Patrimônio",
    center: [-8.0089, -34.8553],
    zoom: 13,
    neighborhoodsDesc: "Intervenções no Sítio Histórico, Bultrins, Rio Doce, Peixinhos e Casa Caiada.",
    websiteUrl: "https://olinda.pe.gov.br",
    transparencyUrl: "https://portaldatransparencia.gov.br/localidades/2609600-olinda",
    transparencyLabel: "Fonte: Portal da Transparência (Prefeitura de Olinda)",
    gmapsQuery: "Olinda PE",
    quickLocs: [
      { name: "Sítio Histórico / Alto da Sé", query: "Alto da Se Olinda PE" },
      { name: "Canal do Fragoso", query: "Canal do Fragoso Olinda PE" },
      { name: "Rio Doce", query: "Rio Doce Olinda PE" },
      { name: "Peixinhos / Av. Kennedy", query: "Avenida Presidente Kennedy Olinda PE" }
    ]
  },
  "caruaru": {
    id: "caruaru",
    name: "Caruaru",
    fullName: "Município de Caruaru - PE (Capital do Agreste)",
    subtitle: "Caruaru • SEINFRA",
    secretary: "Secretaria de Infraestrutura Urbana e Obras",
    center: [-8.2828, -35.9761],
    zoom: 12,
    neighborhoodsDesc: "Canteiros no Polo de Confecções, Alto do Moura, Maurício de Nassau, Petrópolis e Rendeiras.",
    websiteUrl: "https://caruaru.pe.gov.br",
    transparencyUrl: "https://caruaru.pe.gov.br/portal-da-transparencia/",
    transparencyLabel: "Fonte: Portal da Transparência (Caruaru)",
    gmapsQuery: "Caruaru PE",
    quickLocs: [
      { name: "Polo de Confecções", query: "Polo Caruaru PE" },
      { name: "Alto do Moura", query: "Alto do Moura Caruaru PE" },
      { name: "Maurício de Nassau", query: "Mauricio de Nassau Caruaru PE" },
      { name: "Via Parque", query: "Via Parque Caruaru PE" }
    ]
  },
  "petrolina": {
    id: "petrolina",
    name: "Petrolina",
    fullName: "Município de Petrolina - PE (Vale do São Francisco)",
    subtitle: "Petrolina • SEDURBS",
    secretary: "Secretaria de Desenvolvimento Urbano e Habitação (SEDURBS)",
    center: [-9.3891, -40.5028],
    zoom: 12,
    neighborhoodsDesc: "Mobilidade e orla no Rio São Francisco, Centro, Areia Branca, Cohab Massangano e Vila Eduardo.",
    websiteUrl: "https://petrolina.pe.gov.br",
    transparencyUrl: "https://petrolina.pe.gov.br/portal-da-transparencia/",
    transparencyLabel: "Fonte: Portal da Transparência (Petrolina)",
    gmapsQuery: "Petrolina PE",
    quickLocs: [
      { name: "Orla São Francisco", query: "Orla de Petrolina PE" },
      { name: "Av. Honorato Viana", query: "Avenida Honorato Viana Petrolina PE" },
      { name: "Cohab Massangano", query: "Cohab Massangano Petrolina PE" },
      { name: "Areia Branca", query: "Areia Branca Petrolina PE" }
    ]
  },
  "paulista": {
    id: "paulista",
    name: "Paulista",
    fullName: "Município do Paulista - PE",
    subtitle: "Paulista • SEINFRA",
    secretary: "Secretaria de Infraestrutura e Serviços Públicos",
    center: [-7.9408, -34.8728],
    zoom: 12,
    neighborhoodsDesc: "Obras no Janga, Maranguape, Paratibe, Pau Amarelo e Centro.",
    websiteUrl: "https://paulista.pe.gov.br",
    transparencyUrl: "https://transparencia.paulista.pe.gov.br",
    transparencyLabel: "Fonte: Portal da Transparência (Paulista)",
    gmapsQuery: "Paulista PE",
    quickLocs: [
      { name: "Praia do Janga", query: "Janga Paulista PE" },
      { name: "Maranguape", query: "Maranguape Paulista PE" },
      { name: "Centro de Paulista", query: "Centro Paulista PE" }
    ]
  },
  "ipojuca": {
    id: "ipojuca",
    name: "Ipojuca",
    fullName: "Município de Ipojuca - PE",
    subtitle: "Ipojuca • SEINFRA",
    secretary: "Secretaria Especial de Infraestrutura",
    center: [-8.3989, -35.0639],
    zoom: 12,
    neighborhoodsDesc: "Obras em Porto de Galinhas, Nossa Senhora do Ó, Camela, Maracaípe e Complexo de Suape.",
    websiteUrl: "https://ipojuca.pe.gov.br",
    transparencyUrl: "https://transparencia.ipojuca.pe.gov.br",
    transparencyLabel: "Fonte: Portal da Transparência (Ipojuca)",
    gmapsQuery: "Ipojuca PE",
    quickLocs: [
      { name: "Porto de Galinhas", query: "Porto de Galinhas Ipojuca PE" },
      { name: "Nossa Senhora do Ó", query: "Nossa Senhora do O Ipojuca PE" },
      { name: "Praia de Maracaípe", query: "Praia de Maracaipe Ipojuca PE" }
    ]
  },
  "garanhuns": {
    id: "garanhuns",
    name: "Garanhuns",
    fullName: "Município de Garanhuns - PE (Cidade das Flores)",
    subtitle: "Garanhuns • SEINFRA",
    secretary: "Secretaria Municipal de Infraestrutura",
    center: [-8.8906, -36.4928],
    zoom: 12,
    neighborhoodsDesc: "Parques e vias em Heliópolis, Magano, Boa Vista e Centro.",
    websiteUrl: "https://garanhuns.pe.gov.br",
    transparencyUrl: "https://transparencia.garanhuns.pe.gov.br",
    transparencyLabel: "Fonte: Portal da Transparência (Garanhuns)",
    gmapsQuery: "Garanhuns PE",
    quickLocs: [
      { name: "Heliópolis", query: "Heliopolis Garanhuns PE" },
      { name: "Relógio das Flores", query: "Relogio das Flores Garanhuns PE" },
      { name: "Magano", query: "Magano Garanhuns PE" }
    ]
  },
  "todos": {
    id: "todos",
    name: "Todos os Municípios",
    fullName: "Estado de Pernambuco (Panorama Geral Integrado)",
    subtitle: "Pernambuco • Integração Estadual",
    secretary: "SEINFRA-PE / AMUPE / Secretarias Municipais",
    center: [-8.35, -36.2],
    zoom: 8,
    neighborhoodsDesc: "Visão consolidada de todas as intervenções monitoradas nos municípios de Pernambuco.",
    websiteUrl: "https://pe.gov.br",
    transparencyUrl: "https://transparencia.pe.gov.br",
    transparencyLabel: "Fonte: Portal da Transparência do Estado de Pernambuco",
    gmapsQuery: "Pernambuco Brasil",
    quickLocs: [
      { name: "Cabo de Sto. Agostinho", query: "Cabo de Santo Agostinho PE" },
      { name: "Recife", query: "Recife PE" },
      { name: "Jaboatão", query: "Jaboatao dos Guararapes PE" },
      { name: "Olinda", query: "Olinda PE" },
      { name: "Caruaru", query: "Caruaru PE" },
      { name: "Petrolina", query: "Petrolina PE" }
    ]
  }
};

/**
 * Base de Dados Oficiais de Monitoramento de Obras
 * Município do Cabo de Santo Agostinho - PE
 * Referência: Portal da Transparência (transparencia.cabo.pe.gov.br)
 * Secretaria Executiva de Obras Públicas (SEOBP / Unidade Orçamentária 7101 / Institucional 13)
 */

const DEFAULT_OBRAS = [
  {
    id: "SEOBP-001/24",
    title: "Pavimentação, Drenagem Pluvial e Acessibilidade do Loteamento Cidade Garapu (Lote 2)",
    type: "Pública",
    category: "Mobilidade Urbana",
    status: "andamento",
    description: "Execução de terraplanagem, microdrenagem com galerias de concreto, assentamento de blocos intertravados (paver) e calçadas acessíveis em mais de 28 vias no Cidade Garapu.",
    location: {
      address: "Av. Paulo Afonso c/ Rua 14",
      neighborhood: "Cidade Garapu",
      city: "Cabo de Santo Agostinho - PE",
      lat: -8.2742,
      lng: -35.0195
    },
    budget: {
      estimated: 18450000,
      spent: 12177000,
      finalCost: null
    },
    schedule: {
      plannedStart: "2024-03-10",
      plannedEnd: "2026-11-30",
      actualStart: "2024-03-22",
      actualEnd: null,
      inaugurationDate: null
    },
    contract: {
      entity: "Prefeitura Municipal do Cabo de Santo Agostinho - SEOBP",
      contractor: "Nordeste Engenharia e Pavimentação Ltda",
      contractNumber: "CT-2024/0038-SEOBP",
      supervisor: "Eng. Manoel Cavalcanti (CREA 039841-PE)"
    },
    progress: {
      physicalPercent: 66,
      plannedPercent: 70,
      financialPercent: 65.9
    },
    impact: "Fim da lama no inverno e da poeira no verão, beneficiando diretamente mais de 22.000 moradores e facilitando o trânsito de transporte coletivo.",
    stoppageDetails: null,
    photos: [
      {
        url: "https://images.unsplash.com/photo-1545459720-aac8509eb02c?auto=format&fit=crop&w=1000&q=80",
        caption: "Assentamento de blocos intertravados e meio-fio na Rua das Dálias",
        date: "2026-09-18"
      },
      {
        url: "https://images.unsplash.com/photo-1590486803833-1c5dc8ddd4c8?auto=format&fit=crop&w=1000&q=80",
        caption: "Implantação de galerias pluviais de macrodrenagem e poços de visita",
        date: "2026-08-25"
      }
    ],
    documents: [
      { name: "Edital de Concorrência Eletrônica nº 007/2024.pdf", size: "8.4 MB", date: "2024-01-15" },
      { name: "Contrato Administrativo nº 0038/2024.pdf", size: "3.2 MB", date: "2024-03-15" },
      { name: "Boletim de Medição de Obras #16 - SEOBP.pdf", size: "6.1 MB", date: "2026-09-30" }
    ],
    timeline: [
      { date: "15/01/2024", title: "Publicação do Edital", desc: "Homologado no Diário Oficial dos Municípios de Pernambuco (AMUPE)." },
      { date: "22/03/2024", title: "Emissão da Ordem de Serviço", desc: "Mobilização de máquinas e início da terraplanagem das primeiras ruas." },
      { date: "10/05/2025", title: "Entrega do 1º Bloco de Ruas", desc: "12 ruas liberadas para tráfego com sinalização horizontal." },
      { date: "30/09/2026", title: "Medição #16 Aprovada", desc: "Drenagem profunda concluída e fase de intertravado em 66%." }
    ]
  },

  {
    id: "SEOBP-002/24",
    title: "Construção do Centro Comunitário pela Vida (Convive) - Ponte dos Carvalhos",
    type: "Pública",
    category: "Educação",
    status: "andamento",
    description: "Construção de complexo comunitário e de cidadania com biblioteca multimídia, quadra coberta, salas de capacitação profissional e assistência psicossocial no Engenho Ilha.",
    location: {
      address: "Rua do Progresso, s/n - Engenho Ilha",
      neighborhood: "Ponte dos Carvalhos",
      city: "Cabo de Santo Agostinho - PE",
      lat: -8.2325,
      lng: -34.9961
    },
    budget: {
      estimated: 9800000,
      spent: 6664000,
      finalCost: null
    },
    schedule: {
      plannedStart: "2024-04-01",
      plannedEnd: "2026-12-20",
      actualStart: "2024-04-15",
      actualEnd: null,
      inaugurationDate: null
    },
    contract: {
      entity: "Prefeitura Municipal / Convênio Governo Federal & SEOBP",
      contractor: "Concretiza Construções e Empreendimentos",
      contractNumber: "CT-2024/0052-SEOBP",
      supervisor: "Engª. Clarice Barbosa (CREA 041120-PE)"
    },
    progress: {
      physicalPercent: 68,
      plannedPercent: 72,
      financialPercent: 68.0
    },
    impact: "Equipamento público para prevenção à violência urbana, atendimento cultural e oficinas esportivas para mais de 15.000 jovens e famílias de Ponte dos Carvalhos.",
    stoppageDetails: null,
    photos: [
      {
        url: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1000&q=80",
        caption: "Montagem da cobertura metálica termoacústica da quadra e salas",
        date: "2026-09-12"
      },
      {
        url: "https://images.unsplash.com/photo-1541888946425-d0fbb18626c9?auto=format&fit=crop&w=1000&q=80",
        caption: "Execução das alvenarias e instalações elétricas do bloco pedagógico",
        date: "2026-08-20"
      }
    ],
    documents: [
      { name: "Termo de Convênio Federal e Plano de Trabalho.pdf", size: "7.8 MB", date: "2024-02-18" },
      { name: "Projeto Arquitetônico Executivo Convive.pdf", size: "18.3 MB", date: "2024-03-05" },
      { name: "Laudo de Acompanhamento Físico #11.pdf", size: "4.5 MB", date: "2026-09-20" }
    ],
    timeline: [
      { date: "15/04/2024", title: "Início das Fundações", desc: "Estaqueamento e fundações diretas do bloco de atendimento." },
      { date: "10/11/2025", title: "Conclusão da Estrutura Armada", desc: "Lajes pré-moldadas e pilares concluídos." },
      { date: "12/09/2026", title: "Fase de Instalações e Acabamentos", desc: "Instalação da cobertura e revestimentos cerâmicos." }
    ]
  },

  {
    id: "SEOBP-003/23",
    title: "Obras de Contenção de Encostas com Muro de Arrimo e Geomanta na Cohab (Rua 12)",
    type: "Pública",
    category: "Habitação",
    status: "concluida",
    description: "Estabilização de talude e contenção de encosta de alto risco geológico (R4) com cortina atirantada, muro de arrimo em concreto armado, geomanta e canaletas de drenagem de topo e pé.",
    location: {
      address: "Rua 12, Alto da Cohab",
      neighborhood: "Cohab",
      city: "Cabo de Santo Agostinho - PE",
      lat: -8.2885,
      lng: -35.0350
    },
    budget: {
      estimated: 4200000,
      spent: 4120000,
      finalCost: 4120000
    },
    schedule: {
      plannedStart: "2023-06-01",
      plannedEnd: "2024-11-30",
      actualStart: "2023-06-15",
      actualEnd: "2024-11-20",
      inaugurationDate: "2024-12-05"
    },
    contract: {
      entity: "Prefeitura Municipal do Cabo de Santo Agostinho - SEOBP",
      contractor: "Geotécnica e Estruturas Pernambucanas S.A.",
      contractNumber: "CT-2023/0089-SEOBP",
      supervisor: "Eng. Rafael Tenório (CREA 035210-PE)"
    },
    progress: {
      physicalPercent: 100,
      plannedPercent: 100,
      financialPercent: 100
    },
    impact: "Segurança definitiva contra deslizamentos de terra para 180 famílias residentes na encosta durante os períodos chuvosos de inverno.",
    stoppageDetails: null,
    photos: [
      {
        url: "https://images.unsplash.com/photo-1590486803833-1c5dc8ddd4c8?auto=format&fit=crop&w=1000&q=80",
        caption: "Muro de arrimo concluído com escadaria drenante e corrimão entregue",
        date: "2024-12-05"
      }
    ],
    documents: [
      { name: "Laudo Geológico e Estudo de Estabilidade Defesa Civil.pdf", size: "5.4 MB", date: "2023-04-10" },
      { name: "Termo de Recebimento Definitivo da Obra nº 019/2024.pdf", size: "1.8 MB", date: "2024-11-28" },
      { name: "Prestação de Contas Final com Economia de R$ 80 mil.pdf", size: "3.2 MB", date: "2024-12-10" }
    ],
    timeline: [
      { date: "15/06/2023", title: "Início dos Serviços de Contenção", desc: "Perfuração de tirantes e regularização geométrica do talude." },
      { date: "20/03/2024", title: "Conclusão dos Muros de Concreto", desc: "Concretagem dos muros e aplicação da geomanta vegetalizada." },
      { date: "20/11/2024", title: "Vistoria Final da Defesa Civil", desc: "Aprovação unânime do laudo técnico de mitigação de risco." },
      { date: "05/12/2024", title: "Entrega Oficial à Comunidade", desc: "Inauguração e liberação total das vias de acesso de pedestres." }
    ]
  },

  {
    id: "SEOBP-004/23",
    title: "Canal de Macrodrenagem e Drenagem da Bacia da Destilaria / Torrinha",
    type: "Pública",
    category: "Saneamento",
    status: "parada",
    description: "Canalização em aduelas de concreto de 2,4 km de canal e lagoa de detenção para controle de cheias na bacia que cruza os bairros da Destilaria e Torrinha.",
    location: {
      address: "Estrada da Destilaria, km 2",
      neighborhood: "Destilaria / Torrinha",
      city: "Cabo de Santo Agostinho - PE",
      lat: -8.2980,
      lng: -35.0420
    },
    budget: {
      estimated: 14200000,
      spent: 5112000,
      finalCost: null
    },
    schedule: {
      plannedStart: "2023-08-10",
      plannedEnd: "2025-05-30",
      actualStart: "2023-09-01",
      actualEnd: null,
      inaugurationDate: null
    },
    contract: {
      entity: "Prefeitura Municipal do Cabo de Santo Agostinho - SEOBP",
      contractor: "Consórcio Águas do Litoral",
      contractNumber: "CT-2023/0114-SEOBP",
      supervisor: "Eng. Eduardo Brandão (CREA 029851-PE)"
    },
    progress: {
      physicalPercent: 36,
      plannedPercent: 90,
      financialPercent: 36.0
    },
    impact: "Prevenção de alagamentos periódicos que atingem residências e comércios no entorno da Destilaria e centro histórico.",
    stoppageDetails: {
      reason: "Inadimplência de prazos da construtora consorciada aliada à exigência de relicenciamento da CPRH por afloramento de leito rochoso não previsto em sondagens antigas.",
      stoppedDate: "2025-05-18",
      correctiveAction: "Rescisão administrativa deflagrada pela Procuradoria Municipal e lançamento de novo termo de referência com método destrutivo de rocha e relicenciamento ambiental.",
      expectedResumeDate: "2026-12-15"
    },
    photos: [
      {
        url: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1000&q=80",
        caption: "Trecho do canal com aduelas interrompidas e canteiro sob vigilância patrimonial",
        date: "2025-06-10"
      }
    ],
    documents: [
      { name: "Auto de Notificação e Suspensão de Obra nº 04/2025.pdf", size: "2.5 MB", date: "2025-05-20" },
      { name: "Parecer Técnico Geotécnico de Rocha Sólida.pdf", size: "11.2 MB", date: "2025-07-15" },
      { name: "Termo de Rescisão e Minuta de Nova Concorrência.pdf", size: "7.4 MB", date: "2026-08-10" }
    ],
    timeline: [
      { date: "01/09/2023", title: "Início dos Trabalhos no Canal", desc: "Escavação e assentamento das primeiras aduelas pré-moldadas." },
      { date: "15/02/2025", title: "Encontro com Maciço Rochoso", desc: "Impossibilidade de avanço sem licenciamento para detonação controlada." },
      { date: "18/05/2025", title: "Paralisação Formal", desc: "Emissão de termo de paralisação e aplicação de penalidade à empresa." },
      { date: "20/08/2026", title: "Aprovação do Novo Projeto pela CPRH", desc: "Licença ambiental concedida para o método revisado de desmonte mecânico." }
    ]
  },

  {
    id: "SEOBP-005/26",
    title: "Requalificação da Orla, Ciclovia e Acesso Turístico da Praia de Gaibu",
    type: "Pública",
    category: "Lazer & Urbanismo",
    status: "planejamento",
    description: "Reurbanização completa da orla marítima de Gaibu com calçadão acessível em pedra portuguesa, ciclovia com iluminação LED solar, quiosques padronizados, drenagem de maré e praça de esportes de praia.",
    location: {
      address: "Av. Laura Cavalcante, Orla",
      neighborhood: "Gaibu",
      city: "Cabo de Santo Agostinho - PE",
      lat: -8.3245,
      lng: -34.9452
    },
    budget: {
      estimated: 16500000,
      spent: 850000,
      finalCost: null
    },
    schedule: {
      plannedStart: "2027-02-01",
      plannedEnd: "2028-06-30",
      actualStart: null,
      actualEnd: null,
      inaugurationDate: null
    },
    contract: {
      entity: "Prefeitura Municipal do Cabo de Santo Agostinho - SEOBP",
      contractor: "Fase de Licitação Pública (Concorrência em Aberto)",
      contractNumber: "EDITAL CONCORRÊNCIA Nº 003/2026",
      supervisor: "Comissão Permanente de Licitações / SEOBP"
    },
    progress: {
      physicalPercent: 0,
      plannedPercent: 0,
      financialPercent: 5.1
    },
    impact: "Fomento ao turismo no litoral sul pernambucano, ordenamento dos comerciantes e geração de mais de 800 empregos diretos e indiretos na cadeia hoteleira e de serviços.",
    stoppageDetails: null,
    photos: [
      {
        url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1000&q=80",
        caption: "Perspectiva do projeto arquitetônico do calçadão e praça da orla de Gaibu",
        date: "2026-08-15"
      }
    ],
    documents: [
      { name: "Estudo de Viabilidade Turística e Ambiental.pdf", size: "14.5 MB", date: "2026-05-10" },
      { name: "Edital Concorrência Pública nº 003/2026 - Gaibu.pdf", size: "9.8 MB", date: "2026-07-28" },
      { name: "Ata da Audiência com Barraqueiros e Moradores.pdf", size: "2.1 MB", date: "2026-09-02" }
    ],
    timeline: [
      { date: "10/05/2026", title: "Conclusão dos Projetos Básicos", desc: "Aprovação junto à Secretaria de Meio Ambiente e SPU." },
      { date: "28/07/2026", title: "Publicação do Edital de Concorrência", desc: "Abertura de prazo para recebimento de propostas de construtoras." },
      { date: "02/09/2026", title: "Audiência Pública de Esclarecimento", desc: "Apresentação do cronograma aos moradores e comerciantes de Gaibu." }
    ]
  },

  {
    id: "SUAPE-PRIV-01",
    title: "Novo Terminal Logístico de Cargas e Armazenamento Refrigerado de Suape",
    type: "Privada",
    category: "Mobilidade Urbana",
    status: "andamento",
    description: "Empreendimento privado no Complexo Portuário de Suape com galpões climatizados de alta capacidade, pátio automatizado para carretas frigorificadas e conexão direta aos berços de atracação de Suape.",
    location: {
      address: "Rodovia PE-060, Km 10 - Complexo Portuário de Suape",
      neighborhood: "Complexo de Suape",
      city: "Cabo de Santo Agostinho - PE",
      lat: -8.3880,
      lng: -34.9720
    },
    budget: {
      estimated: 85000000,
      spent: 59500000,
      finalCost: null
    },
    schedule: {
      plannedStart: "2024-02-15",
      plannedEnd: "2027-02-28",
      actualStart: "2024-03-01",
      actualEnd: null,
      inaugurationDate: null
    },
    contract: {
      entity: "LogSuape Terminais Multimodais S.A.",
      contractor: "Engepar Engenharia Industrial",
      contractNumber: "CONTRATO PRIVADO 2024/SUAPE-09",
      supervisor: "Eng. Cláudio Bezerra (CREA 018442-PE)"
    },
    progress: {
      physicalPercent: 70,
      plannedPercent: 72,
      financialPercent: 70.0
    },
    impact: "Incremento de 40% na capacidade de escoamento e exportação de frutas e alimentos congelados de Pernambuco pelo Porto de Suape.",
    stoppageDetails: null,
    photos: [
      {
        url: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1000&q=80",
        caption: "Montagem dos galpões isotérmicos e pavimentação pesada para tráfego portuário",
        date: "2026-09-05"
      }
    ],
    documents: [
      { name: "Alvará de Construção Municipal nº 882/2024.pdf", size: "2.9 MB", date: "2024-02-10" },
      { name: "Licença de Operação e Meio Ambiente CPRH.pdf", size: "7.1 MB", date: "2024-02-25" }
    ],
    timeline: [
      { date: "01/03/2024", title: "Início das Obras Civis", desc: "Terraplanagem e fundações do pátio logístico." },
      { date: "15/12/2025", title: "Estruturas Pré-moldadas Concluídas", desc: "Entrega da estrutura do galpão de congelamento." },
      { date: "05/09/2026", title: "Avanço da Automação Portuária", desc: "Montagem das esteiras rolantes e docas com 70% concluídos." }
    ]
  },

  {
    id: "SEOBP-006/23",
    title: "Reforma Geral e Ampliação da Policlínica Jamaci de Medeiros",
    type: "Pública",
    category: "Saúde",
    status: "concluida",
    description: "Reforma estrutural completa, substituição de telhado e instalações elétricas, implantação de 14 consultórios especializados, centro de diagnóstico por imagem e farmácia da família em Ponte dos Carvalhos.",
    location: {
      address: "Rua do Comércio, 140",
      neighborhood: "Ponte dos Carvalhos",
      city: "Cabo de Santo Agostinho - PE",
      lat: -8.2340,
      lng: -34.9940
    },
    budget: {
      estimated: 5600000,
      spent: 5490000,
      finalCost: 5490000
    },
    schedule: {
      plannedStart: "2023-09-01",
      plannedEnd: "2025-04-30",
      actualStart: "2023-09-15",
      actualEnd: "2025-04-10",
      inaugurationDate: "2025-04-28"
    },
    contract: {
      entity: "Prefeitura Municipal do Cabo de Santo Agostinho - SMS / SEOBP",
      contractor: "Arte & Concreto Obras Civis",
      contractNumber: "CT-2023/0095-SEOBP",
      supervisor: "Engª. Luana Vasconcelos (CREA 048190-PE)"
    },
    progress: {
      physicalPercent: 100,
      plannedPercent: 100,
      financialPercent: 100
    },
    impact: "Capacidade ampliada para mais de 10.000 consultas e exames mensais com acessibilidade universal completa e prontuário digital.",
    stoppageDetails: null,
    photos: [
      {
        url: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1000&q=80",
        caption: "Fachada e recepção humanizada entregue aos moradores de Ponte dos Carvalhos",
        date: "2025-04-28"
      }
    ],
    documents: [
      { name: "Termo de Entrega Definitiva da Policlínica.pdf", size: "2.0 MB", date: "2025-04-20" },
      { name: "Laudo da Vigilância Sanitária Estadual APEVISA.pdf", size: "3.4 MB", date: "2025-04-15" }
    ],
    timeline: [
      { date: "15/09/2023", title: "Início dos Serviços de Demolição e Reforma", desc: "Isolamento da unidade e remanejamento do atendimento provisório." },
      { date: "10/11/2024", title: "Conclusão das Salas de Raio-X e Especialidades", desc: "Blindagem de paredes baritadas e climatização total." },
      { date: "28/04/2025", title: "Inauguração Oficial Entregue", desc: "Abertura ao público com novos equipamentos e médicos especialistas." }
    ]
  },

  {
    id: "SEOBP-007/24",
    title: "Construção da Nova Escola Municipal de Tempo Integral no Bairro São Francisco",
    type: "Pública",
    category: "Educação",
    status: "parada",
    description: "Construção de escola municipal com 16 salas de aula, quadra poliesportiva coberta, laboratórios de ciências e informática e refeitório comunitário.",
    location: {
      address: "Rua São Paulo c/ Rua da Paz",
      neighborhood: "Bairro São Francisco",
      city: "Cabo de Santo Agostinho - PE",
      lat: -8.2710,
      lng: -35.0380
    },
    budget: {
      estimated: 8900000,
      spent: 2848000,
      finalCost: null
    },
    schedule: {
      plannedStart: "2024-01-15",
      plannedEnd: "2025-10-30",
      actualStart: "2024-02-01",
      actualEnd: null,
      inaugurationDate: null
    },
    contract: {
      entity: "Prefeitura Municipal do Cabo de Santo Agostinho - SME / SEOBP",
      contractor: "Vértice Construtora e Obras Ltda",
      contractNumber: "CT-2024/0014-SEOBP",
      supervisor: "Eng. Pedro Henrique Gusmão (CREA 037144-PE)"
    },
    progress: {
      physicalPercent: 32,
      plannedPercent: 92,
      financialPercent: 32.0
    },
    impact: "Abertura de 640 vagas integrais para crianças e adolescentes em área de vulnerabilidade social.",
    stoppageDetails: {
      reason: "Abandono de canteiro e pedido de falência/recuperação judicial da empresa contratada, com desmobilização injustificada de trabalhadores.",
      stoppedDate: "2025-07-22",
      correctiveAction: "Aplicação de multa rescisória, convocação da 2ª colocada do processo licitatório de 2024 e realização de perícia cautelar para retomada da obra no 1º semestre.",
      expectedResumeDate: "2026-11-20"
    },
    photos: [
      {
        url: "https://images.unsplash.com/photo-1541888946425-d0fbb18626c9?auto=format&fit=crop&w=1000&q=80",
        caption: "Estrutura de pilares paralisada no 1º pavimento sob guarda da guarda municipal",
        date: "2025-08-01"
      }
    ],
    documents: [
      { name: "Notificação Administrativa de Descumprimento Contratual.pdf", size: "2.1 MB", date: "2025-07-10" },
      { name: "Laudo Pericial de Engenharia de Vistoria Cautelar.pdf", size: "8.6 MB", date: "2025-08-25" }
    ],
    timeline: [
      { date: "01/02/2024", title: "Início das Obras", desc: "Fundações profundas e terraplanagem do terreno." },
      { date: "22/07/2025", title: "Paralisação das Atividades", desc: "Notificação formal de paralisação e abertura de processo punitivo." },
      { date: "15/09/2026", title: "Convocação de Remanescente de Licitação", desc: "Negociação com a empresa classificada para assunção imediata." }
    ]
  },

  {
    id: "SEOBP-008/26",
    title: "Duplicação e Requalificação da Via de Acesso Litorânea Gaibu - Enseada dos Corais",
    type: "Pública",
    category: "Mobilidade Urbana",
    status: "planejamento",
    description: "Duplicação da rodovia municipal com pista dupla em asfalto CBUQ, ciclovia segregada, acostamento, drenagem profunda e nova iluminação em postes solares inteligentes.",
    location: {
      address: "Estrada de Gaibu - Enseada",
      neighborhood: "Enseada dos Corais / Gaibu",
      city: "Cabo de Santo Agostinho - PE",
      lat: -8.3180,
      lng: -34.9510
    },
    budget: {
      estimated: 24000000,
      spent: 1200000,
      finalCost: null
    },
    schedule: {
      plannedStart: "2027-03-15",
      plannedEnd: "2028-12-20",
      actualStart: null,
      actualEnd: null,
      inaugurationDate: null
    },
    contract: {
      entity: "Prefeitura Municipal do Cabo de Santo Agostinho - SEOBP",
      contractor: "Fase de Avaliação de Propostas (Edital 008/2026)",
      contractNumber: "EDITAL DE CONCORRÊNCIA PÚBLICA 008/2026",
      supervisor: "Corpo Técnico de Engenharia Rodoviária SEOBP"
    },
    progress: {
      physicalPercent: 0,
      plannedPercent: 0,
      financialPercent: 5.0
    },
    impact: "Desafogamento do fluxo turístico nos fins de semana e feriados para as praias de Gaibu, Enseada e Calhetas, com redução de 60% no tempo de viagem.",
    stoppageDetails: null,
    photos: [
      {
        url: "https://images.unsplash.com/photo-1545459720-aac8509eb02c?auto=format&fit=crop&w=1000&q=80",
        caption: "Perspectiva do traçado da nova pista dupla com ciclovia ecológica",
        date: "2026-08-10"
      }
    ],
    documents: [
      { name: "Estudo de Tráfego e Geometria da Rodovia.pdf", size: "16.8 MB", date: "2026-04-12" },
      { name: "Licença Prévia Ambiental CPRH.pdf", size: "4.3 MB", date: "2026-06-20" }
    ],
    timeline: [
      { date: "12/04/2026", title: "Conclusão do Projeto Básico de Engenharia", desc: "Estudos hidrológicos e topográficos finalizados." },
      { date: "20/06/2026", title: "Licença Prévia Aprovada", desc: "Órgão ambiental estadual autorizou diretrizes de traçado." }
    ]
  },

  {
    id: "SEOBP-009/24",
    title: "Obras de Contenção de Encostas com Muro de Arrimo e Geomanta na Rua 35 - Bairro São Francisco",
    type: "Pública",
    category: "Habitação",
    status: "andamento",
    description: "Construção de mais de 1.500 m² de muros de contenção em concreto ciclópico, implantação de rede de drenagem superficial com canaletas escalonadas, aplicação de geomanta vegetalizada e recuperação de escadarias com corrimãos e pintura protetiva no Morro São Francisco.",
    location: {
      address: "Rua 35, Morro São Francisco",
      neighborhood: "Bairro São Francisco",
      city: "Cabo de Santo Agostinho - PE",
      lat: -8.2750,
      lng: -35.0395
    },
    budget: {
      estimated: 3850000,
      spent: 2695000,
      finalCost: null
    },
    schedule: {
      plannedStart: "2024-05-10",
      plannedEnd: "2026-12-15",
      actualStart: "2024-05-20",
      actualEnd: null,
      inaugurationDate: null
    },
    contract: {
      entity: "Prefeitura Municipal do Cabo de Santo Agostinho - SEOBP",
      contractor: "Engevale Engenharia e Geotecnia Ltda",
      contractNumber: "CT-2024/0044-SEOBP",
      supervisor: "Eng. Cláudio Bezerra (CREA 028442-PE)",
      transparencyUrl: "https://transparencia.cabo.pe.gov.br/app/pe/cabo-de-santo-agostinho/1/contratos"
    },
    progress: {
      physicalPercent: 70,
      plannedPercent: 75,
      financialPercent: 70.0
    },
    impact: "Proteção contra deslizamentos de terra para mais de 160 famílias residentes no Morro São Francisco e garantia de rotas de fuga seguras através de novas escadarias.",
    stoppageDetails: null,
    photos: [
      {
        url: "https://images.unsplash.com/photo-1541976590-713941681591?auto=format&fit=crop&w=1000&q=80",
        caption: "Frente de concretagem do muro de arrimo escalonado e talude na Rua 35",
        date: "2026-09-14"
      }
    ],
    documents: [
      { name: "Laudo Geotécnico de Risco R4 - Defesa Civil Municipal.pdf", size: "4.8 MB", date: "2024-04-10" },
      { name: "Contrato Administrativo nº 0044/2024-SEOBP.pdf", size: "3.1 MB", date: "2024-05-15" },
      { name: "Boletim de Medição nº 12 - SEOBP.pdf", size: "5.6 MB", date: "2026-09-20" }
    ],
    timeline: [
      { date: "20/05/2024", title: "Ordem de Serviço Emitida", desc: "Instalação do canteiro e início da perfuração de tirantes." },
      { date: "10/02/2025", title: "Conclusão da 1ª Etapa dos Muros", desc: "Estruturas de concreto do setor inferior concluídas com canaletas." },
      { date: "14/09/2026", title: "Medição #12 Aprovada", desc: "Aplicação da geomanta protetora em 70% da extensão da encosta." }
    ]
  },

  {
    id: "SEOBP-010/24",
    title: "Estabilização de Encosta e Pavimentação Integrada no Loteamento Cidade Jardim - Ponte dos Carvalhos",
    type: "Pública",
    category: "Mobilidade Urbana",
    status: "andamento",
    description: "Intervenção integrada com contenção de encosta em área de 2.400 m², dissipadores de energia pluvial para prevenção de erosões de morro e pavimentação com drenagem em 10 vias urbanas do Loteamento Cidade Jardim.",
    location: {
      address: "Rua dos Lírios c/ Rua das Acácias",
      neighborhood: "Ponte dos Carvalhos",
      city: "Cabo de Santo Agostinho - PE",
      lat: -8.2395,
      lng: -34.9980
    },
    budget: {
      estimated: 12300000,
      spent: 8610000,
      finalCost: null
    },
    schedule: {
      plannedStart: "2024-06-01",
      plannedEnd: "2026-11-20",
      actualStart: "2024-06-15",
      actualEnd: null,
      inaugurationDate: null
    },
    contract: {
      entity: "Prefeitura Municipal do Cabo de Santo Agostinho - SEOBP",
      contractor: "Rio Ave Pavimentações e Obras Ltda",
      contractNumber: "CT-2024/0061-SEOBP",
      supervisor: "Engª. Clarice Barbosa (CREA 041120-PE)",
      transparencyUrl: "https://transparencia.cabo.pe.gov.br/app/pe/cabo-de-santo-agostinho/1/contratos"
    },
    progress: {
      physicalPercent: 70,
      plannedPercent: 68,
      financialPercent: 70.0
    },
    impact: "Saneamento viário, eliminação de pontos de alagamento crônico e segurança geotécnica definitiva para 12.000 moradores de Ponte dos Carvalhos.",
    stoppageDetails: null,
    photos: [
      {
        url: "https://images.unsplash.com/photo-1590486803833-1c5dc8ddd4c8?auto=format&fit=crop&w=1000&q=80",
        caption: "Assentamento de galerias de drenagem pluvial e blocos intertravados na Rua das Acácias",
        date: "2026-09-22"
      }
    ],
    documents: [
      { name: "Edital Concorrência Eletrônica nº 012/2024.pdf", size: "9.2 MB", date: "2024-04-20" },
      { name: "Contrato nº 0061/2024 - SEOBP.pdf", size: "3.7 MB", date: "2024-06-05" },
      { name: "Boletim de Fiscalização Técnica #14.pdf", size: "4.9 MB", date: "2026-09-30" }
    ],
    timeline: [
      { date: "15/06/2024", title: "Início dos Trabalhos", desc: "Topografia, desmatamento seletivo e terraplanagem das primeiras 4 vias." },
      { date: "15/03/2025", title: "Muro de Encosta Concluído", desc: "2.400 m² de contenção entregues antes do início da quadra chuvosa." },
      { date: "22/09/2026", title: "Pavimentação Intertravada em 70%", desc: "Pavimentação avançada em 7 das 10 ruas planejadas." }
    ]
  },

  {
    id: "SEOBP-011/24",
    title: "Pavimentação, Microdrenagem e Calçadas Acessíveis no Loteamento Nova Ponte",
    type: "Pública",
    category: "Mobilidade Urbana",
    status: "concluida",
    description: "Pavimentação integral com blocos intertravados de alta resistência (paver), rede coletora de águas pluviais subterrânea, calçadas com piso podotátil e sinalização de trânsito nas vias centrais da Nova Ponte.",
    location: {
      address: "Rua Projetada A, Nova Ponte",
      neighborhood: "Ponte dos Carvalhos",
      city: "Cabo de Santo Agostinho - PE",
      lat: -8.2360,
      lng: -35.0020
    },
    budget: {
      estimated: 6450000,
      spent: 6380000,
      finalCost: 6380000
    },
    schedule: {
      plannedStart: "2024-02-10",
      plannedEnd: "2025-07-30",
      actualStart: "2024-02-25",
      actualEnd: "2025-08-05",
      inaugurationDate: "2025-08-14"
    },
    contract: {
      entity: "Prefeitura Municipal do Cabo de Santo Agostinho - SEOBP",
      contractor: "Nordeste Engenharia e Pavimentação Ltda",
      contractNumber: "CT-2024/0019-SEOBP",
      supervisor: "Eng. Manoel Cavalcanti (CREA 039841-PE)",
      transparencyUrl: "https://transparencia.cabo.pe.gov.br/app/pe/cabo-de-santo-agostinho/1/contratos"
    },
    progress: {
      physicalPercent: 100,
      plannedPercent: 100,
      financialPercent: 100
    },
    impact: "Acessibilidade completa e valorização imobiliária para os moradores de Ponte dos Carvalhos, facilitando a coleta de lixo e circulação de ambulâncias.",
    stoppageDetails: null,
    photos: [
      {
        url: "https://images.unsplash.com/photo-1545459720-aac8509eb02c?auto=format&fit=crop&w=1000&q=80",
        caption: "Ruas entregues pavimentadas com piso intertravado e calçadas acessíveis",
        date: "2025-08-14"
      }
    ],
    documents: [
      { name: "Termo de Recebimento Provisório e Definitivo.pdf", size: "2.3 MB", date: "2025-08-10" },
      { name: "Prestação de Contas Final com Glosa Positiva.pdf", size: "3.9 MB", date: "2025-08-20" }
    ],
    timeline: [
      { date: "25/02/2024", title: "Início das Obras", desc: "Terraplanagem e assentamento das galerias de concreto." },
      { date: "15/12/2024", title: "Conclusão da Drenagem Profunda", desc: "Teste de vazão pluvial aprovado sem pontos de represamento." },
      { date: "14/08/2025", title: "Inauguração e Entrega à População", desc: "Vias liberadas com placa comemorativa e prestação de contas no portal." }
    ]
  },

  {
    id: "SEOBP-012/23",
    title: "Contenção de Encostas, Escadarias Drenantes e Iluminação LED na Rua 23 - Alto Bela Vista",
    type: "Pública",
    category: "Habitação",
    status: "concluida",
    description: "Estabilização geotécnica de encosta com muro de arrimo em concreto, canaletas de escoamento rápido de águas de chuva, nova escadaria com corrimãos tubulares duplos e iluminação pública com luminárias LED.",
    location: {
      address: "Rua 23, Alto Bela Vista",
      neighborhood: "Cohab",
      city: "Cabo de Santo Agostinho - PE",
      lat: -8.2830,
      lng: -35.0310
    },
    budget: {
      estimated: 2980000,
      spent: 2910000,
      finalCost: 2910000
    },
    schedule: {
      plannedStart: "2023-07-15",
      plannedEnd: "2024-09-30",
      actualStart: "2023-08-01",
      actualEnd: "2024-10-10",
      inaugurationDate: "2024-10-18"
    },
    contract: {
      entity: "Prefeitura Municipal do Cabo de Santo Agostinho - SEOBP",
      contractor: "Geotécnica e Estruturas Pernambucanas S.A.",
      contractNumber: "CT-2023/0078-SEOBP",
      supervisor: "Eng. Rafael Tenório (CREA 035210-PE)",
      transparencyUrl: "https://transparencia.cabo.pe.gov.br/app/pe/cabo-de-santo-agostinho/1/contratos"
    },
    progress: {
      physicalPercent: 100,
      plannedPercent: 100,
      financialPercent: 100
    },
    impact: "Erradicação do risco geológico crítico (R4) para 110 residências do Alto Bela Vista, permitindo trânsito seguro de pedestres em dias de chuva torrencial.",
    stoppageDetails: null,
    photos: [
      {
        url: "https://images.unsplash.com/photo-1590486803833-1c5dc8ddd4c8?auto=format&fit=crop&w=1000&q=80",
        caption: "Escadaria drenante e muro de arrimo concluídos no Alto Bela Vista",
        date: "2024-10-18"
      }
    ],
    documents: [
      { name: "Laudo de Estabilidade Estrutural Defesa Civil.pdf", size: "4.1 MB", date: "2024-10-05" },
      { name: "Termo de Homologação Final da SEOBP.pdf", size: "1.9 MB", date: "2024-10-15" }
    ],
    timeline: [
      { date: "01/08/2023", title: "Início dos Serviços de Escavação", desc: "Contenção inicial preventiva com lona e estacas." },
      { date: "20/04/2024", title: "Concretagem dos Muros de Arrimo", desc: "Aplicação do concreto estrutural e canaletas de crista." },
      { date: "18/10/2024", title: "Entrega Oficial da Escadaria", desc: "Inauguração com os moradores locais e equipe técnica." }
    ]
  },

  {
    id: "SEOBP-013/23",
    title: "Obras de Muros de Arrimo, Pontes de Ligação e Pavimentação na Rua da Matinha - Bairro Barbalho",
    type: "Pública",
    category: "Mobilidade Urbana",
    status: "concluida",
    description: "Execução de mais de 300 metros de muros de arrimo para estabilização de taludes, implantação de pontilhão de passagem sobre curso d'água e pavimentação completa da via de acesso e da Rua da Matinha no Barbalho.",
    location: {
      address: "Rua da Matinha, s/n",
      neighborhood: "Barbalho",
      city: "Cabo de Santo Agostinho - PE",
      lat: -8.2810,
      lng: -35.0250
    },
    budget: {
      estimated: 5120000,
      spent: 5080000,
      finalCost: 5080000
    },
    schedule: {
      plannedStart: "2023-10-01",
      plannedEnd: "2025-01-30",
      actualStart: "2023-10-15",
      actualEnd: "2025-02-15",
      inaugurationDate: "2025-02-20"
    },
    contract: {
      entity: "Prefeitura Municipal do Cabo de Santo Agostinho - SEOBP",
      contractor: "Arte & Concreto Obras Civis",
      contractNumber: "CT-2023/0102-SEOBP",
      supervisor: "Engª. Luana Vasconcelos (CREA 048190-PE)",
      transparencyUrl: "https://transparencia.cabo.pe.gov.br/app/pe/cabo-de-santo-agostinho/1/contratos"
    },
    progress: {
      physicalPercent: 100,
      plannedPercent: 100,
      financialPercent: 100
    },
    impact: "Nova ligação viária estruturante entre o centro histórico e a parte alta do Barbalho, eliminando isolamentos na época das chuvas.",
    stoppageDetails: null,
    photos: [
      {
        url: "https://images.unsplash.com/photo-1541976590-713941681591?auto=format&fit=crop&w=1000&q=80",
        caption: "Via pavimentada e muro de arrimo concluído no Bairro Barbalho",
        date: "2025-02-20"
      }
    ],
    documents: [
      { name: "Termo de Recebimento da Obra nº 007/2025.pdf", size: "2.7 MB", date: "2025-02-18" },
      { name: "Relatório Fotográfico de Conclusão de Serviços.pdf", size: "8.2 MB", date: "2025-02-15" }
    ],
    timeline: [
      { date: "15/10/2023", title: "Início dos Muros de Arrimo", desc: "Fundações profundas da ponte e muros laterais." },
      { date: "10/08/2024", title: "Conclusão do Pontilhão", desc: "Cura do concreto armado e liberação para tráfego pesado de obras." },
      { date: "20/02/2025", title: "Entrega Oficial e Placa Inaugural", desc: "Vias liberadas ao trânsito público definitivo." }
    ]
  },

  {
    id: "SEOBP-014/25",
    title: "Programa Morro Seguro: Contenção de Encostas e Drenagem em Áreas de Risco Geológico no Cabo",
    type: "Pública",
    category: "Habitação",
    status: "planejamento",
    description: "Megaoperação de engenharia geotécnica financiada por operações de crédito para intervenções de estabilização de encostas, muros de solo grampeado e drenagem em 18 setores classificados em risco crítico nos morros de Sapucaia, Pirapama, Alto do Cemitério e Cohab.",
    location: {
      address: "Setores Georreferenciados Defesa Civil",
      neighborhood: "Sapucaia / Pirapama / Cohab",
      city: "Cabo de Santo Agostinho - PE",
      lat: -8.2860,
      lng: -35.0370
    },
    budget: {
      estimated: 32000000,
      spent: 1600000,
      finalCost: null
    },
    schedule: {
      plannedStart: "2027-01-10",
      plannedEnd: "2029-06-30",
      actualStart: null,
      actualEnd: null,
      inaugurationDate: null
    },
    contract: {
      entity: "Prefeitura Municipal do Cabo de Santo Agostinho - SEOBP",
      contractor: "Fase de Habilitação de Consórcios Especializados",
      contractNumber: "EDITAL DE CONCORRÊNCIA PÚBLICA 002/2026",
      supervisor: "Comissão Especial de Obras de Encostas / SEOBP",
      transparencyUrl: "https://transparencia.cabo.pe.gov.br/app/pe/cabo-de-santo-agostinho/1/licitacoes"
    },
    progress: {
      physicalPercent: 0,
      plannedPercent: 0,
      financialPercent: 5.0
    },
    impact: "Solução definitiva para proteger mais de 35.000 pessoas residentes em encostas suscetíveis a deslizamentos de terra em épocas de chuvas intensas no Cabo.",
    stoppageDetails: null,
    photos: [
      {
        url: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1000&q=80",
        caption: "Estudos topográficos e modelagem 3D dos setores de morro mapeados",
        date: "2026-09-01"
      }
    ],
    documents: [
      { name: "Plano Municipal de Redução de Riscos (PMRR) - Cabo de Santo Agostinho.pdf", size: "28.4 MB", date: "2026-03-15" },
      { name: "Edital de Concorrência Pública Internacional nº 002/2026.pdf", size: "12.1 MB", date: "2026-07-10" }
    ],
    timeline: [
      { date: "15/03/2026", title: "Mapeamento Geológico Concluído", desc: "Entrega do PMRR atualizado com 18 setores prioritários." },
      { date: "10/07/2026", title: "Abertura do Processo Licitatório", desc: "Publicação no Diário Oficial e Portal da Transparência." }
    ]
  },

  {
    id: "SEOBP-015/24",
    title: "Requalificação do Sistema de Drenagem e Pavimentação da Vila da Jaqueira e Acesso à Praia de Xaréu",
    type: "Pública",
    category: "Mobilidade Urbana",
    status: "concluida",
    description: "Obras de macrodrenagem pluvial, desassoreamento de valas receptoras e pavimentação asfáltica e intertravada da via principal da Vila da Jaqueira até o acesso ao balneário da Praia de Xaréu.",
    location: {
      address: "Estrada de Acesso à Praia de Xaréu",
      neighborhood: "Praia de Xaréu / Gaibu",
      city: "Cabo de Santo Agostinho - PE",
      lat: -8.3075,
      lng: -34.9540
    },
    budget: {
      estimated: 4800000,
      spent: 4750000,
      finalCost: 4750000
    },
    schedule: {
      plannedStart: "2024-03-01",
      plannedEnd: "2025-06-15",
      actualStart: "2024-03-18",
      actualEnd: "2025-06-25",
      inaugurationDate: "2025-06-30"
    },
    contract: {
      entity: "Prefeitura Municipal do Cabo de Santo Agostinho - SEOBP",
      contractor: "Concretiza Construções e Empreendimentos",
      contractNumber: "CT-2024/0022-SEOBP",
      supervisor: "Eng. Eduardo Brandão (CREA 029851-PE)",
      transparencyUrl: "https://transparencia.cabo.pe.gov.br/app/pe/cabo-de-santo-agostinho/1/contratos"
    },
    progress: {
      physicalPercent: 100,
      plannedPercent: 100,
      financialPercent: 100
    },
    impact: "Garantia de acesso seguro para turistas e pescadores, eliminando lamaçal histórico na entrada do balneário de Xaréu.",
    stoppageDetails: null,
    photos: [
      {
        url: "https://images.unsplash.com/photo-1590486803833-1c5dc8ddd4c8?auto=format&fit=crop&w=1000&q=80",
        caption: "Trecho pavimentado com drenagem superficial entregue à comunidade",
        date: "2025-06-30"
      }
    ],
    documents: [
      { name: "Termo de Conclusão e Entrega das Obras de Xaréu.pdf", size: "2.5 MB", date: "2025-06-28" }
    ],
    timeline: [
      { date: "18/03/2024", title: "Início dos Serviços de Drenagem", desc: "Abertura de canaletas e instalação de bueiros tubulares." },
      { date: "20/01/2025", title: "Fase de Pavimentação Asfáltica", desc: "Aplicação da camada de CBUQ e compactação." },
      { date: "30/06/2025", title: "Inauguração Oficial", desc: "Acesso entregue antes do período de férias escolares e turismo." }
    ]
  },

  {
    id: "SEOBP-016/24",
    title: "Construção da Unidade Básica de Saúde (UBS) Porte III de Gaibu",
    type: "Pública",
    category: "Saúde",
    status: "parada",
    description: "Construção de moderna unidade de saúde com 8 consultórios médicos, 4 odontológicos, salas de curativos, vacinação, esterilização e farmácia municipal para assistência à população costeira de Gaibu.",
    location: {
      address: "Rua do Sol, s/n",
      neighborhood: "Gaibu",
      city: "Cabo de Santo Agostinho - PE",
      lat: -8.3270,
      lng: -34.9480
    },
    budget: {
      estimated: 3400000,
      spent: 1088000,
      finalCost: null
    },
    schedule: {
      plannedStart: "2024-03-10",
      plannedEnd: "2025-08-30",
      actualStart: "2024-03-25",
      actualEnd: null,
      inaugurationDate: null
    },
    contract: {
      entity: "Prefeitura Municipal do Cabo de Santo Agostinho - SMS / SEOBP",
      contractor: "Litoral Sul Edificações Eireli",
      contractNumber: "CT-2024/0031-SEOBP",
      supervisor: "Eng. Pedro Henrique Gusmão (CREA 037144-PE)",
      transparencyUrl: "https://transparencia.cabo.pe.gov.br/app/pe/cabo-de-santo-agostinho/1/contratos"
    },
    progress: {
      physicalPercent: 32,
      plannedPercent: 88,
      financialPercent: 32.0
    },
    impact: "Atendimento ambulatorial e preventivo descentralizado para mais de 14.000 moradores do litoral do Cabo de Santo Agostinho.",
    stoppageDetails: {
      reason: "Inadimplência contratual por paralisação não autorizada dos serviços pela empresa e instauração de processo de penalidade com rescisão unilateral formal.",
      stoppedDate: "2025-08-14",
      correctiveAction: "Vistoria cautelar e elaboração de novo edital de licitação para conclusão dos 68% remanescentes da obra pela SEOBP.",
      expectedResumeDate: "2027-02-15"
    },
    photos: [
      {
        url: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1000&q=80",
        caption: "Canteiro de obras da UBS Gaibu sob vigilância patrimonial municipal",
        date: "2025-09-01"
      }
    ],
    documents: [
      { name: "Notificação Administrativa de Descumprimento Contratual nº 18/2025.pdf", size: "1.8 MB", date: "2025-08-10" },
      { name: "Laudo Pericial de Engenharia Remanescente de Obras.pdf", size: "6.7 MB", date: "2025-09-05" }
    ],
    timeline: [
      { date: "25/03/2024", title: "Ordem de Serviço Emitida", desc: "Início das fundações e alvenaria estrutural da UBS." },
      { date: "14/08/2025", title: "Paralisação Oficial Declarada", desc: "Notificação e embargo do canteiro por abandono injustificado." },
      { date: "10/08/2026", title: "Elaboração de Novo Termo de Referência", desc: "Abertura de nova concorrência para finalização do empreendimento." }
    ]
  },

  // ==================== OBRAS DOS DEMAIS MUNICÍPIOS DE PERNAMBUCO ====================
  {
    "id": "REC-001/24",
    "title": "Construção do Parque Governador Eduardo Campos (Antigo Aeroclube) - Bairro do Pina",
    "type": "Pública",
    "category": "Lazer & Urbanismo",
    "status": "andamento",
    "description": "Maior parque urbano em implantação na capital, com 11,9 hectares de área verde, pistas de cooper e skate, quadras poliesportivas, parcão e polo gastronômico.",
    "location": {
      "address": "Av. República do Líbano, s/n",
      "neighborhood": "Pina",
      "city": "Recife - PE",
      "lat": -8.0935,
      "lng": -34.8912
    },
    "budget": {
      "estimated": 112000000,
      "spent": 78400000,
      "finalCost": null
    },
    "schedule": {
      "plannedStart": "2024-01-15",
      "plannedEnd": "2026-12-20",
      "actualStart": "2024-02-01",
      "actualEnd": null,
      "inaugurationDate": null
    },
    "contract": {
      "entity": "Prefeitura da Cidade do Recife - EMLURB / SEINFRA",
      "contractor": "Consórcio Parque do Pina (Queiroz Galvão & Construtora BSM)",
      "contractNumber": "CT-2024/0088-EMLURB",
      "supervisor": "Eng. Paulo Roberto Lins (CREA 028471-PE)",
      "transparencyUrl": "https://transparencia.recife.pe.gov.br"
    },
    "progress": {
      "physicalPercent": 70,
      "plannedPercent": 75,
      "financialPercent": 70.0
    },
    "impact": "Transformação sustentável da Zona Sul do Recife, ofertando lazer, esporte e preservação ambiental para mais de 350.000 recifenses.",
    "stoppageDetails": null,
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1519331379826-f10be5486c6f?auto=format&fit=crop&w=1000&q=80",
        "caption": "Terraplanagem e paisagismo dos lagos artificiais do Parque do Pina",
        "date": "2026-09-10"
      }
    ],
    "documents": [
      {
        "name": "Edital de Licitação Internacional Parque do Pina nº 02/2023.pdf",
        "size": "14.2 MB",
        "date": "2023-11-20"
      },
      {
        "name": "Boletim de Medição #19 - SEINFRA Recife.pdf",
        "size": "8.1 MB",
        "date": "2026-09-30"
      }
    ],
    "timeline": [
      {
        "date": "01/02/2024",
        "title": "Início das Obras",
        "desc": "Demolição de estruturas antigas e terraplanagem."
      },
      {
        "date": "15/05/2025",
        "title": "Conclusão das Quadras",
        "desc": "Finalização do setor de esportes e ciclovia interna."
      },
      {
        "date": "30/09/2026",
        "title": "Avanço de 70%",
        "desc": "Paisagismo avançado e instalação da iluminação LED solar."
      }
    ]
  },
  {
    "id": "REC-002/24",
    "title": "Ponte Engenheiro Jaime Gusmão (Conexão Iputinga ao Monteiro)",
    "type": "Pública",
    "category": "Mobilidade Urbana",
    "status": "concluida",
    "description": "Nova ponte estaiada sobre o Rio Capibaribe com 170 metros de extensão, 4 faixas de rolamento, calçadas acessíveis e ciclovia bidirecional protegida.",
    "location": {
      "address": "Rua Maurício de Nassau c/ Av. 17 de Agosto",
      "neighborhood": "Iputinga / Monteiro",
      "city": "Recife - PE",
      "lat": -8.0321,
      "lng": -34.9254
    },
    "budget": {
      "estimated": 39500000,
      "spent": 39500000,
      "finalCost": 39420000
    },
    "schedule": {
      "plannedStart": "2022-09-10",
      "plannedEnd": "2024-06-30",
      "actualStart": "2022-10-01",
      "actualEnd": "2024-06-25",
      "inaugurationDate": "2024-07-02"
    },
    "contract": {
      "entity": "Prefeitura da Cidade do Recife - Autarquia de Urbanização (URB)",
      "contractor": "Construtora Kapa Ltda",
      "contractNumber": "CT-2022/0115-URB",
      "supervisor": "Engª. Beatriz Menezes (CREA 041920-PE)",
      "transparencyUrl": "https://transparencia.recife.pe.gov.br"
    },
    "progress": {
      "physicalPercent": 100,
      "plannedPercent": 100,
      "financialPercent": 100.0
    },
    "impact": "Redução de até 40 minutos no deslocamento diário entre as Zonas Norte e Oeste do Recife, desafogando a BR-101 e a Ponte da Torre.",
    "stoppageDetails": null,
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1545459720-aac8509eb02c?auto=format&fit=crop&w=1000&q=80",
        "caption": "Ponte Jaime Gusmão concluída com iluminação cenográfica sobre o Rio Capibaribe",
        "date": "2024-07-05"
      }
    ],
    "documents": [
      {
        "name": "Termo de Recebimento Definitivo da Obra - URB Recife.pdf",
        "size": "4.8 MB",
        "date": "2024-06-28"
      }
    ],
    "timeline": [
      {
        "date": "01/10/2022",
        "title": "Início da Cravação dos Pilares",
        "desc": "Instalação dos tubulões no leito do Capibaribe."
      },
      {
        "date": "25/06/2024",
        "title": "Conclusão Total",
        "desc": "Asfaltamento e testes de carga estática aprovados."
      },
      {
        "date": "02/07/2024",
        "title": "Inauguração Oficial",
        "desc": "Abertura para o tráfego de veículos e ciclistas."
      }
    ]
  },
  {
    "id": "REC-003/24",
    "title": "Macrodrenagem e Parque Alagável da Bacia do Rio Tejipió - Areias",
    "type": "Pública",
    "category": "Saneamento",
    "status": "andamento",
    "description": "Alargamento e contenção das margens do Rio Tejipió, dragagem profunda, implantação de bacia de retenção e parque alagável multiuso.",
    "location": {
      "address": "Av. Recife c/ Rua Jean Emile Favre",
      "neighborhood": "Areias",
      "city": "Recife - PE",
      "lat": -8.1012,
      "lng": -34.935
    },
    "budget": {
      "estimated": 85200000,
      "spent": 34080000,
      "finalCost": null
    },
    "schedule": {
      "plannedStart": "2024-04-10",
      "plannedEnd": "2027-04-30",
      "actualStart": "2024-04-20",
      "actualEnd": null,
      "inaugurationDate": null
    },
    "contract": {
      "entity": "Prefeitura do Recife - Secretaria de Saneamento (SANERECIFE)",
      "contractor": "HidroRecife Engenharia Ltda",
      "contractNumber": "CT-2024/0052-SAN",
      "supervisor": "Eng. Roberto Figueiredo (CREA 031852-PE)",
      "transparencyUrl": "https://transparencia.recife.pe.gov.br"
    },
    "progress": {
      "physicalPercent": 40,
      "plannedPercent": 45,
      "financialPercent": 40.0
    },
    "impact": "Eliminação definitiva dos alagamentos históricos na Av. Recife e proteção de mais de 80.000 moradores dos bairros de Areias, Ibura e Imbiribeira.",
    "stoppageDetails": null,
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1590486803833-1c5dc8ddd4c8?auto=format&fit=crop&w=1000&q=80",
        "caption": "Escavação da bacia de retenção e cravação de estacas-prancha",
        "date": "2026-08-14"
      }
    ],
    "documents": [
      {
        "name": "Licença Ambiental de Instalação CPRH nº 044/2024.pdf",
        "size": "3.5 MB",
        "date": "2024-03-10"
      }
    ],
    "timeline": [
      {
        "date": "20/04/2024",
        "title": "Ordem de Serviço",
        "desc": "Mobilização das dragas no leito do Rio Tejipió."
      },
      {
        "date": "10/06/2025",
        "title": "Dragagem do Trecho Areias",
        "desc": "Retirada de 120 mil m³ de sedimentos."
      }
    ]
  },
  {
    "id": "REC-004/25",
    "title": "Construção do Novo Hospital da Criança do Recife",
    "type": "Pública",
    "category": "Saúde",
    "status": "planejamento",
    "description": "Hospital pediátrico de referência com 140 leitos de enfermaria, 30 leitos de UTI, centro cirúrgico infantil e urgência 24 horas.",
    "location": {
      "address": "Av. Recife, 3500",
      "neighborhood": "Caçote",
      "city": "Recife - PE",
      "lat": -8.089,
      "lng": -34.921
    },
    "budget": {
      "estimated": 125000000,
      "spent": 0,
      "finalCost": null
    },
    "schedule": {
      "plannedStart": "2026-11-15",
      "plannedEnd": "2028-10-30",
      "actualStart": null,
      "actualEnd": null,
      "inaugurationDate": null
    },
    "contract": {
      "entity": "Prefeitura do Recife - Secretaria de Saúde",
      "contractor": "Fase de Julgamento de Recursos da Concorrência",
      "contractNumber": "CONC-2025/0012-SESAU",
      "supervisor": "Comissão Especial de Licitação - PCR",
      "transparencyUrl": "https://transparencia.recife.pe.gov.br"
    },
    "progress": {
      "physicalPercent": 0,
      "plannedPercent": 0,
      "financialPercent": 0.0
    },
    "impact": "Ampliação inédita da assistência hospitalar pediátrica de alta complexidade na Região Metropolitana do Recife.",
    "stoppageDetails": null,
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?auto=format&fit=crop&w=1000&q=80",
        "caption": "Maquete 3D do Novo Hospital da Criança do Recife",
        "date": "2026-02-10"
      }
    ],
    "documents": [
      {
        "name": "Estudo de Viabilidade Técnica e Econômica (EVTE).pdf",
        "size": "19.4 MB",
        "date": "2025-08-01"
      },
      {
        "name": "Edital Concorrência Eletrônica nº 012/2025.pdf",
        "size": "12.8 MB",
        "date": "2025-11-15"
      }
    ],
    "timeline": [
      {
        "date": "15/11/2025",
        "title": "Abertura do Edital",
        "desc": "Publicação no Diário Oficial do Município do Recife."
      }
    ]
  },
  {
    "id": "REC-005/23",
    "title": "Contenção Definitiva de Encosta e Geotêxtil no Córrego da Areia",
    "type": "Pública",
    "category": "Habitação",
    "status": "concluida",
    "description": "Estabilização de maciço de encosta com aplicação de tela argamassada, drenagem de crista e degraus de amortecimento para eliminar risco R4 de deslizamento.",
    "location": {
      "address": "Rua do Córrego da Areia, s/n",
      "neighborhood": "Nova Descoberta",
      "city": "Recife - PE",
      "lat": -8.0175,
      "lng": -34.912
    },
    "budget": {
      "estimated": 14800000,
      "spent": 14800000,
      "finalCost": 14650000
    },
    "schedule": {
      "plannedStart": "2023-05-15",
      "plannedEnd": "2024-03-30",
      "actualStart": "2023-05-20",
      "actualEnd": "2024-03-15",
      "inaugurationDate": "2024-03-22"
    },
    "contract": {
      "entity": "Prefeitura do Recife - Autarquia de Urbanização (URB)",
      "contractor": "Geotecnia Nordeste S/A",
      "contractNumber": "CT-2023/0074-URB",
      "supervisor": "Eng. Carlos Eduardo Paiva (CREA 040192-PE)",
      "transparencyUrl": "https://transparencia.recife.pe.gov.br"
    },
    "progress": {
      "physicalPercent": 100,
      "plannedPercent": 100,
      "financialPercent": 100.0
    },
    "impact": "Segurança total contra deslizamentos em períodos chuvosos para 420 famílias da comunidade do Córrego da Areia.",
    "stoppageDetails": null,
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1541888946425-d0fbb18626c9?auto=format&fit=crop&w=1000&q=80",
        "caption": "Muro de contenção e tela argamassada com drenagem pluvial concluída",
        "date": "2024-03-20"
      }
    ],
    "documents": [
      {
        "name": "Laudo Pericial de Estabilidade Geotécnica.pdf",
        "size": "5.3 MB",
        "date": "2024-03-18"
      }
    ],
    "timeline": [
      {
        "date": "20/05/2023",
        "title": "Início da Limpeza da Encosta",
        "desc": "Terraplanagem e cravação de grampos."
      },
      {
        "date": "22/03/2024",
        "title": "Entrega Definitiva",
        "desc": "Inspeção e liberação pela Defesa Civil do Recife."
      }
    ]
  },
  {
    "id": "REC-006/24",
    "title": "Requalificação Urbanística e Ciclovia da Avenida Agamenon Magalhães",
    "type": "Pública",
    "category": "Mobilidade Urbana",
    "status": "parada",
    "description": "Implantação de pista de caminhada no canteiro central, alargamento do canal, nova pavimentação asfáltica e paisagismo arbóreo no principal corredor viário da capital.",
    "location": {
      "address": "Av. Agamenon Magalhães c/ Rua Paissandu",
      "neighborhood": "Derby",
      "city": "Recife - PE",
      "lat": -8.055,
      "lng": -34.896
    },
    "budget": {
      "estimated": 28400000,
      "spent": 7100000,
      "finalCost": null
    },
    "schedule": {
      "plannedStart": "2024-02-10",
      "plannedEnd": "2025-08-30",
      "actualStart": "2024-02-25",
      "actualEnd": null,
      "inaugurationDate": null
    },
    "contract": {
      "entity": "Prefeitura do Recife - EMLURB",
      "contractor": "Inovatec Obras Urbanas Ltda",
      "contractNumber": "CT-2024/0029-EMLURB",
      "supervisor": "Eng. Marcos Túlio Siqueira (CREA 036814-PE)",
      "transparencyUrl": "https://transparencia.recife.pe.gov.br"
    },
    "progress": {
      "physicalPercent": 25,
      "plannedPercent": 85,
      "financialPercent": 25.0
    },
    "impact": "Mobilidade ativa e conforto térmico para mais de 100.000 passageiros e pedestres que circulam diariamente pelo corredor.",
    "stoppageDetails": {
      "reason": "Interferência não mapeada com rede adutora principal da Compesa e necessidade de revisão dos projetos elétricos da Neoenergia.",
      "stoppedDate": "2025-06-12",
      "correctiveAction": "Assinatura de termo de cooperação técnica com a Compesa para remanejamento da tubulação e retomada das obras civis.",
      "expectedResumeDate": "2027-01-15"
    },
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1000&q=80",
        "caption": "Trecho isolado com canteiro protegido para remanejamento de tubulação",
        "date": "2025-07-02"
      }
    ],
    "documents": [
      {
        "name": "Ofício nº 412/2025 - Notificação de Paralisação Técnica.pdf",
        "size": "2.1 MB",
        "date": "2025-06-15"
      }
    ],
    "timeline": [
      {
        "date": "25/02/2024",
        "title": "Início da Frente de Obras",
        "desc": "Demolições no canteiro central do Derby."
      },
      {
        "date": "12/06/2025",
        "title": "Suspensão Cautelar",
        "desc": "Identificação de adutora de alta pressão sob o leito."
      }
    ]
  },
  {
    "id": "JAB-001/24",
    "title": "Engorda e Requalificação da Faixa de Areia da Orla de Piedade e Candeias",
    "type": "Pública",
    "category": "Lazer & Urbanismo",
    "status": "concluida",
    "description": "Engorda costeira com dragagem de 1,2 milhão de m³ de areia marinha para reconstituição da praia ao longo de 5,8 km de litoral.",
    "location": {
      "address": "Av. Bernardo Vieira de Melo, 1400",
      "neighborhood": "Piedade",
      "city": "Jaboatão dos Guararapes - PE",
      "lat": -8.172,
      "lng": -35.002
    },
    "budget": {
      "estimated": 68000000,
      "spent": 68000000,
      "finalCost": 67850000
    },
    "schedule": {
      "plannedStart": "2023-08-01",
      "plannedEnd": "2024-05-30",
      "actualStart": "2023-08-15",
      "actualEnd": "2024-05-20",
      "inaugurationDate": "2024-06-05"
    },
    "contract": {
      "entity": "Prefeitura de Jaboatão dos Guararapes - SEINFRA",
      "contractor": "DTA Engenharia Portuária e Costeira",
      "contractNumber": "CT-2023/0045-JAB",
      "supervisor": "Eng. Flávio Vasconcelos (CREA 032489-PE)",
      "transparencyUrl": "https://portaldatransparencia.jaboatao.pe.gov.br/recursos-humanos/folhaservidor"
    },
    "progress": {
      "physicalPercent": 100,
      "plannedPercent": 100,
      "financialPercent": 100.0
    },
    "impact": "Contenção do avanço do mar, proteção de edifícios e revitalização turística do litoral sul da RMR.",
    "stoppageDetails": null,
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1000&q=80",
        "caption": "Faixa de areia ampliada para 40 metros em Piedade",
        "date": "2024-06-10"
      }
    ],
    "documents": [
      {
        "name": "Relatório de Monitoramento Costeiro Pós-Obra.pdf",
        "size": "8.7 MB",
        "date": "2024-07-01"
      }
    ],
    "timeline": [
      {
        "date": "15/08/2023",
        "title": "Chegada da Draga Holandesa",
        "desc": "Início da injeção de areia na praia."
      },
      {
        "date": "05/06/2024",
        "title": "Entrega Oficial",
        "desc": "Liberação da faixa de areia ampliada."
      }
    ]
  },
  {
    "id": "JAB-002/24",
    "title": "Implantação da Nova Policlínica Municipal da Mulher e da Criança - Prazeres",
    "type": "Pública",
    "category": "Saúde",
    "status": "andamento",
    "description": "Construção de centro integrado de especialidades médicas com mamografia digital, ultrassonografia 4D, pediatria e centro obstétrico ambulatorial.",
    "location": {
      "address": "Av. Barreto de Menezes, 820",
      "neighborhood": "Prazeres",
      "city": "Jaboatão dos Guararapes - PE",
      "lat": -8.156,
      "lng": -35.011
    },
    "budget": {
      "estimated": 21500000,
      "spent": 14620000,
      "finalCost": null
    },
    "schedule": {
      "plannedStart": "2024-03-01",
      "plannedEnd": "2026-11-30",
      "actualStart": "2024-03-15",
      "actualEnd": null,
      "inaugurationDate": null
    },
    "contract": {
      "entity": "Prefeitura de Jaboatão dos Guararapes - Secretaria de Saúde e Obras",
      "contractor": "Metropolitana Engenharia Civil",
      "contractNumber": "CT-2024/0022-JAB",
      "supervisor": "Engª. Juliana Queiroz (CREA 039120-PE)",
      "transparencyUrl": "https://portaldatransparencia.jaboatao.pe.gov.br/recursos-humanos/folhaservidor"
    },
    "progress": {
      "physicalPercent": 68,
      "plannedPercent": 70,
      "financialPercent": 68.0
    },
    "impact": "Capacidade para 12.000 atendimentos especializados por mês para a população de Jaboatão Centro e Prazeres.",
    "stoppageDetails": null,
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?auto=format&fit=crop&w=1000&q=80",
        "caption": "Instalação da fachada ventilada e rede de gases medicinais",
        "date": "2026-09-12"
      }
    ],
    "documents": [
      {
        "name": "Alvará Sanitário de Construção APEVS nº 09/2024.pdf",
        "size": "3.1 MB",
        "date": "2024-02-28"
      }
    ],
    "timeline": [
      {
        "date": "15/03/2024",
        "title": "Início da Alvenaria",
        "desc": "Estrutura de concreto armado de 3 pavimentos."
      }
    ]
  },
  {
    "id": "JAB-003/24",
    "title": "Macrodrenagem e Pavimentação Asfáltica da Estrada da Batalha e Muribeca",
    "type": "Pública",
    "category": "Mobilidade Urbana",
    "status": "andamento",
    "description": "Implantação de galerias de concreto armado para combate a inundações, recapeamento asfáltico em CBUQ e calçadas acessíveis ao longo de 6,2 km.",
    "location": {
      "address": "Estrada da Batalha, km 4",
      "neighborhood": "Muribeca",
      "city": "Jaboatão dos Guararapes - PE",
      "lat": -8.169,
      "lng": -35.028
    },
    "budget": {
      "estimated": 42000000,
      "spent": 23100000,
      "finalCost": null
    },
    "schedule": {
      "plannedStart": "2024-05-10",
      "plannedEnd": "2026-12-15",
      "actualStart": "2024-05-25",
      "actualEnd": null,
      "inaugurationDate": null
    },
    "contract": {
      "entity": "Prefeitura de Jaboatão dos Guararapes - SEINFRA",
      "contractor": "Terraço Pavimentações e Obras",
      "contractNumber": "CT-2024/0049-JAB",
      "supervisor": "Eng. Renato Alencar (CREA 035771-PE)",
      "transparencyUrl": "https://portaldatransparencia.jaboatao.pe.gov.br/recursos-humanos/folhaservidor"
    },
    "progress": {
      "physicalPercent": 55,
      "plannedPercent": 60,
      "financialPercent": 55.0
    },
    "impact": "Fim dos bloqueios viários por enxurradas e fluidez para o polo industrial e logístico de Muribeca.",
    "stoppageDetails": null,
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1545459720-aac8509eb02c?auto=format&fit=crop&w=1000&q=80",
        "caption": "Colocação de aduelas pré-moldadas de 2x2 metros",
        "date": "2026-08-20"
      }
    ],
    "documents": [
      {
        "name": "Projeto Executivo de Drenagem Pluvial.pdf",
        "size": "11.2 MB",
        "date": "2024-04-10"
      }
    ],
    "timeline": [
      {
        "date": "25/05/2024",
        "title": "Início da Escavação",
        "desc": "Interdição parcial da faixa sul."
      }
    ]
  },
  {
    "id": "JAB-004/23",
    "title": "Estabilização e Solo Grampeado nas Encostas de Monte Verde e Curado IV",
    "type": "Pública",
    "category": "Habitação",
    "status": "concluida",
    "description": "Execução de 18.000 m² de solo grampeado com concreto projetado, drenos sub-horizontais profundos e muretas de crista.",
    "location": {
      "address": "Rua Vale das Pedras, s/n",
      "neighborhood": "Monte Verde",
      "city": "Jaboatão dos Guararapes - PE",
      "lat": -8.134,
      "lng": -34.985
    },
    "budget": {
      "estimated": 31200000,
      "spent": 31200000,
      "finalCost": 30980000
    },
    "schedule": {
      "plannedStart": "2023-06-01",
      "plannedEnd": "2024-04-15",
      "actualStart": "2023-06-10",
      "actualEnd": "2024-04-10",
      "inaugurationDate": "2024-04-18"
    },
    "contract": {
      "entity": "Prefeitura de Jaboatão dos Guararapes - Defesa Civil / SEINFRA",
      "contractor": "Técnica de Fundações & Geotécnica Ltda",
      "contractNumber": "CT-2023/0061-JAB",
      "supervisor": "Eng. Cláudio Silveira (CREA 029381-PE)",
      "transparencyUrl": "https://portaldatransparencia.jaboatao.pe.gov.br/recursos-humanos/folhaservidor"
    },
    "progress": {
      "physicalPercent": 100,
      "plannedPercent": 100,
      "financialPercent": 100.0
    },
    "impact": "Proteção definitiva para mais de 1.800 moradores em área anteriormente classificada com altíssimo risco geotécnico.",
    "stoppageDetails": null,
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1541888946425-d0fbb18626c9?auto=format&fit=crop&w=1000&q=80",
        "caption": "Maciço estabilizado com concreto projetado e escadarias drenantes",
        "date": "2024-04-12"
      }
    ],
    "documents": [
      {
        "name": "Certificado de Desinterdição Defesa Civil.pdf",
        "size": "2.4 MB",
        "date": "2024-04-15"
      }
    ],
    "timeline": [
      {
        "date": "10/06/2023",
        "title": "Início das Perfurações",
        "desc": "Instalação de 1.400 tirantes de aço."
      },
      {
        "date": "18/04/2024",
        "title": "Entrega Definitiva",
        "desc": "Comunidade liberada com segurança total."
      }
    ]
  },
  {
    "id": "OLI-001/24",
    "title": "Requalificação Urbana e Iluminação Histórica LED do Sítio Histórico e Alto da Sé",
    "type": "Pública",
    "category": "Lazer & Urbanismo",
    "status": "concluida",
    "description": "Embutimento de fiação aérea, restauro do calçamento em pedras pés-de-moleque, instalação de luminárias coloniais de LED e sinalização turística bilíngue.",
    "location": {
      "address": "Rua Bispo Coutinho c/ Largo da Sé",
      "neighborhood": "Sítio Histórico",
      "city": "Olinda - PE",
      "lat": -8.0035,
      "lng": -34.851
    },
    "budget": {
      "estimated": 16500000,
      "spent": 16500000,
      "finalCost": 16350000
    },
    "schedule": {
      "plannedStart": "2023-09-01",
      "plannedEnd": "2024-08-30",
      "actualStart": "2023-09-10",
      "actualEnd": "2024-08-20",
      "inaugurationDate": "2024-08-25"
    },
    "contract": {
      "entity": "Prefeitura de Olinda - Secretaria de Patrimônio e Infraestrutura",
      "contractor": "Restauro & Engenharia Patrimonial",
      "contractNumber": "CT-2023/0079-OLI",
      "supervisor": "Arqª. Cecília Valença (CAU A44910-PE)",
      "transparencyUrl": "https://portaldatransparencia.gov.br/localidades/2609600-olinda"
    },
    "progress": {
      "physicalPercent": 100,
      "plannedPercent": 100,
      "financialPercent": 100.0
    },
    "impact": "Valorização do patrimônio mundial da UNESCO e conforto visual para 1,5 milhão de turistas anuais.",
    "stoppageDetails": null,
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1519331379826-f10be5486c6f?auto=format&fit=crop&w=1000&q=80",
        "caption": "Iluminação colonial cênica no Alto da Sé com vista para o Recife",
        "date": "2024-08-26"
      }
    ],
    "documents": [
      {
        "name": "Aprovação Técnica IPHAN nº 140/2023.pdf",
        "size": "4.2 MB",
        "date": "2023-08-15"
      }
    ],
    "timeline": [
      {
        "date": "10/09/2023",
        "title": "Início do Embutimento",
        "desc": "Canalização de cabos elétricos e fibra óptica."
      },
      {
        "date": "25/08/2024",
        "title": "Cerimônia de Inauguração",
        "desc": "Acendimento da nova iluminação artística."
      }
    ]
  },
  {
    "id": "OLI-002/24",
    "title": "Revestimento e Macrodrenagem do Canal Bultrins-Fragoso (Trecho PE-15)",
    "type": "Pública",
    "category": "Saneamento",
    "status": "andamento",
    "description": "Revestimento em concreto armado das margens do Rio Fragoso, construção de via marginal e pontilhões para escoamento pluvial.",
    "location": {
      "address": "Rodovia PE-15 c/ Canal dos Bultrins",
      "neighborhood": "Bultrins",
      "city": "Olinda - PE",
      "lat": -7.994,
      "lng": -34.848
    },
    "budget": {
      "estimated": 52000000,
      "spent": 33800000,
      "finalCost": null
    },
    "schedule": {
      "plannedStart": "2024-01-20",
      "plannedEnd": "2026-12-10",
      "actualStart": "2024-02-05",
      "actualEnd": null,
      "inaugurationDate": null
    },
    "contract": {
      "entity": "Prefeitura de Olinda / Governo de PE (CEHAB)",
      "contractor": "Consórcio Fragoso Sustentável",
      "contractNumber": "CT-2024/0011-CEHAB",
      "supervisor": "Eng. Gilberto Mendes (CREA 027150-PE)",
      "transparencyUrl": "https://portaldatransparencia.gov.br/localidades/2609600-olinda"
    },
    "progress": {
      "physicalPercent": 65,
      "plannedPercent": 68,
      "financialPercent": 65.0
    },
    "impact": "Proteção definitiva contra enchentes para mais de 65.000 moradores de Bultrins, Bairro Novo e Casa Caiada.",
    "stoppageDetails": null,
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1590486803833-1c5dc8ddd4c8?auto=format&fit=crop&w=1000&q=80",
        "caption": "Concretagem da calha principal do canal e contenção lateral",
        "date": "2026-09-05"
      }
    ],
    "documents": [
      {
        "name": "Licença Ambiental CPRH Fragoso.pdf",
        "size": "6.1 MB",
        "date": "2024-01-10"
      }
    ],
    "timeline": [
      {
        "date": "05/02/2024",
        "title": "Mobilização das Máquinas",
        "desc": "Desvio provisório do leito do rio."
      }
    ]
  },
  {
    "id": "OLI-003/24",
    "title": "Duplicação e Ciclovia da Avenida Presidente Kennedy - Peixinhos",
    "type": "Pública",
    "category": "Mobilidade Urbana",
    "status": "andamento",
    "description": "Transformação completa do corredor viário com implantação de pista central exclusiva de ônibus, ciclovia bidirecional e novo sistema de drenagem.",
    "location": {
      "address": "Av. Presidente Kennedy, 1800",
      "neighborhood": "Peixinhos",
      "city": "Olinda - PE",
      "lat": -8.019,
      "lng": -34.869
    },
    "budget": {
      "estimated": 24700000,
      "spent": 18525000,
      "finalCost": null
    },
    "schedule": {
      "plannedStart": "2024-03-01",
      "plannedEnd": "2026-11-20",
      "actualStart": "2024-03-15",
      "actualEnd": null,
      "inaugurationDate": null
    },
    "contract": {
      "entity": "Prefeitura de Olinda - SEINFRA",
      "contractor": "Construções do Nordeste Eireli",
      "contractNumber": "CT-2024/0034-OLI",
      "supervisor": "Eng. Álvaro Noblat (CREA 038902-PE)",
      "transparencyUrl": "https://portaldatransparencia.gov.br/localidades/2609600-olinda"
    },
    "progress": {
      "physicalPercent": 75,
      "plannedPercent": 80,
      "financialPercent": 75.0
    },
    "impact": "Fim do estrangulamento de trânsito em Peixinhos e revitalização do comércio de bairro ao longo de 4,5 km.",
    "stoppageDetails": null,
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1545459720-aac8509eb02c?auto=format&fit=crop&w=1000&q=80",
        "caption": "Asfaltamento e pintura da ciclofaixa vermelha na Av. Kennedy",
        "date": "2026-09-18"
      }
    ],
    "documents": [
      {
        "name": "Boletim de Fiscalização de Tráfego CTTU/Olinda.pdf",
        "size": "2.8 MB",
        "date": "2026-08-30"
      }
    ],
    "timeline": [
      {
        "date": "15/03/2024",
        "title": "Início da Pavimentação",
        "desc": "Fresagem do pavimento antigo."
      }
    ]
  },
  {
    "id": "OLI-004/25",
    "title": "Construção da Policlínica da Mulher e da Criança de Rio Doce",
    "type": "Pública",
    "category": "Saúde",
    "status": "planejamento",
    "description": "Edificação em 2 pavimentos com consultórios de ginecologia, pré-natal de alto risco, brinquedoteca terapêutica e exames de imagem.",
    "location": {
      "address": "Av. Nápoles, s/n",
      "neighborhood": "Rio Doce",
      "city": "Olinda - PE",
      "lat": -7.982,
      "lng": -34.836
    },
    "budget": {
      "estimated": 18900000,
      "spent": 0,
      "finalCost": null
    },
    "schedule": {
      "plannedStart": "2026-12-01",
      "plannedEnd": "2028-06-30",
      "actualStart": null,
      "actualEnd": null,
      "inaugurationDate": null
    },
    "contract": {
      "entity": "Prefeitura de Olinda - Secretaria de Saúde",
      "contractor": "Fase de Publicação de Edital",
      "contractNumber": "CONC-2025/0005-SMS",
      "supervisor": "Diretoria de Obras da Saúde",
      "transparencyUrl": "https://portaldatransparencia.gov.br/localidades/2609600-olinda"
    },
    "progress": {
      "physicalPercent": 0,
      "plannedPercent": 0,
      "financialPercent": 0.0
    },
    "impact": "Descentralização do atendimento médico materno-infantil para mais de 50.000 famílias de Rio Doce e Jardim Atlântico.",
    "stoppageDetails": null,
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?auto=format&fit=crop&w=1000&q=80",
        "caption": "Perspectiva arquitetônica da nova Policlínica de Rio Doce",
        "date": "2026-03-01"
      }
    ],
    "documents": [
      {
        "name": "Termo de Referência Projeto Básico.pdf",
        "size": "7.4 MB",
        "date": "2026-02-15"
      }
    ],
    "timeline": [
      {
        "date": "15/02/2026",
        "title": "Aprovação do Projeto Arquitetônico",
        "desc": "Vistoria da Vigilância Sanitária estadual."
      }
    ]
  },
  {
    "id": "CAR-001/24",
    "title": "Complexo Hospitalar e Maternidade Municipal Santa Dulce dos Pobres",
    "type": "Pública",
    "category": "Saúde",
    "status": "andamento",
    "description": "Hospital e maternidade com 120 leitos obstétricos, centro cirúrgico humanizado, UTI Neonatal com 20 incubadoras e banco de leite humano.",
    "location": {
      "address": "Av. José Pinheiro dos Santos, 1200",
      "neighborhood": "Maurício de Nassau",
      "city": "Caruaru - PE",
      "lat": -8.271,
      "lng": -35.968
    },
    "budget": {
      "estimated": 74000000,
      "spent": 51800000,
      "finalCost": null
    },
    "schedule": {
      "plannedStart": "2024-02-01",
      "plannedEnd": "2026-12-15",
      "actualStart": "2024-02-20",
      "actualEnd": null,
      "inaugurationDate": null
    },
    "contract": {
      "entity": "Prefeitura de Caruaru - Secretaria de Infraestrutura Urbana e Obras",
      "contractor": "Agreste Construtora e Projetos Ltda",
      "contractNumber": "CT-2024/0017-CAR",
      "supervisor": "Eng. José Ailton Bezerra (CREA 033104-PE)",
      "transparencyUrl": "https://caruaru.pe.gov.br/portal-da-transparencia/"
    },
    "progress": {
      "physicalPercent": 70,
      "plannedPercent": 75,
      "financialPercent": 70.0
    },
    "impact": "Referência de partos humanizados e medicina neonatal para 32 municípios do Agreste Central pernambucano.",
    "stoppageDetails": null,
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?auto=format&fit=crop&w=1000&q=80",
        "caption": "Instalação do bloco cirúrgico e revestimento das salas de UTI neonatal",
        "date": "2026-09-08"
      }
    ],
    "documents": [
      {
        "name": "Boletim de Fiscalização de Engenharia Hospitalar.pdf",
        "size": "6.8 MB",
        "date": "2026-09-01"
      }
    ],
    "timeline": [
      {
        "date": "20/02/2024",
        "title": "Lançamento da Pedra Fundamental",
        "desc": "Início da terraplanagem e estaqueamento."
      }
    ]
  },
  {
    "id": "CAR-002/24",
    "title": "Parque Linear Via Parque Caruaru - Trecho 3 (Rendeiras ao Cedro)",
    "type": "Pública",
    "category": "Lazer & Urbanismo",
    "status": "concluida",
    "description": "Extensão do parque linear na antiga via férrea desativada, com 4 km de ciclovia pavimentada, iluminação fotovoltaica, quiosques e academia da saúde.",
    "location": {
      "address": "Av. Major João Coelho, s/n",
      "neighborhood": "Rendeiras",
      "city": "Caruaru - PE",
      "lat": -8.288,
      "lng": -35.959
    },
    "budget": {
      "estimated": 19800000,
      "spent": 19800000,
      "finalCost": 19680000
    },
    "schedule": {
      "plannedStart": "2023-10-01",
      "plannedEnd": "2024-08-15",
      "actualStart": "2023-10-10",
      "actualEnd": "2024-08-10",
      "inaugurationDate": "2024-08-18"
    },
    "contract": {
      "entity": "Prefeitura de Caruaru - SEINFRA",
      "contractor": "Verde Vale Paisagismo e Pavimentação",
      "contractNumber": "CT-2023/0088-CAR",
      "supervisor": "Engª. Luana Tenório (CREA 039845-PE)",
      "transparencyUrl": "https://caruaru.pe.gov.br/portal-da-transparencia/"
    },
    "progress": {
      "physicalPercent": 100,
      "plannedPercent": 100,
      "financialPercent": 100.0
    },
    "impact": "Mobilidade urbana sustentável e espaço de convivência que conecta 7 bairros populosos de Caruaru.",
    "stoppageDetails": null,
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1519331379826-f10be5486c6f?auto=format&fit=crop&w=1000&q=80",
        "caption": "Pista de caminhada e ciclovia com paisagismo no trecho Rendeiras",
        "date": "2024-08-20"
      }
    ],
    "documents": [
      {
        "name": "Termo de Homologação Final da Obra.pdf",
        "size": "3.9 MB",
        "date": "2024-08-12"
      }
    ],
    "timeline": [
      {
        "date": "10/10/2023",
        "title": "Início da Remoção dos Trilhos",
        "desc": "Tratamento do leito ferroviário."
      },
      {
        "date": "18/08/2024",
        "title": "Inauguração Popular",
        "desc": "Passeio ciclístico inaugural com 2.000 pessoas."
      }
    ]
  },
  {
    "id": "CAR-003/24",
    "title": "Duplicação do Eixo Viário de Acesso ao Polo Caruaru e Feira da Sulanca",
    "type": "Pública",
    "category": "Mobilidade Urbana",
    "status": "andamento",
    "description": "Duplicação de 5,4 km com 4 faixas de tráfego, viaduto de transposição da ferrovia e iluminação LED para suporte ao turismo de confecções.",
    "location": {
      "address": "Rodovia BR-104 / Eixo Sulanca",
      "neighborhood": "Nova Caruaru",
      "city": "Caruaru - PE",
      "lat": -8.295,
      "lng": -35.985
    },
    "budget": {
      "estimated": 46500000,
      "spent": 28830000,
      "finalCost": null
    },
    "schedule": {
      "plannedStart": "2024-04-10",
      "plannedEnd": "2026-11-30",
      "actualStart": "2024-04-25",
      "actualEnd": null,
      "inaugurationDate": null
    },
    "contract": {
      "entity": "Prefeitura de Caruaru - SEINFRA",
      "contractor": "Capibaribe Obras Rodoviárias",
      "contractNumber": "CT-2024/0039-CAR",
      "supervisor": "Eng. Fernando Dias (CREA 036128-PE)",
      "transparencyUrl": "https://caruaru.pe.gov.br/portal-da-transparencia/"
    },
    "progress": {
      "physicalPercent": 62,
      "plannedPercent": 65,
      "financialPercent": 62.0
    },
    "impact": "Eliminação de congestionamentos nos dias de feira, beneficiando mais de 50.000 comerciantes e sacoleiros semanais.",
    "stoppageDetails": null,
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1545459720-aac8509eb02c?auto=format&fit=crop&w=1000&q=80",
        "caption": "Pavimentação asfáltica e pilares do viaduto em execução",
        "date": "2026-09-02"
      }
    ],
    "documents": [
      {
        "name": "Licença Ambiental CPRH Rodovia.pdf",
        "size": "4.5 MB",
        "date": "2024-03-25"
      }
    ],
    "timeline": [
      {
        "date": "25/04/2024",
        "title": "Terraplanagem Geral",
        "desc": "Início da terraplanagem das pistas marginais."
      }
    ]
  },
  {
    "id": "CAR-004/25",
    "title": "Reestruturação e Novo Pavilhão de Artesanato do Alto do Moura",
    "type": "Pública",
    "category": "Educação",
    "status": "planejamento",
    "description": "Centro cultural, salas de oficinas de barro estilo Mestre Vitalino, auditório para 250 pessoas e praça de alimentação regional.",
    "location": {
      "address": "Rua Mestre Vitalino, 150",
      "neighborhood": "Alto do Moura",
      "city": "Caruaru - PE",
      "lat": -8.312,
      "lng": -36.009
    },
    "budget": {
      "estimated": 12400000,
      "spent": 0,
      "finalCost": null
    },
    "schedule": {
      "plannedStart": "2026-11-20",
      "plannedEnd": "2027-12-15",
      "actualStart": null,
      "actualEnd": null,
      "inaugurationDate": null
    },
    "contract": {
      "entity": "Prefeitura de Caruaru - Fundação de Cultura e Obras",
      "contractor": "Fase de Habilitação de Propostas Técnicas",
      "contractNumber": "CONC-2025/0009-FCC",
      "supervisor": "Diretoria de Patrimônio Histórico",
      "transparencyUrl": "https://caruaru.pe.gov.br/portal-da-transparencia/"
    },
    "progress": {
      "physicalPercent": 0,
      "plannedPercent": 0,
      "financialPercent": 0.0
    },
    "impact": "Preservação e transmissão da arte figurativa do barro para as novas gerações no maior centro de artes figurativas das Américas.",
    "stoppageDetails": null,
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1541888946425-d0fbb18626c9?auto=format&fit=crop&w=1000&q=80",
        "caption": "Projeto de arquitetura bioclimática para o Alto do Moura",
        "date": "2026-01-20"
      }
    ],
    "documents": [
      {
        "name": "Edital Concorrência nº 009/2025.pdf",
        "size": "8.3 MB",
        "date": "2025-10-10"
      }
    ],
    "timeline": [
      {
        "date": "10/10/2025",
        "title": "Audiência Pública com Artesãos",
        "desc": "Definição participativa do programa arquitetônico."
      }
    ]
  },
  {
    "id": "PET-001/24",
    "title": "Duplicação da Avenida Honorato Viana e Viaduto da Integração Sertaneja",
    "type": "Pública",
    "category": "Mobilidade Urbana",
    "status": "concluida",
    "description": "Duplicação total de 4,8 km com ciclovia, rotatórias modernas, viaduto de acesso aos bairros da Zona Oeste e moderna iluminação LED.",
    "location": {
      "address": "Av. Honorato Viana, s/n",
      "neighborhood": "Gercino Coelho",
      "city": "Petrolina - PE",
      "lat": -9.384,
      "lng": -40.498
    },
    "budget": {
      "estimated": 58000000,
      "spent": 58000000,
      "finalCost": 57900000
    },
    "schedule": {
      "plannedStart": "2023-05-01",
      "plannedEnd": "2024-09-30",
      "actualStart": "2023-05-15",
      "actualEnd": "2024-09-20",
      "inaugurationDate": "2024-09-25"
    },
    "contract": {
      "entity": "Prefeitura de Petrolina - Secretaria de Infraestrutura e Mobilidade",
      "contractor": "Sertão Forte Engenharia Rodoviária",
      "contractNumber": "CT-2023/0055-PET",
      "supervisor": "Eng. Raimundo Nonato Castro (CREA 026880-PE)",
      "transparencyUrl": "https://petrolina.pe.gov.br/portal-da-transparencia/"
    },
    "progress": {
      "physicalPercent": 100,
      "plannedPercent": 100,
      "financialPercent": 100.0
    },
    "impact": "Agilidade no tráfego de mais de 35.000 veículos diários e redução drástica de acidentes na principal entrada da cidade.",
    "stoppageDetails": null,
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1545459720-aac8509eb02c?auto=format&fit=crop&w=1000&q=80",
        "caption": "Avenida Honorato Viana duplicada com viaduto liberado",
        "date": "2024-09-28"
      }
    ],
    "documents": [
      {
        "name": "Termo de Recebimento Definitivo da Duplicação.pdf",
        "size": "4.1 MB",
        "date": "2024-09-22"
      }
    ],
    "timeline": [
      {
        "date": "15/05/2023",
        "title": "Ordem de Serviço",
        "desc": "Mobilização de máquinas pesadas de terraplanagem."
      },
      {
        "date": "25/09/2024",
        "title": "Inauguração Solene",
        "desc": "Entrega com presença da comunidade local."
      }
    ]
  },
  {
    "id": "PET-002/24",
    "title": "Construção do Parque Fluvial e Requalificação da Orla 3 no Rio São Francisco",
    "type": "Pública",
    "category": "Lazer & Urbanismo",
    "status": "andamento",
    "description": "Revitalização da margem do Velho Chico com mirante panorâmico, pista de caminhada em piso drenante, quadras de beach tennis e polo gastronômico.",
    "location": {
      "address": "Av. Cardoso de Sá, Orla 3",
      "neighborhood": "Centro / Orla",
      "city": "Petrolina - PE",
      "lat": -9.401,
      "lng": -40.512
    },
    "budget": {
      "estimated": 33400000,
      "spent": 23380000,
      "finalCost": null
    },
    "schedule": {
      "plannedStart": "2024-03-01",
      "plannedEnd": "2026-12-20",
      "actualStart": "2024-03-15",
      "actualEnd": null,
      "inaugurationDate": null
    },
    "contract": {
      "entity": "Prefeitura de Petrolina - SEDURBS",
      "contractor": "Ribeirinha Projetos e Urbanismo",
      "contractNumber": "CT-2024/0028-PET",
      "supervisor": "Engª. Natália Barreto (CREA 037901-PE)",
      "transparencyUrl": "https://petrolina.pe.gov.br/portal-da-transparencia/"
    },
    "progress": {
      "physicalPercent": 70,
      "plannedPercent": 75,
      "financialPercent": 70.0
    },
    "impact": "Estímulo ao turismo no Vale do São Francisco e promoção da qualidade de vida com contemplação ambiental do rio.",
    "stoppageDetails": null,
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1000&q=80",
        "caption": "Construção do deque panorâmico de madeira sustentável na Orla 3",
        "date": "2026-09-02"
      }
    ],
    "documents": [
      {
        "name": "Outorga ANA e Licença Ambiental CPRH.pdf",
        "size": "5.7 MB",
        "date": "2024-02-20"
      }
    ],
    "timeline": [
      {
        "date": "15/03/2024",
        "title": "Início da Fundações Ribeirinhas",
        "desc": "Instalação de gabiões e contenção da margem."
      }
    ]
  },
  {
    "id": "PET-003/24",
    "title": "Implantação da Escola de Tempo Integral do Vale - Cohab Massangano",
    "type": "Pública",
    "category": "Educação",
    "status": "andamento",
    "description": "Unidade escolar com 16 salas de aula climatizadas, laboratórios de robótica e ciências, quadra poliesportiva coberta e refeitório industrial.",
    "location": {
      "address": "Rua 12, s/n",
      "neighborhood": "Cohab Massangano",
      "city": "Petrolina - PE",
      "lat": -9.375,
      "lng": -40.523
    },
    "budget": {
      "estimated": 15800000,
      "spent": 11060000,
      "finalCost": null
    },
    "schedule": {
      "plannedStart": "2024-02-15",
      "plannedEnd": "2026-11-15",
      "actualStart": "2024-03-01",
      "actualEnd": null,
      "inaugurationDate": null
    },
    "contract": {
      "entity": "Prefeitura de Petrolina - Secretaria de Educação e Obras",
      "contractor": "Constel Edificações Escolares",
      "contractNumber": "CT-2024/0019-PET",
      "supervisor": "Eng. Tiago Sampaio (CREA 034502-PE)",
      "transparencyUrl": "https://petrolina.pe.gov.br/portal-da-transparencia/"
    },
    "progress": {
      "physicalPercent": 70,
      "plannedPercent": 72,
      "financialPercent": 70.0
    },
    "impact": "Vagas integrais para 720 alunos do ensino fundamental com refeições balanceadas e atividades de contraturno.",
    "stoppageDetails": null,
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1541888946425-d0fbb18626c9?auto=format&fit=crop&w=1000&q=80",
        "caption": "Cobertura metálica da quadra e pintura dos blocos pedagógicos",
        "date": "2026-08-25"
      }
    ],
    "documents": [
      {
        "name": "Boletim de Medição #14 - SEINFRA Petrolina.pdf",
        "size": "4.2 MB",
        "date": "2026-09-01"
      }
    ],
    "timeline": [
      {
        "date": "01/03/2024",
        "title": "Início da Alvenaria Estrutural",
        "desc": "Levantamento das paredes e laje."
      }
    ]
  },
  {
    "id": "PET-004/24",
    "title": "Hospital Municipal de Urgência e Trauma de Petrolina - Eixo Norte",
    "type": "Pública",
    "category": "Saúde",
    "status": "planejamento",
    "description": "Hospital de emergência de alta complexidade com heliponto, 150 leitos, centro de queimados e tomografia computadorizada para o Sertão.",
    "location": {
      "address": "Rodovia BR-407, km 12",
      "neighborhood": "Pedra Linda",
      "city": "Petrolina - PE",
      "lat": -9.362,
      "lng": -40.485
    },
    "budget": {
      "estimated": 89000000,
      "spent": 0,
      "finalCost": null
    },
    "schedule": {
      "plannedStart": "2026-12-10",
      "plannedEnd": "2028-12-20",
      "actualStart": null,
      "actualEnd": null,
      "inaugurationDate": null
    },
    "contract": {
      "entity": "Prefeitura de Petrolina / Ministério da Saúde",
      "contractor": "Fase de Avaliação Prévia de Licitação",
      "contractNumber": "CONC-2025/0021-SMS",
      "supervisor": "Comissão Municipal de Saúde",
      "transparencyUrl": "https://petrolina.pe.gov.br/portal-da-transparencia/"
    },
    "progress": {
      "physicalPercent": 0,
      "plannedPercent": 0,
      "financialPercent": 0.0
    },
    "impact": "Socorro imediato e desafogamento do Hospital Universitário da Univasf no atendimento a acidentes rodoviários e traumas.",
    "stoppageDetails": null,
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?auto=format&fit=crop&w=1000&q=80",
        "caption": "Estudo volumétrico e heliponto do Hospital de Trauma",
        "date": "2026-02-15"
      }
    ],
    "documents": [
      {
        "name": "Portaria de Habilitação Recursos Federais.pdf",
        "size": "2.9 MB",
        "date": "2025-09-10"
      }
    ],
    "timeline": [
      {
        "date": "10/09/2025",
        "title": "Aprovação pelo Ministério da Saúde",
        "desc": "Garantia orçamentária no orçamento federal."
      }
    ]
  },
  {
    "id": "PAU-001/24",
    "title": "Duplicação e Iluminação LED da Rodovia PE-001 (Av. Cláudio Gueiros Leite)",
    "type": "Pública",
    "category": "Mobilidade Urbana",
    "status": "andamento",
    "description": "Duplicação de 8 km ligando o Janga à Enseada dos Corais / Maria Farinha, com novo calçadão marítimo e contenção de marés.",
    "location": {
      "address": "Av. Dr. Cláudio Gueiros Leite, 3200",
      "neighborhood": "Janga",
      "city": "Paulista - PE",
      "lat": -7.935,
      "lng": -34.842
    },
    "budget": {
      "estimated": 38700000,
      "spent": 25155000,
      "finalCost": null
    },
    "schedule": {
      "plannedStart": "2024-03-01",
      "plannedEnd": "2026-11-30",
      "actualStart": "2024-03-20",
      "actualEnd": null,
      "inaugurationDate": null
    },
    "contract": {
      "entity": "Prefeitura de Paulista - SEINFRA",
      "contractor": "Litoral Norte Engenharia Ltda",
      "contractNumber": "CT-2024/0033-PAU",
      "supervisor": "Eng. Cristiano Amorim (CREA 031198-PE)",
      "transparencyUrl": "https://transparencia.paulista.pe.gov.br"
    },
    "progress": {
      "physicalPercent": 65,
      "plannedPercent": 70,
      "financialPercent": 65.0
    },
    "impact": "Facilitação do acesso às praias do Litoral Norte de Pernambuco e segurança viária para moradores do Janga.",
    "stoppageDetails": null,
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1545459720-aac8509eb02c?auto=format&fit=crop&w=1000&q=80",
        "caption": "Asfaltamento e drenagem da pista duplicada no Janga",
        "date": "2026-08-30"
      }
    ],
    "documents": [
      {
        "name": "Licença Ambiental CPRH Paulista.pdf",
        "size": "3.8 MB",
        "date": "2024-02-15"
      }
    ],
    "timeline": [
      {
        "date": "20/03/2024",
        "title": "Início da Drenagem",
        "desc": "Instalação de tubos de concreto PE-001."
      }
    ]
  },
  {
    "id": "PAU-002/24",
    "title": "Reforma Geral e Ampliação da Policlínica Torres Galvão",
    "type": "Pública",
    "category": "Saúde",
    "status": "concluida",
    "description": "Modernização das instalações, novos consultórios de ortopedia e cardiologia, e implantação de centro de pequenas cirurgias.",
    "location": {
      "address": "Rua do Nobre, s/n",
      "neighborhood": "Centro",
      "city": "Paulista - PE",
      "lat": -7.942,
      "lng": -34.871
    },
    "budget": {
      "estimated": 9500000,
      "spent": 9500000,
      "finalCost": 9420000
    },
    "schedule": {
      "plannedStart": "2023-07-01",
      "plannedEnd": "2024-05-15",
      "actualStart": "2023-07-10",
      "actualEnd": "2024-05-10",
      "inaugurationDate": "2024-05-18"
    },
    "contract": {
      "entity": "Prefeitura de Paulista - Secretaria de Saúde",
      "contractor": "Delta Predial Serviços",
      "contractNumber": "CT-2023/0047-PAU",
      "supervisor": "Engª. Sandra Ramalho (CREA 035221-PE)",
      "transparencyUrl": "https://transparencia.paulista.pe.gov.br"
    },
    "progress": {
      "physicalPercent": 100,
      "plannedPercent": 100,
      "financialPercent": 100.0
    },
    "impact": "Ampliação da capacidade para 8.000 consultas e exames especializados por mês.",
    "stoppageDetails": null,
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?auto=format&fit=crop&w=1000&q=80",
        "caption": "Recepção e consultórios renovados com climatização e acessibilidade",
        "date": "2024-05-12"
      }
    ],
    "documents": [
      {
        "name": "Termo de Recebimento de Obra Pública.pdf",
        "size": "2.2 MB",
        "date": "2024-05-15"
      }
    ],
    "timeline": [
      {
        "date": "18/05/2024",
        "title": "Reabertura à População",
        "desc": "Cerimônia festiva com atendimentos no mesmo dia."
      }
    ]
  },
  {
    "id": "IPO-001/24",
    "title": "Requalificação da Entrada de Porto de Galinhas e Calçadão Turístico de Maracaípe",
    "type": "Pública",
    "category": "Lazer & Urbanismo",
    "status": "concluida",
    "description": "Portal monumental de boas-vindas, ciclovia ecológica interpraias, novo paisagismo com coqueiros nativos e iluminação subterrânea.",
    "location": {
      "address": "Rodovia PE-009 c/ Rua Esperança",
      "neighborhood": "Porto de Galinhas",
      "city": "Ipojuca - PE",
      "lat": -8.503,
      "lng": -35.004
    },
    "budget": {
      "estimated": 27500000,
      "spent": 27500000,
      "finalCost": 27380000
    },
    "schedule": {
      "plannedStart": "2023-06-01",
      "plannedEnd": "2024-07-20",
      "actualStart": "2023-06-15",
      "actualEnd": "2024-07-10",
      "inaugurationDate": "2024-07-15"
    },
    "contract": {
      "entity": "Prefeitura Municipal de Ipojuca - SEINFRA",
      "contractor": "Costa dos Corais Construções",
      "contractNumber": "CT-2023/0052-IPO",
      "supervisor": "Eng. Gustavo Marinho (CREA 037612-PE)",
      "transparencyUrl": "https://transparencia.ipojuca.pe.gov.br"
    },
    "progress": {
      "physicalPercent": 100,
      "plannedPercent": 100,
      "financialPercent": 100.0
    },
    "impact": "Impulso econômico internacional ao principal polo indutor de turismo do Nordeste brasileiro.",
    "stoppageDetails": null,
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1000&q=80",
        "caption": "Novo portal e calçadão das piscinas naturais de Porto de Galinhas",
        "date": "2024-07-16"
      }
    ],
    "documents": [
      {
        "name": "Termo de Entrega Definitiva de Obras Urbanas.pdf",
        "size": "5.1 MB",
        "date": "2024-07-12"
      }
    ],
    "timeline": [
      {
        "date": "15/07/2024",
        "title": "Entrega Solene",
        "desc": "Inauguração com trade turístico e comunidade."
      }
    ]
  },
  {
    "id": "IPO-002/24",
    "title": "Complexo Educacional e Creche Proinfância em Nossa Senhora do Ó",
    "type": "Pública",
    "category": "Educação",
    "status": "andamento",
    "description": "Escola com 12 salas, creche infantil padrão FNDE para 300 crianças de 0 a 5 anos e ginásio poliesportivo comunitário.",
    "location": {
      "address": "Rua do Comércio, s/n",
      "neighborhood": "Nossa Senhora do Ó",
      "city": "Ipojuca - PE",
      "lat": -8.431,
      "lng": -35.034
    },
    "budget": {
      "estimated": 16200000,
      "spent": 11340000,
      "finalCost": null
    },
    "schedule": {
      "plannedStart": "2024-02-10",
      "plannedEnd": "2026-11-20",
      "actualStart": "2024-02-28",
      "actualEnd": null,
      "inaugurationDate": null
    },
    "contract": {
      "entity": "Prefeitura de Ipojuca - Secretaria de Educação",
      "contractor": "Litoral Sul Edificações Eireli",
      "contractNumber": "CT-2024/0024-IPO",
      "supervisor": "Engª. Clarice Wanderley (CREA 039918-PE)",
      "transparencyUrl": "https://transparencia.ipojuca.pe.gov.br"
    },
    "progress": {
      "physicalPercent": 70,
      "plannedPercent": 72,
      "financialPercent": 70.0
    },
    "impact": "Ampliação de vagas de educação infantil para mães trabalhadoras do complexo hoteleiro e portuário de Suape.",
    "stoppageDetails": null,
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1541888946425-d0fbb18626c9?auto=format&fit=crop&w=1000&q=80",
        "caption": "Alvenaria e instalações elétricas das salas de aula infantis",
        "date": "2026-08-20"
      }
    ],
    "documents": [
      {
        "name": "Convênio FNDE nº 8901/2023.pdf",
        "size": "3.3 MB",
        "date": "2023-12-05"
      }
    ],
    "timeline": [
      {
        "date": "28/02/2024",
        "title": "Início da Estrutura",
        "desc": "Concretagem dos pilares da creche."
      }
    ]
  },
  {
    "id": "GAR-001/24",
    "title": "Construção do Parque Natural e Centro Esportivo Luiz Carlos de Oliveira",
    "type": "Pública",
    "category": "Lazer & Urbanismo",
    "status": "concluida",
    "description": "Parque ecológico urbano em clima serrano com lago artificial, pista de cooper, quadras poliesportivas, quiosques e iluminação LED.",
    "location": {
      "address": "Av. Rui Barbosa, s/n",
      "neighborhood": "Heliópolis",
      "city": "Garanhuns - PE",
      "lat": -8.887,
      "lng": -36.485
    },
    "budget": {
      "estimated": 17800000,
      "spent": 17800000,
      "finalCost": 17650000
    },
    "schedule": {
      "plannedStart": "2023-08-01",
      "plannedEnd": "2024-07-15",
      "actualStart": "2023-08-15",
      "actualEnd": "2024-07-10",
      "inaugurationDate": "2024-07-18"
    },
    "contract": {
      "entity": "Prefeitura Municipal de Garanhuns - SEINFRA",
      "contractor": "Colina da Serra Construções",
      "contractNumber": "CT-2023/0064-GAR",
      "supervisor": "Eng. Marcelo Tavares (CREA 031780-PE)",
      "transparencyUrl": "https://transparencia.garanhuns.pe.gov.br"
    },
    "progress": {
      "physicalPercent": 100,
      "plannedPercent": 100,
      "financialPercent": 100.0
    },
    "impact": "Novo polo de ecoturismo e lazer durante o Festival de Inverno de Garanhuns (FIG) e para toda a população serrana.",
    "stoppageDetails": null,
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1519331379826-f10be5486c6f?auto=format&fit=crop&w=1000&q=80",
        "caption": "Vista panorâmica do lago e pistas do Parque Luiz Carlos de Oliveira",
        "date": "2024-07-20"
      }
    ],
    "documents": [
      {
        "name": "Licença de Operação CPRH Garanhuns.pdf",
        "size": "2.8 MB",
        "date": "2024-07-05"
      }
    ],
    "timeline": [
      {
        "date": "18/07/2024",
        "title": "Inauguração Oficial",
        "desc": "Abertura no pontapé do Festival de Inverno."
      }
    ]
  },
  {
    "id": "GAR-002/24",
    "title": "Pavimentação Asfáltica e Acessibilidade do Polo Gastronômico de Heliópolis",
    "type": "Pública",
    "category": "Mobilidade Urbana",
    "status": "andamento",
    "description": "Recapeamento asfáltico em CBUQ de alta durabilidade, calçadas acessíveis com piso tátil e balizadores nos principais eixos gastronômicos.",
    "location": {
      "address": "Av. Simoa Gomes, 450",
      "neighborhood": "Heliópolis",
      "city": "Garanhuns - PE",
      "lat": -8.892,
      "lng": -36.495
    },
    "budget": {
      "estimated": 12500000,
      "spent": 8750000,
      "finalCost": null
    },
    "schedule": {
      "plannedStart": "2024-04-01",
      "plannedEnd": "2026-11-30",
      "actualStart": "2024-04-15",
      "actualEnd": null,
      "inaugurationDate": null
    },
    "contract": {
      "entity": "Prefeitura Municipal de Garanhuns - SEINFRA",
      "contractor": "Meridional Pavimentações",
      "contractNumber": "CT-2024/0027-GAR",
      "supervisor": "Engª. Paula Cristina Melo (CREA 038442-PE)",
      "transparencyUrl": "https://transparencia.garanhuns.pe.gov.br"
    },
    "progress": {
      "physicalPercent": 70,
      "plannedPercent": 75,
      "financialPercent": 70.0
    },
    "impact": "Melhoria do tráfego urbano e valorização dos restaurantes e hotéis tradicionais da cidade das flores.",
    "stoppageDetails": null,
    "photos": [
      {
        "url": "https://images.unsplash.com/photo-1545459720-aac8509eb02c?auto=format&fit=crop&w=1000&q=80",
        "caption": "Aplicação de capa asfáltica e nivelamento dos bueiros",
        "date": "2026-08-18"
      }
    ],
    "documents": [
      {
        "name": "Boletim de Medição Asfáltica #08.pdf",
        "size": "3.5 MB",
        "date": "2026-09-01"
      }
    ],
    "timeline": [
      {
        "date": "15/04/2024",
        "title": "Início da Fresagem",
        "desc": "Remoção do asfalto desgastado."
      }
    ]
  },

  {
      "id": "SEOBP-017/24",
      "municipality": "cabo",
      "title": "Pavimentação em Blocos Intertravados no Acesso à Comunidade Quilombola Onze Negras",
      "type": "Pública",
      "category": "Mobilidade Urbana",
      "status": "concluida",
      "description": "Execução de pavimentação em blocos intertravados (paver), drenagem pluvial e sinalização de acesso à Comunidade Quilombola Onze Negras, garantindo trânsito seguro em qualquer época do ano.",
      "location": {
          "address": "Estrada de Acesso Principal s/n",
          "neighborhood": "Comunidade Onze Negras",
          "city": "Cabo de Santo Agostinho - PE",
          "lat": -8.298,
          "lng": -35.045
      },
      "budget": {
          "estimated": 1080980.44,
          "spent": 1080980.44,
          "finalCost": 1080980.44
      },
      "schedule": {
          "plannedStart": "2024-04-15",
          "plannedEnd": "2024-11-20",
          "actualStart": "2024-04-20",
          "actualEnd": "2024-11-18",
          "inaugurationDate": "2024-11-25"
      },
      "contract": {
          "entity": "Prefeitura do Cabo de Santo Agostinho - SEOBP",
          "contractor": "WR Construções e Serviços Eireli",
          "contractNumber": "Contrato 077/2024 - SEOBP",
          "supervisor": "Eng. Roberto Albuquerque (CREA 048210-PE)",
          "transparencyUrl": "https://transparencia.cabo.pe.gov.br/app/pe/cabo-de-santo-agostinho",
          "portalSource": "AMUPE Diário Oficial Edição nº 3564 / PNCP"
      },
      "progress": {
          "physicalPercent": 100,
          "plannedPercent": 100,
          "financialPercent": 100
      },
      "impact": "Acesso digno e permanente para a comunidade quilombola tradicional, integrando o transporte escolar e escoamento da agricultura familiar.",
      "stoppageDetails": null,
      "photos": [
          {
              "url": "https://images.unsplash.com/photo-1545459720-aac8509eb02c?auto=format&fit=crop&w=1000&q=80",
              "caption": "Pista principal com pavimentação intertravada concluída",
              "date": "2024-11-20"
          }
      ],
      "documents": [
          {
              "name": "Edital e Termo de Homologação CT 077-2024.pdf",
              "size": "4.2 MB",
              "date": "2024-03-30"
          },
          {
              "name": "Termo de Recebimento Definitivo de Obra.pdf",
              "size": "1.8 MB",
              "date": "2024-11-25"
          }
      ],
      "timeline": [
          {
              "date": "20/04/2024",
              "title": "Ordem de Serviço",
              "desc": "Assinatura da ordem de serviço pela SEOBP e início da terraplanagem."
          },
          {
              "date": "18/11/2024",
              "title": "Obra Concluída",
              "desc": "Finalização dos meios-fios, sinalização e liberação para tráfego."
          }
      ]
  },

  {
      "id": "SEOBP-018/25",
      "municipality": "cabo",
      "title": "Obras de Infraestrutura Urbana, Drenagem e Contenção de Encostas nos Morros do Cabo (Programa CAF)",
      "type": "Pública",
      "category": "Defesa Civil",
      "status": "andamento",
      "description": "Macrointervenção nos morros do Cabo abrangendo solo grampeado, muros de contenção, escadarias drenantes com corrimão e rede pluvial superficial, financiado pelo Banco de Desenvolvimento da América Latina (CAF).",
      "location": {
          "address": "Alto dos Milagres e Encostas de São Francisco",
          "neighborhood": "São Francisco / Charneca",
          "city": "Cabo de Santo Agostinho - PE",
          "lat": -8.2885,
          "lng": -35.039
      },
      "budget": {
          "estimated": 14500000.0,
          "spent": 5600000.0,
          "finalCost": null
      },
      "schedule": {
          "plannedStart": "2025-01-10",
          "plannedEnd": "2026-12-15",
          "actualStart": "2025-01-22",
          "actualEnd": null,
          "inaugurationDate": null
      },
      "contract": {
          "entity": "Prefeitura do Cabo de Santo Agostinho - SEOBP",
          "contractor": "Consórcio Morros do Cabo / Engenharia Geotécnica",
          "contractNumber": "Concorrência Eletrônica nº 7101005/2025 - SEOBP",
          "supervisor": "Eng. Paulo César Dantas (CREA 031920-PE)",
          "transparencyUrl": "https://transparencia.cabo.pe.gov.br/app/pe/cabo-de-santo-agostinho",
          "portalSource": "Portal da Transparência Cabo / Contrato CAF nº 012/2025"
      },
      "progress": {
          "physicalPercent": 42,
          "plannedPercent": 45,
          "financialPercent": 38.6
      },
      "impact": "Eliminação do risco geológico para mais de 1.800 famílias residentes em áreas de encostas íngremes durante o período de chuvas.",
      "stoppageDetails": null,
      "photos": [
          {
              "url": "https://images.unsplash.com/photo-1590486803833-1c5dc8ddd4c8?auto=format&fit=crop&w=1000&q=80",
              "caption": "Perfuração e injeção de tirantes para solo grampeado no Alto dos Milagres",
              "date": "2026-08-14"
          }
      ],
      "documents": [
          {
              "name": "Edital Internacional CAF Concorrência 7101005.pdf",
              "size": "12.5 MB",
              "date": "2024-11-10"
          },
          {
              "name": "Boletim Geotécnico de Medição #07 - SEOBP.pdf",
              "size": "5.3 MB",
              "date": "2026-08-20"
          }
      ],
      "timeline": [
          {
              "date": "22/01/2025",
              "title": "Início da Mobilização",
              "desc": "Instalação do canteiro técnico e topografia de precisão."
          },
          {
              "date": "15/05/2025",
              "title": "1ª Fase Concluída",
              "desc": "Muro de gravidade e canaletas de crista no setor sul entregues."
          }
      ]
  },

  {
      "id": "SEOBP-019/25",
      "municipality": "cabo",
      "title": "Contenção e Proteção de Encostas com Muro de Arrimo no Córrego do Morcego",
      "type": "Pública",
      "category": "Defesa Civil",
      "status": "andamento",
      "description": "Construção de muro de contenção em gabiões e concreto armado, com sistema de drenagem e recomposição da via de tráfego local no Córrego do Morcego.",
      "location": {
          "address": "Rua do Córrego, setor 4",
          "neighborhood": "Charneca",
          "city": "Cabo de Santo Agostinho - PE",
          "lat": -8.2815,
          "lng": -35.028
      },
      "budget": {
          "estimated": 7842397.56,
          "spent": 3120000.0,
          "finalCost": null
      },
      "schedule": {
          "plannedStart": "2025-02-01",
          "plannedEnd": "2026-08-30",
          "actualStart": "2025-02-15",
          "actualEnd": null,
          "inaugurationDate": null
      },
      "contract": {
          "entity": "Prefeitura do Cabo de Santo Agostinho - SEOBP",
          "contractor": "FB Consultoria e Obras de Engenharia Eireli",
          "contractNumber": "Concorrência Eletrônica nº 00002/2025 - SEOBP",
          "supervisor": "Eng. Marcelo Tavares (CREA 052419-PE)",
          "transparencyUrl": "https://transparencia.cabo.pe.gov.br/app/pe/cabo-de-santo-agostinho",
          "portalSource": "TCE-PE TomeConta / Licitações SEOBP 2025"
      },
      "progress": {
          "physicalPercent": 55,
          "plannedPercent": 58,
          "financialPercent": 39.8
      },
      "impact": "Estabilização definitiva de talude crítico que ameaçava habitações no sopé do morro.",
      "stoppageDetails": null,
      "photos": [
          {
              "url": "https://images.unsplash.com/photo-1541888946425-d0fbb18086f6?auto=format&fit=crop&w=1000&q=80",
              "caption": "Estrutura de contenção com contrafortes e drenos sub-superficiais",
              "date": "2026-07-10"
          }
      ],
      "documents": [
          {
              "name": "Projeto Básico de Engenharia Geotécnica.pdf",
              "size": "9.1 MB",
              "date": "2024-12-18"
          },
          {
              "name": "Contrato Administrativo nº 008-2025.pdf",
              "size": "3.8 MB",
              "date": "2025-02-10"
          }
      ],
      "timeline": [
          {
              "date": "15/02/2025",
              "title": "Início da Cravação",
              "desc": "Início das fundações e assentamento da primeira fiada de gabiões."
          }
      ]
  },

  {
      "id": "SEOBP-020/24",
      "municipality": "cabo",
      "title": "Recapeamento Asfáltico em CBUQ e Calçadas Acessíveis na Rua Nova Era e Vias em Ponte dos Carvalhos",
      "type": "Pública",
      "category": "Mobilidade Urbana",
      "status": "andamento",
      "description": "Fresagem mecânica contínua, aplicação de camada de ligação e pavimentação asfáltica em CBUQ (espessura 5cm), com reconstrução de calçadas em piso tátil.",
      "location": {
          "address": "Rua Nova Era e transversais",
          "neighborhood": "Ponte dos Carvalhos",
          "city": "Cabo de Santo Agostinho - PE",
          "lat": -8.243,
          "lng": -35.002
      },
      "budget": {
          "estimated": 3890000.0,
          "spent": 3210000.0,
          "finalCost": null
      },
      "schedule": {
          "plannedStart": "2024-05-10",
          "plannedEnd": "2026-10-30",
          "actualStart": "2024-05-18",
          "actualEnd": null,
          "inaugurationDate": null
      },
      "contract": {
          "entity": "Prefeitura do Cabo de Santo Agostinho - SEOBP",
          "contractor": "Pavimentadora Pernambucana Ltda",
          "contractNumber": "Contrato Administrativo 045/2024 - SEOBP",
          "supervisor": "Eng. Daniel Vasconcelos (CREA 029841-PE)",
          "transparencyUrl": "https://transparencia.cabo.pe.gov.br/app/pe/cabo-de-santo-agostinho",
          "portalSource": "Portal da Transparência Cabo / PNCP 045/2024"
      },
      "progress": {
          "physicalPercent": 84,
          "plannedPercent": 88,
          "financialPercent": 82.5
      },
      "impact": "Melhoria substancial na fluidez do transporte público coletivo e escoamento do tráfego local de Ponte dos Carvalhos.",
      "stoppageDetails": null,
      "photos": [
          {
              "url": "https://images.unsplash.com/photo-1578328819058-b69f3a3b0f6b?auto=format&fit=crop&w=1000&q=80",
              "caption": "Aplicação da camada de CBUQ e compactação com rolo liso vibratório",
              "date": "2026-09-15"
          }
      ],
      "documents": [
          {
              "name": "Edital Pregão Presencial nº 022-2024.pdf",
              "size": "5.6 MB",
              "date": "2024-04-05"
          },
          {
              "name": "Laudo de Aferição de Massa Asfáltica (CBUQ).pdf",
              "size": "2.1 MB",
              "date": "2026-09-20"
          }
      ],
      "timeline": [
          {
              "date": "18/05/2024",
              "title": "Ordem de Início",
              "desc": "Fresagem do trecho 1 entre a BR-101 e a estação ferroviária."
          }
      ]
  },

  {
      "id": "REC-007/24",
      "municipality": "recife",
      "title": "Requalificação dos Passeios Públicos e Calçadas Acessíveis em Diversas Vias (Lote 02 - Zona Sul)",
      "type": "Pública",
      "category": "Urbanização",
      "status": "andamento",
      "description": "Execução de calçadas padronizadas, rampas acessíveis com piso podotátil alerta e direcional, nivelamento de meio-fio e paisagismo ao longo dos principais eixos de pedestres da Zona Sul da capital pernambucana.",
      "location": {
          "address": "Av. Domingos Ferreira c/ Rua Ribeiro de Brito",
          "neighborhood": "Boa Viagem",
          "city": "Recife - PE",
          "lat": -8.112,
          "lng": -34.896
      },
      "budget": {
          "estimated": 9781887.7,
          "spent": 7172481.5,
          "finalCost": null
      },
      "schedule": {
          "plannedStart": "2024-02-01",
          "plannedEnd": "2026-12-20",
          "actualStart": "2024-02-15",
          "actualEnd": null,
          "inaugurationDate": null
      },
      "contract": {
          "entity": "Empresa de Urbanização do Recife (URB Recife) / PCR",
          "contractor": "Consórcio JME / Plínio Cavalcanti & Cia",
          "contractNumber": "Contrato nº 024/17 - URB / PCR",
          "supervisor": "Eng. Tatiana Gusmão (CREA 041852-PE)",
          "transparencyUrl": "https://dados.recife.pe.gov.br/dataset/mapa-de-obras-urb",
          "portalSource": "Portal de Dados Abertos da Cidade do Recife (dados.recife.pe.gov.br)"
      },
      "progress": {
          "physicalPercent": 76,
          "plannedPercent": 80,
          "financialPercent": 73.3
      },
      "impact": "Garantia de acessibilidade universal e conforto térmico para mais de 120 mil pedestres e turistas que transitam diariamente no corredor.",
      "stoppageDetails": null,
      "photos": [
          {
              "url": "https://images.unsplash.com/photo-1545459720-aac8509eb02c?auto=format&fit=crop&w=1000&q=80",
              "caption": "Instalação de piso intertravado antiderrapante e balizadores táteis",
              "date": "2026-08-10"
          }
      ],
      "documents": [
          {
              "name": "Dados Abertos Recife - Ficha de Obra URB-024.pdf",
              "size": "3.5 MB",
              "date": "2024-01-20"
          },
          {
              "name": "Planilha Orçamentária e Medição Contratual #18.pdf",
              "size": "4.8 MB",
              "date": "2026-07-30"
          }
      ],
      "timeline": [
          {
              "date": "15/02/2024",
              "title": "Início da Etapa 2",
              "desc": "Demolição do piso antigo e concretagem das rampas de esquina acessíveis."
          }
      ]
  },

  {
      "id": "REC-008/24",
      "municipality": "recife",
      "title": "Implantação e Reestruturação dos Corredores Exclusivos de Ônibus (BTR e Faixas Azuis)",
      "type": "Pública",
      "category": "Mobilidade Urbana",
      "status": "andamento",
      "description": "Pavimentação em placas de concreto armado rígido de alta resistência para paradas e faixas dedicadas de transporte coletivo, instalação de estações elevadas e sinalização semafórica inteligente.",
      "location": {
          "address": "Av. Governador Agamenon Magalhães c/ Av. Cruz Cabugá",
          "neighborhood": "Santo Amaro",
          "city": "Recife - PE",
          "lat": -8.0515,
          "lng": -34.8872
      },
      "budget": {
          "estimated": 37511833.3,
          "spent": 19072096.2,
          "finalCost": null
      },
      "schedule": {
          "plannedStart": "2024-01-10",
          "plannedEnd": "2026-11-30",
          "actualStart": "2024-01-20",
          "actualEnd": null,
          "inaugurationDate": null
      },
      "contract": {
          "entity": "Autarquia de Trânsito e Transporte Urbano (CTTU / SEINFRA Recife)",
          "contractor": "Andrade Guedes Engenharia Ltda",
          "contractNumber": "Contrato nº 013/18 - URB / PCR",
          "supervisor": "Eng. Fernando Matos (CREA 036987-PE)",
          "transparencyUrl": "https://transparencia.recife.pe.gov.br",
          "portalSource": "Portal da Transparência Recife / Dados Abertos PCR"
      },
      "progress": {
          "physicalPercent": 54,
          "plannedPercent": 60,
          "financialPercent": 50.8
      },
      "impact": "Redução prevista de até 35 minutos no tempo de viagem dos usuários de ônibus entre a Zona Norte e a Zona Sul.",
      "stoppageDetails": null,
      "photos": [
          {
              "url": "https://images.unsplash.com/photo-1578328819058-b69f3a3b0f6b?auto=format&fit=crop&w=1000&q=80",
              "caption": "Concretagem com pavimento rígido no leito da faixa exclusiva",
              "date": "2026-06-25"
          }
      ],
      "documents": [
          {
              "name": "Termo Aditivo de Repactuação Cronograma.pdf",
              "size": "6.2 MB",
              "date": "2025-03-12"
          },
          {
              "name": "Relatório de Fiscalização Semestral CTTU.pdf",
              "size": "8.7 MB",
              "date": "2026-06-30"
          }
      ],
      "timeline": [
          {
              "date": "20/01/2024",
              "title": "Início da Intervenção",
              "desc": "Interdição parcial noturna e aplicação de concreto estrutural usinado."
          }
      ]
  },

  {
      "id": "REC-009/24",
      "municipality": "recife",
      "title": "Macrodrenagem, Dragagem e Alargamento da Calha do Rio Tejipió e Canal do Jordão",
      "type": "Pública",
      "category": "Infraestrutura",
      "status": "andamento",
      "description": "Desassoreamento, dragagem mecânica de sedimentos, ampliação da seção hidráulica e contenção de margens com gabiões na bacia do Rio Tejipió para contenção de cheias históricas.",
      "location": {
          "address": "Margem da Av. Recife c/ Rio Tejipió",
          "neighborhood": "Areias",
          "city": "Recife - PE",
          "lat": -8.0935,
          "lng": -34.931
      },
      "budget": {
          "estimated": 48900000.0,
          "spent": 26400000.0,
          "finalCost": null
      },
      "schedule": {
          "plannedStart": "2023-09-01",
          "plannedEnd": "2026-12-31",
          "actualStart": "2023-09-15",
          "actualEnd": null,
          "inaugurationDate": null
      },
      "contract": {
          "entity": "Autarquia de Manutenção e Limpeza Urbana (EMLURB / SEINFRA Recife)",
          "contractor": "Consórcio Drenagem Recife / Construtora Triunfo",
          "contractNumber": "Contrato EMLURB nº 088/2023",
          "supervisor": "Eng. Cláudia Bezerra (CREA 028476-PE)",
          "transparencyUrl": "https://transparencia.recife.pe.gov.br",
          "portalSource": "Portal da Transparência Recife / EMLURB Obras"
      },
      "progress": {
          "physicalPercent": 58,
          "plannedPercent": 62,
          "financialPercent": 53.9
      },
      "impact": "Proteção direta contra enchentes em mais de 9 bairros da Zona Oeste e Zona Sul (Areias, Imbiribeira, Ipsep e Ibura).",
      "stoppageDetails": null,
      "photos": [
          {
              "url": "https://images.unsplash.com/photo-1590486803833-1c5dc8ddd4c8?auto=format&fit=crop&w=1000&q=80",
              "caption": "Escavadeira anfíbia operando o desassoreamento do leito do rio",
              "date": "2026-07-20"
          }
      ],
      "documents": [
          {
              "name": "Licença Ambiental CPRH nº 042-2023.pdf",
              "size": "4.1 MB",
              "date": "2023-08-10"
          },
          {
              "name": "Relatório de Dragagem Hidrológica #12.pdf",
              "size": "7.3 MB",
              "date": "2026-05-15"
          }
      ],
      "timeline": [
          {
              "date": "15/09/2023",
              "title": "Mobilização de Draga Flutuante",
              "desc": "Início da remoção de banco de areia no encontro dos rios."
          }
      ]
  },

  {
      "id": "REC-010/24",
      "municipality": "recife",
      "title": "Construção da Nova Ponte Engenheiro Jaime Gusmão (Ligação Iputinga - Monteiro)",
      "type": "Pública",
      "category": "Mobilidade Urbana",
      "status": "concluida",
      "description": "Construção de ponte sobre o Rio Capibaribe com 170 metros de extensão, quatro faixas de rolamento, calçadas largas e ciclovia bidirecional conectando a Zona Norte à Zona Oeste.",
      "location": {
          "address": "Rua Maurício de Nassau c/ Rua Santana",
          "neighborhood": "Monteiro / Iputinga",
          "city": "Recife - PE",
          "lat": -8.0312,
          "lng": -34.9315
      },
      "budget": {
          "estimated": 43800000.0,
          "spent": 43800000.0,
          "finalCost": 43800000.0
      },
      "schedule": {
          "plannedStart": "2022-08-10",
          "plannedEnd": "2024-05-30",
          "actualStart": "2022-08-15",
          "actualEnd": "2024-05-28",
          "inaugurationDate": "2024-06-03"
      },
      "contract": {
          "entity": "Gabinete de Projetos Especiais / URB Recife",
          "contractor": "Consórcio Ponte Capibaribe / A. Gaspar S/A",
          "contractNumber": "Contrato SEINFRA nº 042/2022",
          "supervisor": "Eng. Carlos Alberto Moura (CREA 015432-PE)",
          "transparencyUrl": "https://dados.recife.pe.gov.br/dataset/mapa-de-obras-urb",
          "portalSource": "URB Recife / Dados Abertos da PCR"
      },
      "progress": {
          "physicalPercent": 100,
          "plannedPercent": 100,
          "financialPercent": 100
      },
      "impact": "Desafogou o tráfego da Avenida 17 de Agosto e Avenida Caxangá, reduzindo o tempo de deslocamento interbairros em mais de 25 minutos.",
      "stoppageDetails": null,
      "photos": [
          {
              "url": "https://images.unsplash.com/photo-1545459720-aac8509eb02c?auto=format&fit=crop&w=1000&q=80",
              "caption": "Vista panorâmica da ponte concluída sobre o leito do Rio Capibaribe",
              "date": "2024-06-05"
          }
      ],
      "documents": [
          {
              "name": "Termo de Homologação e Licença de Operação CPRH.pdf",
              "size": "5.4 MB",
              "date": "2024-05-20"
          },
          {
              "name": "Termo de Recebimento Definitivo de Obra de Arte Especial.pdf",
              "size": "3.1 MB",
              "date": "2024-06-03"
          }
      ],
      "timeline": [
          {
              "date": "15/08/2022",
              "title": "Cravamento dos Tubulões",
              "desc": "Início da fundação subaquática dos pilares centrais."
          },
          {
              "date": "03/06/2024",
              "title": "Inauguração Oficial",
              "desc": "Liberação da ponte para o trânsito de veículos e pedestres."
          }
      ]
  },

  {
      "id": "REC-011/24",
      "municipality": "recife",
      "title": "Contenção de Encostas com Geomanta, Solo Grampeado e Muro de Arrimo no Córrego da Bica",
      "type": "Pública",
      "category": "Defesa Civil",
      "status": "andamento",
      "description": "Estabilização geotécnica de encosta em área de alto risco (R4), com instalação de tela de aço galvanizado, grampos injetados e biomanta vegetal com drenagem escalonada.",
      "location": {
          "address": "Córrego da Bica, setor 3",
          "neighborhood": "Nova Descoberta",
          "city": "Recife - PE",
          "lat": -8.0062,
          "lng": -34.922
      },
      "budget": {
          "estimated": 14250000.0,
          "spent": 11400000.0,
          "finalCost": null
      },
      "schedule": {
          "plannedStart": "2023-05-15",
          "plannedEnd": "2026-10-15",
          "actualStart": "2023-05-20",
          "actualEnd": null,
          "inaugurationDate": null
      },
      "contract": {
          "entity": "Autarquia de Urbanização do Recife (URB Recife)",
          "contractor": "Geotécnica Engenharia e Fundações Eireli",
          "contractNumber": "Contrato URB nº 055/2023",
          "supervisor": "Eng. Juliana Lima (CREA 048756-PE)",
          "transparencyUrl": "https://dados.recife.pe.gov.br",
          "portalSource": "Portal da Transparência Recife / Programa Parceria Defesa Civil"
      },
      "progress": {
          "physicalPercent": 82,
          "plannedPercent": 85,
          "financialPercent": 80.0
      },
      "impact": "Tranquilidade e segurança de vida para 420 famílias cadastradas em área de encosta suscetível a escorregamentos.",
      "stoppageDetails": null,
      "photos": [
          {
              "url": "https://images.unsplash.com/photo-1541888946425-d0fbb18086f6?auto=format&fit=crop&w=1000&q=80",
              "caption": "Aplicação de concreto projetado na crista do morro",
              "date": "2026-08-05"
          }
      ],
      "documents": [
          {
              "name": "Relatório Geotécnico de Avaliação de Risco.pdf",
              "size": "6.7 MB",
              "date": "2023-04-10"
          },
          {
              "name": "Boletim de Fiscalização URB #14.pdf",
              "size": "3.9 MB",
              "date": "2026-08-01"
          }
      ],
      "timeline": [
          {
              "date": "20/05/2023",
              "title": "Início da Instalação",
              "desc": "Limpeza da vegetação em risco e assentamento dos grampos estruturais."
          }
      ]
  },

  {
      "id": "REC-012/24",
      "municipality": "recife",
      "title": "Implantação do Parque Urbano da Bacia do Pina no Antigo Aeroclube",
      "type": "Pública",
      "category": "Lazer e Meio Ambiente",
      "status": "andamento",
      "description": "Parque público em implantação com 11,9 hectares de área verde, pistas de corrida, ciclovias, quadras poliesportivas, skate park olímpico, píer contemplativo e lago de retenção hídrica.",
      "location": {
          "address": "Av. Eng. Antônio de Góes c/ Rua Tomé Gibson",
          "neighborhood": "Pina",
          "city": "Recife - PE",
          "lat": -8.089,
          "lng": -34.892
      },
      "budget": {
          "estimated": 62400000.0,
          "spent": 41800000.0,
          "finalCost": null
      },
      "schedule": {
          "plannedStart": "2023-11-01",
          "plannedEnd": "2026-12-30",
          "actualStart": "2023-11-10",
          "actualEnd": null,
          "inaugurationDate": null
      },
      "contract": {
          "entity": "Gabinete de Projetos Estratégicos / Prefeitura do Recife",
          "contractor": "Construtora Metropolitana S/A",
          "contractNumber": "Contrato nº 102/2023 - SEINFRA / PCR",
          "supervisor": "Eng. Gilberto Antunes (CREA 022340-PE)",
          "transparencyUrl": "https://transparencia.recife.pe.gov.br",
          "portalSource": "Portal da Transparência Recife / Grandes Obras Urbanas"
      },
      "progress": {
          "physicalPercent": 69,
          "plannedPercent": 72,
          "financialPercent": 66.9
      },
      "impact": "Ampliação da área verde qualificada por habitante na Zona Sul, além de conter enxurradas e oferecer espaço de lazer para milhares de recifenses.",
      "stoppageDetails": null,
      "photos": [
          {
              "url": "https://images.unsplash.com/photo-1545459720-aac8509eb02c?auto=format&fit=crop&w=1000&q=80",
              "caption": "Montagem das quadras esportivas e paisagismo arbóreo nativo",
              "date": "2026-09-02"
          }
      ],
      "documents": [
          {
              "name": "Edital e Projeto Paisagístico Completo.pdf",
              "size": "18.3 MB",
              "date": "2023-10-01"
          },
          {
              "name": "Medição de Serviços Físicos nº 11.pdf",
              "size": "5.1 MB",
              "date": "2026-08-30"
          }
      ],
      "timeline": [
          {
              "date": "10/11/2023",
              "title": "Terraplanagem Geral",
              "desc": "Desocupação do antigo campo de pouso e modelagem do lago."
          }
      ]
  },

  {
      "id": "REC-013/24",
      "municipality": "recife",
      "title": "Obras de Esgotamento Sanitário e Drenagem da UE 39 (Coque / Joana Bezerra)",
      "type": "Pública",
      "category": "Saneamento Básico",
      "status": "andamento",
      "description": "Implantação de redes coletoras de esgoto, ligações domiciliares, poços de visita estanques e estação elevatória para despoluição da bacia do Pina.",
      "location": {
          "address": "Comunidade do Coque, Unidade Executora 39",
          "neighborhood": "Ilha Joana Bezerra",
          "city": "Recife - PE",
          "lat": -8.069,
          "lng": -34.897
      },
      "budget": {
          "estimated": 26515593.3,
          "spent": 24492796.5,
          "finalCost": null
      },
      "schedule": {
          "plannedStart": "2022-04-10",
          "plannedEnd": "2026-09-30",
          "actualStart": "2022-04-18",
          "actualEnd": null,
          "inaugurationDate": null
      },
      "contract": {
          "entity": "URB Recife / Compesa",
          "contractor": "OTL Engenharia e Saneamento Ltda",
          "contractNumber": "Contrato nº 011/15 - URB / PCR",
          "supervisor": "Eng. Ricardo Vasconcelos (CREA 033219-PE)",
          "transparencyUrl": "https://dados.recife.pe.gov.br",
          "portalSource": "Portal de Dados Abertos Recife / Mapa de Obras URB"
      },
      "progress": {
          "physicalPercent": 93,
          "plannedPercent": 95,
          "financialPercent": 92.3
      },
      "impact": "Tratamento de 100% dos efluentes domésticos da comunidade do Coque, cessando despejo de esgoto in natura na bacia.",
      "stoppageDetails": null,
      "photos": [
          {
              "url": "https://images.unsplash.com/photo-1590486803833-1c5dc8ddd4c8?auto=format&fit=crop&w=1000&q=80",
              "caption": "Assentamento de tubulação PEAD de alta densidade",
              "date": "2026-07-15"
          }
      ],
      "documents": [
          {
              "name": "Termo de Ajustamento de Conduta e Projeto Compesa.pdf",
              "size": "6.8 MB",
              "date": "2022-03-25"
          }
      ],
      "timeline": [
          {
              "date": "18/04/2022",
              "title": "Início da Operação",
              "desc": "Abertura de valas e assentamento dos coletores principais."
          }
      ]
  },

  {
      "id": "JAB-005/24",
      "municipality": "jaboatao",
      "title": "Macrodrenagem, Revestimento e Alargamento da Calha do Canal da Muribeca",
      "type": "Pública",
      "category": "Infraestrutura",
      "status": "andamento",
      "description": "Alargamento da calha, assentamento de aduelas pré-moldadas de concreto, revestimento em placas de concreto e construção de via marginal para escoamento das águas no Conjunto Muribeca.",
      "location": {
          "address": "Av. Eixo da Integração c/ Rua da Matriz",
          "neighborhood": "Muribeca",
          "city": "Jaboatão dos Guararapes - PE",
          "lat": -8.188,
          "lng": -35.005
      },
      "budget": {
          "estimated": 29500000.0,
          "spent": 18700000.0,
          "finalCost": null
      },
      "schedule": {
          "plannedStart": "2024-02-15",
          "plannedEnd": "2026-11-30",
          "actualStart": "2024-03-01",
          "actualEnd": null,
          "inaugurationDate": null
      },
      "contract": {
          "entity": "Secretaria Municipal de Infraestrutura de Jaboatão",
          "contractor": "Construtora Guararapes Ltda",
          "contractNumber": "Contrato nº 018/2024 - SEINFRA/PMJG",
          "supervisor": "Eng. André Albuquerque (CREA 039120-PE)",
          "transparencyUrl": "https://portaldatransparencia.jaboatao.pe.gov.br",
          "portalSource": "Portal da Transparência de Jaboatão dos Guararapes"
      },
      "progress": {
          "physicalPercent": 63,
          "plannedPercent": 68,
          "financialPercent": 63.3
      },
      "impact": "Fim dos alagamentos periódicos no Conjunto Habitacional Muribeca e proteção patrimonial de mais de 30 mil moradores.",
      "stoppageDetails": null,
      "photos": [
          {
              "url": "https://images.unsplash.com/photo-1590486803833-1c5dc8ddd4c8?auto=format&fit=crop&w=1000&q=80",
              "caption": "Içamento e assentamento de aduelas de concreto de 3x2m",
              "date": "2026-08-18"
          }
      ],
      "documents": [
          {
              "name": "Edital Concorrência nº 004-2024 PMJG.pdf",
              "size": "7.9 MB",
              "date": "2024-01-10"
          },
          {
              "name": "Boletim de Medição Técnica #12.pdf",
              "size": "4.3 MB",
              "date": "2026-08-30"
          }
      ],
      "timeline": [
          {
              "date": "01/03/2024",
              "title": "Ordem de Início",
              "desc": "Demolição das antigas pontilhões precárias e início da dragagem do canal."
          }
      ]
  },

  {
      "id": "JAB-006/24",
      "municipality": "jaboatao",
      "title": "Obras de Engenharia Geotécnica, Muros de Contenção e Drenagem em Monte Verde e Ibura",
      "type": "Pública",
      "category": "Defesa Civil",
      "status": "andamento",
      "description": "Conjunto de obras de contenção definitiva de encostas com tecnologia de solo grampeado, drenagem profunda com drenos sub-horizontais e geomanta vegetal em Monte Verde.",
      "location": {
          "address": "Rua Chapada do Araripe, Alto Monte Verde",
          "neighborhood": "Monte Verde",
          "city": "Jaboatão dos Guararapes - PE",
          "lat": -8.142,
          "lng": -34.965
      },
      "budget": {
          "estimated": 18200000.0,
          "spent": 12400000.0,
          "finalCost": null
      },
      "schedule": {
          "plannedStart": "2024-01-15",
          "plannedEnd": "2026-10-31",
          "actualStart": "2024-01-28",
          "actualEnd": null,
          "inaugurationDate": null
      },
      "contract": {
          "entity": "Secretaria Municipal de Infraestrutura e Defesa Civil de Jaboatão",
          "contractor": "Terrapleno Engenharia e Contenções Ltda",
          "contractNumber": "Contrato nº 029/2024 - SEINFRA/PMJG",
          "supervisor": "Eng. Sérgio Ramos (CREA 027810-PE)",
          "transparencyUrl": "https://portaldatransparencia.jaboatao.pe.gov.br",
          "portalSource": "TCE-PE TomeConta / Portal da Transparência PMJG"
      },
      "progress": {
          "physicalPercent": 71,
          "plannedPercent": 75,
          "financialPercent": 68.1
      },
      "impact": "Estabilização definitiva de setor histórico de deslizamentos, garantindo a permanência segura das famílias em suas casas.",
      "stoppageDetails": null,
      "photos": [
          {
              "url": "https://images.unsplash.com/photo-1541888946425-d0fbb18086f6?auto=format&fit=crop&w=1000&q=80",
              "caption": "Projeção de concreto e instalação de drenos sub-horizontais",
              "date": "2026-07-22"
          }
      ],
      "documents": [
          {
              "name": "Relatório Geotécnico de Estabilidade de Taludes.pdf",
              "size": "8.5 MB",
              "date": "2023-12-15"
          }
      ],
      "timeline": [
          {
              "date": "28/01/2024",
              "title": "Mobilização das Equipes",
              "desc": "Instalação de andaimes suspensos e perfuração das ancoragens."
          }
      ]
  },

  {
      "id": "JAB-007/24",
      "municipality": "jaboatao",
      "title": "Requalificação Urbanística, Ciclovia e Engorda da Orla de Piedade e Candeias",
      "type": "Pública",
      "category": "Urbanização",
      "status": "andamento",
      "description": "Engorda artificial da faixa de praia, reconstrução total do calçadão com ciclovia contínua, iluminação em LED fotovoltaico, quiosques padronizados e rampas de acesso à praia.",
      "location": {
          "address": "Av. Bernardo Vieira de Melo (trecho Piedade - Candeias)",
          "neighborhood": "Piedade",
          "city": "Jaboatão dos Guararapes - PE",
          "lat": -8.172,
          "lng": -34.916
      },
      "budget": {
          "estimated": 24100000.0,
          "spent": 20200000.0,
          "finalCost": null
      },
      "schedule": {
          "plannedStart": "2023-08-10",
          "plannedEnd": "2026-11-15",
          "actualStart": "2023-08-20",
          "actualEnd": null,
          "inaugurationDate": null
      },
      "contract": {
          "entity": "Secretaria Executiva de Turismo e Obras Urbanas / PMJG",
          "contractor": "Litoral Engenharia e Infraestrutura S/A",
          "contractNumber": "Contrato nº 041/2023 - PMJG",
          "supervisor": "Eng. Mariana Dubeux (CREA 051280-PE)",
          "transparencyUrl": "https://portaldatransparencia.jaboatao.pe.gov.br",
          "portalSource": "Portal da Transparência Jaboatão / PNCP 041/2023"
      },
      "progress": {
          "physicalPercent": 84,
          "plannedPercent": 88,
          "financialPercent": 83.8
      },
      "impact": "Valorização da orla turística marítima e proteção contra o avanço da maré sobre o patrimônio público.",
      "stoppageDetails": null,
      "photos": [
          {
              "url": "https://images.unsplash.com/photo-1545459720-aac8509eb02c?auto=format&fit=crop&w=1000&q=80",
              "caption": "Novo calçadão com piso drenante e ciclovia vermelha demarcada",
              "date": "2026-09-08"
          }
      ],
      "documents": [
          {
              "name": "Licença Ambiental CPRH nº 065-2023.pdf",
              "size": "5.7 MB",
              "date": "2023-07-20"
          },
          {
              "name": "Medição de Serviços Físicos #16.pdf",
              "size": "4.2 MB",
              "date": "2026-08-30"
          }
      ],
      "timeline": [
          {
              "date": "20/08/2023",
              "title": "Início da Dragagem e Engorda",
              "desc": "Aterro hidráulico com sedimentos marítimos licenciados."
          }
      ]
  },

  {
      "id": "OLI-005/24",
      "municipality": "olinda",
      "title": "Obras de Macrodrenagem, Revestimento e Implantação da Via Marginal do Canal do Fragoso / Lava Tripa",
      "type": "Pública",
      "category": "Infraestrutura",
      "status": "andamento",
      "description": "Maior intervenção de drenagem urbana de Olinda com canal em seção retangular de concreto armado de 45m de largura, contenção e implantação das vias marginais conectando a PE-15 à PE-01.",
      "location": {
          "address": "Canal do Fragoso, trecho Bultrins - Jardim Atlântico",
          "neighborhood": "Bultrins",
          "city": "Olinda - PE",
          "lat": -7.995,
          "lng": -34.848
      },
      "budget": {
          "estimated": 58400000.0,
          "spent": 41200000.0,
          "finalCost": null
      },
      "schedule": {
          "plannedStart": "2023-06-01",
          "plannedEnd": "2026-12-15",
          "actualStart": "2023-06-12",
          "actualEnd": null,
          "inaugurationDate": null
      },
      "contract": {
          "entity": "CEHAB-PE / Secretaria de Infraestrutura de Olinda",
          "contractor": "Consórcio Fragoso Infraestrutura / Ferreira Guedes",
          "contractNumber": "Contrato CEHAB/SEINFRA nº 012/2023",
          "supervisor": "Eng. Rodrigo Albuquerque (CREA 031456-PE)",
          "transparencyUrl": "https://portaldatransparencia.gov.br/localidades/2609600-olinda",
          "portalSource": "TCE-PE TomeConta / Portal da Transparência Olinda"
      },
      "progress": {
          "physicalPercent": 70,
          "plannedPercent": 75,
          "financialPercent": 70.5
      },
      "impact": "Fim dos transbordamentos crônicos na bacia do Fragoso, beneficiando diretamente mais de 150 mil moradores de Olinda.",
      "stoppageDetails": null,
      "photos": [
          {
              "url": "https://images.unsplash.com/photo-1590486803833-1c5dc8ddd4c8?auto=format&fit=crop&w=1000&q=80",
              "caption": "Revestimento em concreto das paredes laterais do Canal do Fragoso",
              "date": "2026-08-12"
          }
      ],
      "documents": [
          {
              "name": "Projeto Executivo de Macrodrenagem do Fragoso.pdf",
              "size": "15.4 MB",
              "date": "2023-05-10"
          },
          {
              "name": "Boletim de Medição #15 - Fiscalização CEHAB.pdf",
              "size": "5.6 MB",
              "date": "2026-07-28"
          }
      ],
      "timeline": [
          {
              "date": "12/06/2023",
              "title": "Retomada Integrada",
              "desc": "Mobilização das novas máquinas de concretagem contínua."
          }
      ]
  },

  {
      "id": "OLI-006/24",
      "municipality": "olinda",
      "title": "Implantação da II Perimetral Metropolitana Norte e Requalificação da Av. Presidente Kennedy",
      "type": "Pública",
      "category": "Mobilidade Urbana",
      "status": "andamento",
      "description": "Transformação completa do corredor viário da Av. Presidente Kennedy com novo sistema de drenagem em galeria dupla, nova pista em pavimento asfáltico resistente, paradas no canteiro central e iluminação.",
      "location": {
          "address": "Av. Presidente Kennedy, Peixinhos",
          "neighborhood": "Peixinhos",
          "city": "Olinda - PE",
          "lat": -8.012,
          "lng": -34.868
      },
      "budget": {
          "estimated": 34200000.0,
          "spent": 25600000.0,
          "finalCost": null
      },
      "schedule": {
          "plannedStart": "2023-09-01",
          "plannedEnd": "2026-10-30",
          "actualStart": "2023-09-15",
          "actualEnd": null,
          "inaugurationDate": null
      },
      "contract": {
          "entity": "Secretaria de Infraestrutura e Serviços Públicos de Olinda",
          "contractor": "Paviserv Engenharia Ltda",
          "contractNumber": "Contrato nº 033/2023 - SEINFRA/Olinda",
          "supervisor": "Eng. Patrícia Fontes (CREA 046129-PE)",
          "transparencyUrl": "https://portaldatransparencia.gov.br/localidades/2609600-olinda",
          "portalSource": "Portal da Transparência de Olinda / Licitações PMO"
      },
      "progress": {
          "physicalPercent": 75,
          "plannedPercent": 80,
          "financialPercent": 74.8
      },
      "impact": "Eliminação de pontos históricos de alagamento que paralisavam o comércio de Peixinhos e a circulação de 40 linhas de ônibus.",
      "stoppageDetails": null,
      "photos": [
          {
              "url": "https://images.unsplash.com/photo-1578328819058-b69f3a3b0f6b?auto=format&fit=crop&w=1000&q=80",
              "caption": "Pavimentação asfáltica e implantação de meio-fio em Peixinhos",
              "date": "2026-07-30"
          }
      ],
      "documents": [
          {
              "name": "Edital Concorrência Pública 008-2023.pdf",
              "size": "8.8 MB",
              "date": "2023-08-01"
          }
      ],
      "timeline": [
          {
              "date": "15/09/2023",
              "title": "Início da Galeria Dupla",
              "desc": "Escavação profunda para assentamento dos tubos de 1500mm."
          }
      ]
  },

  {
      "id": "OLI-007/24",
      "municipality": "olinda",
      "title": "Contenção de Encostas com Solo Grampeado e Escadarias Drenantes em Sapucaia e Aguazinha",
      "type": "Pública",
      "category": "Defesa Civil",
      "status": "andamento",
      "description": "Execução de solo grampeado com concreto projetado, drenagem superficial escalonada e escadaria com acessibilidade e iluminação nos morros de Sapucaia.",
      "location": {
          "address": "Alto do Sol, Sapucaia",
          "neighborhood": "Sapucaia",
          "city": "Olinda - PE",
          "lat": -8.001,
          "lng": -34.872
      },
      "budget": {
          "estimated": 21800000.0,
          "spent": 16900000.0,
          "finalCost": null
      },
      "schedule": {
          "plannedStart": "2023-04-10",
          "plannedEnd": "2026-09-30",
          "actualStart": "2023-04-20",
          "actualEnd": null,
          "inaugurationDate": null
      },
      "contract": {
          "entity": "Secretaria de Defesa Civil e Infraestrutura de Olinda",
          "contractor": "Geofix Contenções e Fundações Ltda",
          "contractNumber": "Contrato nº 019/2023 - PMO",
          "supervisor": "Eng. Thiago Bezerra (CREA 039750-PE)",
          "transparencyUrl": "https://portaldatransparencia.gov.br/localidades/2609600-olinda",
          "portalSource": "TCE-PE TomeConta / Portal da Transparência de Olinda"
      },
      "progress": {
          "physicalPercent": 78,
          "plannedPercent": 82,
          "financialPercent": 77.5
      },
      "impact": "Segurança contra desmoronamentos para mais de 750 residências no topo e sopé do morro.",
      "stoppageDetails": null,
      "photos": [
          {
              "url": "https://images.unsplash.com/photo-1541888946425-d0fbb18086f6?auto=format&fit=crop&w=1000&q=80",
              "caption": "Muro de contenção em concreto armado e escadaria drenante",
              "date": "2026-08-15"
          }
      ],
      "documents": [
          {
              "name": "Parecer Técnico de Estabilidade Geotécnica.pdf",
              "size": "6.1 MB",
              "date": "2023-03-30"
          }
      ],
      "timeline": [
          {
              "date": "20/04/2023",
              "title": "Início das Perfurações",
              "desc": "Instalação da perfuratriz pneumática no talude superior."
          }
      ]
  },

  {
      "id": "CAR-005/24",
      "municipality": "caruaru",
      "title": "Implantação do Parque Linear Via Parque e Anel Viário Leste de Caruaru",
      "type": "Pública",
      "category": "Mobilidade e Lazer",
      "status": "andamento",
      "description": "Implantação do Parque Linear urbano sobre o antigo ramal ferroviário cortando a cidade de leste a oeste, com ciclovia, pistas de cooper, iluminação fotovoltaica em LED, praças e conexão viária ao Anel Leste.",
      "location": {
          "address": "Eixo Ferroviário Central, trecho Petrópolis - Maurício de Nassau",
          "neighborhood": "Maurício de Nassau",
          "city": "Caruaru - PE",
          "lat": -8.281,
          "lng": -35.972
      },
      "budget": {
          "estimated": 38000000.0,
          "spent": 27500000.0,
          "finalCost": null
      },
      "schedule": {
          "plannedStart": "2023-07-01",
          "plannedEnd": "2026-11-20",
          "actualStart": "2023-07-15",
          "actualEnd": null,
          "inaugurationDate": null
      },
      "contract": {
          "entity": "Secretaria de Infraestrutura Urbana e Obras de Caruaru (SEINFRA)",
          "contractor": "Agreste Engenharia e Obras Ltda",
          "contractNumber": "Contrato nº 021/2023 - SEINFRA/PMC",
          "supervisor": "Eng. Gustavo Silveira (CREA 035290-PE)",
          "transparencyUrl": "https://caruaru.pe.gov.br/portal-da-transparencia/",
          "portalSource": "Portal da Transparência de Caruaru (caruaru.pe.gov.br)"
      },
      "progress": {
          "physicalPercent": 72,
          "plannedPercent": 75,
          "financialPercent": 72.3
      },
      "impact": "Criação do maior corredor ecológico e cicloviário contínuo do interior de Pernambuco, integrando 8 bairros populosos.",
      "stoppageDetails": null,
      "photos": [
          {
              "url": "https://images.unsplash.com/photo-1545459720-aac8509eb02c?auto=format&fit=crop&w=1000&q=80",
              "caption": "Trecho da ciclofaixa vermelha e calçadas integradas da Via Parque",
              "date": "2026-08-10"
          }
      ],
      "documents": [
          {
              "name": "Edital de Licitação PMC Concorrência 005-2023.pdf",
              "size": "10.4 MB",
              "date": "2023-06-01"
          },
          {
              "name": "Medição de Obras Urbanas #14.pdf",
              "size": "4.9 MB",
              "date": "2026-07-25"
          }
      ],
      "timeline": [
          {
              "date": "15/07/2023",
              "title": "Início da Retirada dos Trilhos",
              "desc": "Remoção dos antigos dormentes e terraplanagem do leito."
          }
      ]
  },

  {
      "id": "CAR-006/24",
      "municipality": "caruaru",
      "title": "Macrodrenagem e Saneamento Integrado da Bacia Hidrográfica do Rio Ipojuca no Perímetro Urbano",
      "type": "Pública",
      "category": "Saneamento Básico",
      "status": "andamento",
      "description": "Despoluição e recuperação das margens do Rio Ipojuca no trecho urbano de Caruaru, com interceptores de esgoto, contenção com rip-rap e parques alagáveis de amortecimento de cheias.",
      "location": {
          "address": "Margem Urbana do Rio Ipojuca, Petrópolis",
          "neighborhood": "Petrópolis",
          "city": "Caruaru - PE",
          "lat": -8.288,
          "lng": -35.965
      },
      "budget": {
          "estimated": 22500000.0,
          "spent": 15300000.0,
          "finalCost": null
      },
      "schedule": {
          "plannedStart": "2023-10-01",
          "plannedEnd": "2026-12-10",
          "actualStart": "2023-10-14",
          "actualEnd": null,
          "inaugurationDate": null
      },
      "contract": {
          "entity": "Secretaria de Infraestrutura e Serviços Públicos de Caruaru",
          "contractor": "Central de Infraestrutura de Pernambuco S/A",
          "contractNumber": "Contrato nº 044/2023 - PMC",
          "supervisor": "Eng. Luciana Macedo (CREA 043810-PE)",
          "transparencyUrl": "https://caruaru.pe.gov.br/portal-da-transparencia/",
          "portalSource": "TCE-PE TomeConta / Portal da Transparência Caruaru"
      },
      "progress": {
          "physicalPercent": 68,
          "plannedPercent": 70,
          "financialPercent": 68.0
      },
      "impact": "Tratamento de águas fluviais e combate a enchentes que afetavam a feira de Caruaru e bairros lindeiros.",
      "stoppageDetails": null,
      "photos": [
          {
              "url": "https://images.unsplash.com/photo-1590486803833-1c5dc8ddd4c8?auto=format&fit=crop&w=1000&q=80",
              "caption": "Instalação dos interceptores tronco ao longo da margem",
              "date": "2026-06-20"
          }
      ],
      "documents": [
          {
              "name": "Projeto de Bacia e Impacto Ambiental CPRH.pdf",
              "size": "8.2 MB",
              "date": "2023-09-15"
          }
      ],
      "timeline": [
          {
              "date": "14/10/2023",
              "title": "Início da Implantação",
              "desc": "Abertura do canal guia e início da dragagem do leito arenoso."
          }
      ]
  },

  {
      "id": "PET-005/24",
      "municipality": "petrolina",
      "title": "Pavimentação Asfáltica em CBUQ e Drenagem de 40 Ruas na Zona Norte (Dom Avelar e João de Deus)",
      "type": "Pública",
      "category": "Mobilidade Urbana",
      "status": "andamento",
      "description": "Asfaltamento maciço de vias urbanas de terra batida na Zona Norte de Petrolina, incluindo rede pluvial com bueiros inteligentes e passeios com calçadas ecológicas.",
      "location": {
          "address": "Av. Principal do Dom Avelar c/ Rua 12",
          "neighborhood": "Dom Avelar",
          "city": "Petrolina - PE",
          "lat": -9.365,
          "lng": -40.485
      },
      "budget": {
          "estimated": 26300000.0,
          "spent": 19800000.0,
          "finalCost": null
      },
      "schedule": {
          "plannedStart": "2023-08-10",
          "plannedEnd": "2026-10-31",
          "actualStart": "2023-08-25",
          "actualEnd": null,
          "inaugurationDate": null
      },
      "contract": {
          "entity": "Secretaria de Desenvolvimento Urbano e Habitação (SEDURBS / PMP)",
          "contractor": "Vale do São Francisco Pavimentação Ltda",
          "contractNumber": "Contrato SEDURBS nº 062/2023",
          "supervisor": "Eng. Samuel Rodrigues (CREA 038910-PE)",
          "transparencyUrl": "https://petrolina.pe.gov.br/portal-da-transparencia/",
          "portalSource": "Portal da Transparência de Petrolina / PNCP"
      },
      "progress": {
          "physicalPercent": 75,
          "plannedPercent": 78,
          "financialPercent": 75.2
      },
      "impact": "Término da poeira e lama para mais de 35.000 moradores dos bairros Dom Avelar, João de Deus e Mandacaru.",
      "stoppageDetails": null,
      "photos": [
          {
              "url": "https://images.unsplash.com/photo-1578328819058-b69f3a3b0f6b?auto=format&fit=crop&w=1000&q=80",
              "caption": "Massa asfáltica quente (CBUQ) sendo espalhada pela vibroacabadora",
              "date": "2026-08-01"
          }
      ],
      "documents": [
          {
              "name": "Edital Concorrência SEDURBS 014-2023.pdf",
              "size": "6.7 MB",
              "date": "2023-07-15"
          }
      ],
      "timeline": [
          {
              "date": "25/08/2023",
              "title": "Início da Terraplanagem",
              "desc": "Nivelamento e compactação da base de brita graduada."
          }
      ]
  },

  {
      "id": "PET-006/24",
      "municipality": "petrolina",
      "title": "Implantação do Parque Fluvial da Orla do Rio São Francisco e Ciclovia Beira-Rio",
      "type": "Pública",
      "category": "Lazer e Turismo",
      "status": "andamento",
      "description": "Revitalização da Orla 1 e 2 de Petrolina às margens do Rio São Francisco, com píer de atracação para passeios fluviais, nova ciclovia contínua, iluminação cenográfica e restaurantes gastronômicos padronizados.",
      "location": {
          "address": "Av. Cardoso de Sá, Orla Fluvial",
          "neighborhood": "Centro",
          "city": "Petrolina - PE",
          "lat": -9.398,
          "lng": -40.505
      },
      "budget": {
          "estimated": 17500000.0,
          "spent": 11200000.0,
          "finalCost": null
      },
      "schedule": {
          "plannedStart": "2024-02-01",
          "plannedEnd": "2026-12-15",
          "actualStart": "2024-02-18",
          "actualEnd": null,
          "inaugurationDate": null
      },
      "contract": {
          "entity": "Secretaria de Infraestrutura e Mobilidade de Petrolina",
          "contractor": "Sanfranciscana Construtora e Urbanismo S/A",
          "contractNumber": "Contrato SEDURBS nº 081/2023",
          "supervisor": "Eng. Daniela Coelho (CREA 045190-PE)",
          "transparencyUrl": "https://petrolina.pe.gov.br/portal-da-transparencia/",
          "portalSource": "Portal da Transparência de Petrolina (petrolina.pe.gov.br)"
      },
      "progress": {
          "physicalPercent": 64,
          "plannedPercent": 68,
          "financialPercent": 64.0
      },
      "impact": "Fomento ao turismo ribeirinho do Vale do São Francisco e ampliação dos espaços esportivos ao ar livre.",
      "stoppageDetails": null,
      "photos": [
          {
              "url": "https://images.unsplash.com/photo-1545459720-aac8509eb02c?auto=format&fit=crop&w=1000&q=80",
              "caption": "Construção do deck de madeira tratada e mureta com vista para o Velho Chico",
              "date": "2026-07-19"
          }
      ],
      "documents": [
          {
              "name": "Licença Ambiental CPRH e Marinha do Brasil.pdf",
              "size": "9.4 MB",
              "date": "2024-01-20"
          }
      ],
      "timeline": [
          {
              "date": "18/02/2024",
              "title": "Instalação do Canteiro",
              "desc": "Início da concretagem do piso da ciclovia e guarda-corpos."
          }
      ]
  },

  {
      "id": "IPO-003/24",
      "municipality": "ipojuca",
      "title": "Duplicação, Iluminação em LED e Ciclovia da Rodovia de Acesso a Porto de Galinhas (PE-009)",
      "type": "Pública",
      "category": "Mobilidade Urbana",
      "status": "andamento",
      "description": "Duplicação da rodovia PE-009 no trecho urbano de conexão entre a sede de Ipojuca, Nossa Senhora do Ó e Porto de Galinhas, com ciclovia segregada, acostamento e rotatórias de retorno.",
      "location": {
          "address": "Rodovia PE-009, km 12 ao km 21",
          "neighborhood": "Porto de Galinhas",
          "city": "Ipojuca - PE",
          "lat": -8.498,
          "lng": -35.002
      },
      "budget": {
          "estimated": 35800000.0,
          "spent": 26400000.0,
          "finalCost": null
      },
      "schedule": {
          "plannedStart": "2023-05-10",
          "plannedEnd": "2026-11-30",
          "actualStart": "2023-05-20",
          "actualEnd": null,
          "inaugurationDate": null
      },
      "contract": {
          "entity": "Secretaria Especial de Infraestrutura de Ipojuca / DER-PE",
          "contractor": "Rodovias de Pernambuco S/A",
          "contractNumber": "Contrato nº 017/2023 - SEINFRA/PMI",
          "supervisor": "Eng. Renato Correia (CREA 037812-PE)",
          "transparencyUrl": "https://transparencia.ipojuca.pe.gov.br",
          "portalSource": "Portal da Transparência de Ipojuca / TCE-PE"
      },
      "progress": {
          "physicalPercent": 74,
          "plannedPercent": 78,
          "financialPercent": 73.7
      },
      "impact": "Fim dos congestionamentos quilométricos na alta temporada de turismo em Porto de Galinhas e redução de acidentes.",
      "stoppageDetails": null,
      "photos": [
          {
              "url": "https://images.unsplash.com/photo-1578328819058-b69f3a3b0f6b?auto=format&fit=crop&w=1000&q=80",
              "caption": "Segunda pista asfaltada e canteiro central com postes solares",
              "date": "2026-08-28"
          }
      ],
      "documents": [
          {
              "name": "Convênio DER-PE e Prefeitura de Ipojuca.pdf",
              "size": "7.3 MB",
              "date": "2023-04-12"
          }
      ],
      "timeline": [
          {
              "date": "20/05/2023",
              "title": "Início da Terraplanagem da Pista Sul",
              "desc": "Limpeza da faixa de domínio e terraplanagem."
          }
      ]
  },

  {
      "id": "IPO-004/24",
      "municipality": "ipojuca",
      "title": "Saneamento Básico, Drenagem Pluvial e Pavimentação Intertravada em Camela e Nossa Senhora do Ó",
      "type": "Pública",
      "category": "Saneamento Básico",
      "status": "andamento",
      "description": "Implantação de galerias de drenagem, redes coletoras de esgoto domiciliares e pavimentação com blocos intertravados em 22 vias dos distritos de Camela e N. S. do Ó.",
      "location": {
          "address": "Rua Bela Vista e vias do entorno",
          "neighborhood": "Camela",
          "city": "Ipojuca - PE",
          "lat": -8.423,
          "lng": -35.045
      },
      "budget": {
          "estimated": 16400000.0,
          "spent": 10800000.0,
          "finalCost": null
      },
      "schedule": {
          "plannedStart": "2023-11-15",
          "plannedEnd": "2026-10-30",
          "actualStart": "2023-11-28",
          "actualEnd": null,
          "inaugurationDate": null
      },
      "contract": {
          "entity": "Secretaria Especial de Infraestrutura de Ipojuca",
          "contractor": "Ipojuca Saneamento e Engenharia Ltda",
          "contractNumber": "Contrato nº 039/2023 - PMI",
          "supervisor": "Eng. Vanessa Queiroz (CREA 049102-PE)",
          "transparencyUrl": "https://transparencia.ipojuca.pe.gov.br",
          "portalSource": "Portal da Transparência de Ipojuca (transparencia.ipojuca.pe.gov.br)"
      },
      "progress": {
          "physicalPercent": 66,
          "plannedPercent": 70,
          "financialPercent": 65.8
      },
      "impact": "Eliminação de esgoto a céu aberto e melhoria da saúde pública para mais de 18 mil moradores dos distritos.",
      "stoppageDetails": null,
      "photos": [
          {
              "url": "https://images.unsplash.com/photo-1545459720-aac8509eb02c?auto=format&fit=crop&w=1000&q=80",
              "caption": "Assentamento de piso intertravado após conclusão da rede de esgoto",
              "date": "2026-07-14"
          }
      ],
      "documents": [
          {
              "name": "Edital Tomada de Preços 019-2023 PMI.pdf",
              "size": "5.9 MB",
              "date": "2023-10-05"
          }
      ],
      "timeline": [
          {
              "date": "28/11/2023",
              "title": "Início das Escavações",
              "desc": "Instalação da primeira caixa coletora pluvial em Camela."
          }
      ]
  },

  {
      "id": "GAR-003/24",
      "municipality": "garanhuns",
      "title": "Requalificação Paisagística, Iluminação Cênica e Revitalização do Parque Euclides Dourado",
      "type": "Pública",
      "category": "Turismo e Lazer",
      "status": "andamento",
      "description": "Revitalização completa do Parque Euclides Dourado (Parque dos Eucaliptos), com pista de caminhada em piso emborrachado drenante, pistas de skate, restauração da lagoa e iluminação em LED.",
      "location": {
          "address": "Parque Euclides Dourado, Av. Rui Barbosa",
          "neighborhood": "Heliópolis",
          "city": "Garanhuns - PE",
          "lat": -8.887,
          "lng": -36.482
      },
      "budget": {
          "estimated": 12300000.0,
          "spent": 9600000.0,
          "finalCost": null
      },
      "schedule": {
          "plannedStart": "2023-08-01",
          "plannedEnd": "2026-11-10",
          "actualStart": "2023-08-15",
          "actualEnd": null,
          "inaugurationDate": null
      },
      "contract": {
          "entity": "Secretaria Municipal de Infraestrutura de Garanhuns",
          "contractor": "Agreste Meridional Construções Ltda",
          "contractNumber": "Contrato nº 023/2023 - PMG",
          "supervisor": "Eng. Lucas Siqueira (CREA 039801-PE)",
          "transparencyUrl": "https://transparencia.garanhuns.pe.gov.br",
          "portalSource": "Portal da Transparência de Garanhuns / TCE-PE"
      },
      "progress": {
          "physicalPercent": 78,
          "plannedPercent": 82,
          "financialPercent": 78.0
      },
      "impact": "Fortalecimento do turismo de inverno e do Festival de Inverno de Garanhuns (FIG), com espaço sustentável e seguro.",
      "stoppageDetails": null,
      "photos": [
          {
              "url": "https://images.unsplash.com/photo-1545459720-aac8509eb02c?auto=format&fit=crop&w=1000&q=80",
              "caption": "Nova pista de corrida e canteiros floridos do parque",
              "date": "2026-08-20"
          }
      ],
      "documents": [
          {
              "name": "Edital Concorrência 003-2023 PMG.pdf",
              "size": "6.1 MB",
              "date": "2023-07-01"
          }
      ],
      "timeline": [
          {
              "date": "15/08/2023",
              "title": "Início da Revitalização",
              "desc": "Poda fitossanitária preventiva e drenagem da lagoa central."
          }
      ]
  },

  {
      "id": "PAU-003/24",
      "municipality": "paulista",
      "title": "Engorda da Faixa de Areia e Contenção Marítima com Enrocamento e Gabiões na Orla do Janga",
      "type": "Pública",
      "category": "Infraestrutura",
      "status": "andamento",
      "description": "Engorda da faixa litorânea de praia e execução de quebra-mar em enrocamento aderente e colchão reno para amortecimento da energia das ondas na Praia do Janga.",
      "location": {
          "address": "Av. Beira Mar, altura da Rua Bom Jesus",
          "neighborhood": "Janga",
          "city": "Paulista - PE",
          "lat": -7.935,
          "lng": -34.829
      },
      "budget": {
          "estimated": 28600000.0,
          "spent": 19400000.0,
          "finalCost": null
      },
      "schedule": {
          "plannedStart": "2023-09-10",
          "plannedEnd": "2026-11-30",
          "actualStart": "2023-09-22",
          "actualEnd": null,
          "inaugurationDate": null
      },
      "contract": {
          "entity": "Secretaria de Infraestrutura e Serviços Públicos de Paulista",
          "contractor": "Litoral Norte Engenharia Ltda",
          "contractNumber": "Contrato nº 026/2023 - PMPA",
          "supervisor": "Eng. Roberta Menezes (CREA 047120-PE)",
          "transparencyUrl": "https://transparencia.paulista.pe.gov.br",
          "portalSource": "Portal da Transparência de Paulista / TCE-PE TomeConta"
      },
      "progress": {
          "physicalPercent": 68,
          "plannedPercent": 72,
          "financialPercent": 67.8
      },
      "impact": "Proteção costeira contra o avanço das ressacas oceânicas sobre a avenida beira-mar e edificações.",
      "stoppageDetails": null,
      "photos": [
          {
              "url": "https://images.unsplash.com/photo-1590486803833-1c5dc8ddd4c8?auto=format&fit=crop&w=1000&q=80",
              "caption": "Assentamento dos blocos de pedra do enrocamento de proteção costeira",
              "date": "2026-08-05"
          }
      ],
      "documents": [
          {
              "name": "Licença Prévia e de Instalação CPRH Paulista.pdf",
              "size": "8.1 MB",
              "date": "2023-08-15"
          }
      ],
      "timeline": [
          {
              "date": "22/09/2023",
              "title": "Início da Colocação de Pedras",
              "desc": "Descarga marítima das pedras de basalto para o quebra-mar."
          }
      ]
  }
,
  // ══════════════════════════════════════════════════════════════
  //  REDE COMPAZ — Centros Comunitários da Paz (Recife - PCR)
  // ══════════════════════════════════════════════════════════════
  {
    id: "REC-COMPAZ-001",
    title: "Compaz Governador Eduardo Campos (Alto Santa Terezinha / Linha do Tiro)",
    type: "Pública",
    category: "Educação & Saúde",
    status: "concluida",
    description: "Primeira unidade da Rede COMPAZ — Centro Comunitário da Paz. Conta com biblioteca Afrânio Godoy, maior dojô de artes marciais vinculado a projeto social do estado, quadras poliesportivas, auditório, cursos profissionalizantes e serviços do CRAS e Procon.",
    location: {
      address: "Av. Aníbal Benévolo, s/n – Alto Santa Terezinha (Linha do Tiro)",
      neighborhood: "Linha do Tiro",
      city: "Recife - PE",
      lat: -8.0215,
      lng: -34.9108
    },
    budget: { estimated: 28500000, spent: 28500000, finalCost: 28500000 },
    schedule: { plannedStart: "2015-01-01", plannedEnd: "2016-03-15", actualStart: "2015-01-01", actualEnd: "2016-03-15", inaugurationDate: "2016-03-15" },
    contract: { entity: "Prefeitura do Recife / Secretaria de Habitação", contractor: "Construtora Paulistano Ltda", contractNumber: "CT-PCR-2015/0012", supervisor: "Eng. Roberto Farias (CREA 071233-PE)" },
    progress: { physicalPercent: 100, plannedPercent: 100, financialPercent: 100 },
    impact: "Mais de 15.000 atendimentos por mês em serviços sociais, culturais e esportivos para moradores de Linha do Tiro e regiões vizinhas.",
    stoppageDetails: null,
    photos: [
      { url: "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1000&q=80", caption: "Fachada do Compaz Eduardo Campos – Alto Santa Terezinha", date: "2016-03-15" }
    ],
    documents: [
      { name: "Projeto Arquitetônico COMPAZ Eduardo Campos.pdf", size: "12.4 MB", date: "2015-02-10" },
      { name: "Contrato CT-PCR-2015/0012.pdf", size: "4.1 MB", date: "2015-01-20" }
    ],
    timeline: [
      { date: "15/01/2015", title: "Publicação do Edital", desc: "Concorrência pública para construção do primeiro COMPAZ da rede." },
      { date: "15/03/2016", title: "Inauguração", desc: "Inauguração da primeira unidade da Rede COMPAZ pelo Prefeito do Recife." }
    ],
    cityKey: "recife"
  },
  {
    id: "REC-COMPAZ-002",
    title: "Compaz Escritor Ariano Suassuna (Cordeiro / Bongi)",
    type: "Pública",
    category: "Educação & Saúde",
    status: "concluida",
    description: "Segunda unidade da Rede COMPAZ. Centro multifuncional com biblioteca, UTEC (Unidade de Tecnologia na Educação e Cidadania), quadras poliesportivas, piscina, espaço cultural e serviços sociais do CRAS e CREAS.",
    location: {
      address: "Av. General San Martin, 1208 – Cordeiro (Bongi)",
      neighborhood: "Cordeiro",
      city: "Recife - PE",
      lat: -8.0789,
      lng: -34.9256
    },
    budget: { estimated: 31200000, spent: 31200000, finalCost: 31200000 },
    schedule: { plannedStart: "2016-01-01", plannedEnd: "2017-03-20", actualStart: "2016-01-01", actualEnd: "2017-03-20", inaugurationDate: "2017-03-20" },
    contract: { entity: "Prefeitura do Recife / EMLURB", contractor: "Construtora Recifense S/A", contractNumber: "CT-PCR-2016/0021", supervisor: "Eng. Ana Paula Melo (CREA 082145-PE)" },
    progress: { physicalPercent: 100, plannedPercent: 100, financialPercent: 100 },
    impact: "Atende mais de 12.000 pessoas/mês nas regiões de Cordeiro, Bongi e Prado com serviços integrados de educação, esporte, lazer e proteção social.",
    stoppageDetails: null,
    photos: [
      { url: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1000&q=80", caption: "Interior do Compaz Ariano Suassuna – área de convivência", date: "2017-03-20" }
    ],
    documents: [
      { name: "Contrato CT-PCR-2016/0021.pdf", size: "3.8 MB", date: "2016-01-15" }
    ],
    timeline: [
      { date: "20/03/2017", title: "Inauguração", desc: "Segunda unidade da Rede COMPAZ inaugurada em Cordeiro." }
    ],
    cityKey: "recife"
  },
  {
    id: "REC-COMPAZ-003",
    title: "Compaz Governador Miguel Arraes (Caxangá / Madalena)",
    type: "Pública",
    category: "Educação & Saúde",
    status: "concluida",
    description: "Terceira unidade da Rede COMPAZ. Situada na Av. Caxangá, integra serviços sociais, biblioteca, auditório, espaços de formação profissional e atividades culturais para moradores da Madalena, Torre e regiões próximas.",
    location: {
      address: "Av. Caxangá, 653 – Madalena / Caxangá",
      neighborhood: "Madalena",
      city: "Recife - PE",
      lat: -8.0531,
      lng: -34.9385
    },
    budget: { estimated: 34700000, spent: 34700000, finalCost: 34700000 },
    schedule: { plannedStart: "2018-06-01", plannedEnd: "2019-12-10", actualStart: "2018-06-01", actualEnd: "2019-12-10", inaugurationDate: "2019-12-10" },
    contract: { entity: "Prefeitura do Recife", contractor: "Construtora Recifense S/A", contractNumber: "CT-PCR-2018/0044", supervisor: "Eng. Carlos Henrique Lima (CREA 093271-PE)" },
    progress: { physicalPercent: 100, plannedPercent: 100, financialPercent: 100 },
    impact: "Mais de 18.000 atendimentos/mês. Referência nacional em urbanismo social com foco em prevenção à violência e inclusão digital.",
    stoppageDetails: null,
    photos: [
      { url: "https://images.unsplash.com/photo-1486325212027-8081e485255e?auto=format&fit=crop&w=1000&q=80", caption: "Área esportiva do Compaz Miguel Arraes – Caxangá", date: "2019-12-10" }
    ],
    documents: [
      { name: "Contrato CT-PCR-2018/0044.pdf", size: "4.3 MB", date: "2018-06-05" }
    ],
    timeline: [
      { date: "10/12/2019", title: "Inauguração", desc: "Terceira unidade COMPAZ inaugura na Av. Caxangá." }
    ],
    cityKey: "recife"
  },
  {
    id: "REC-COMPAZ-004",
    title: "Compaz Dom Hélder Câmara (Ilha Joana Bezerra / Coque)",
    type: "Pública",
    category: "Educação & Saúde",
    status: "concluida",
    description: "Quarta unidade da Rede COMPAZ, localizada na Ilha Joana Bezerra (Coque), uma das áreas mais vulneráveis do Recife. Integra serviços de saúde, assistência social, educação e esporte, com piscina semiolímpica e quadras cobertas.",
    location: {
      address: "Rua Lourenço de Sá, 140 – Ilha Joana Bezerra",
      neighborhood: "Coque",
      city: "Recife - PE",
      lat: -8.0712,
      lng: -34.8921
    },
    budget: { estimated: 29800000, spent: 29800000, finalCost: 29800000 },
    schedule: { plannedStart: "2019-01-01", plannedEnd: "2020-08-15", actualStart: "2019-01-01", actualEnd: "2020-08-15", inaugurationDate: "2020-08-15" },
    contract: { entity: "Prefeitura do Recife / EMLURB", contractor: "Construtora Pernambucana Ltda", contractNumber: "CT-PCR-2019/0033", supervisor: "Eng. Maria Josenilda Ferreira (CREA 104892-PE)" },
    progress: { physicalPercent: 100, plannedPercent: 100, financialPercent: 100 },
    impact: "Transformação social no Coque: 10.000+ atendimentos/mês em uma das áreas com maior índice de vulnerabilidade social de Recife.",
    stoppageDetails: null,
    photos: [
      { url: "https://images.unsplash.com/photo-1570126618953-d437176e8c79?auto=format&fit=crop&w=1000&q=80", caption: "Compaz Dom Hélder Câmara – Coque / Ilha Joana Bezerra", date: "2020-08-15" }
    ],
    documents: [
      { name: "Contrato CT-PCR-2019/0033.pdf", size: "3.9 MB", date: "2019-01-10" }
    ],
    timeline: [
      { date: "15/08/2020", title: "Inauguração", desc: "Quarta unidade COMPAZ inaugura no Coque." }
    ],
    cityKey: "recife"
  },
  {
    id: "REC-COMPAZ-005",
    title: "Compaz Professor Paulo Freire (Ibura / Cohab)",
    type: "Pública",
    category: "Educação & Saúde",
    status: "concluida",
    description: "Quinta unidade da Rede COMPAZ, inaugurada em março de 2024 no Ibura. Conta com centro de saúde, espaço Clarice Lispector (Sala da Mulher), piscina semiolímpica, laboratório de informática, biblioteca e quadras poliesportivas.",
    location: {
      address: "Ladeira da Cohab, 10 – Ibura (UR-01 / Cohab)",
      neighborhood: "Ibura",
      city: "Recife - PE",
      lat: -8.1265,
      lng: -34.9478
    },
    budget: { estimated: 42300000, spent: 42300000, finalCost: 42300000 },
    schedule: { plannedStart: "2022-04-01", plannedEnd: "2024-03-15", actualStart: "2022-04-01", actualEnd: "2024-03-15", inaugurationDate: "2024-03-15" },
    contract: { entity: "Prefeitura do Recife", contractor: "Construtora Recife Obras S/A", contractNumber: "CT-PCR-2022/0017", supervisor: "Eng. Fábio Rodrigues Neto (CREA 118762-PE)" },
    progress: { physicalPercent: 100, plannedPercent: 100, financialPercent: 100 },
    impact: "Mais de 20.000 atendimentos/mês projetados. Primeira unidade com Centro de Atendimento à Pessoa com Deficiência (PCD) integrado.",
    stoppageDetails: null,
    photos: [
      { url: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1000&q=80", caption: "Compaz Paulo Freire – área esportiva e piscina semiolímpica", date: "2024-03-15" }
    ],
    documents: [
      { name: "Contrato CT-PCR-2022/0017.pdf", size: "5.2 MB", date: "2022-04-05" }
    ],
    timeline: [
      { date: "01/04/2022", title: "Início das Obras", desc: "Início da construção do Compaz Paulo Freire no Ibura." },
      { date: "15/03/2024", title: "Inauguração", desc: "Quinta unidade COMPAZ inaugurada. Maior da rede em área construída." }
    ],
    cityKey: "recife"
  },
  {
    id: "REC-COMPAZ-006",
    title: "Compaz Atriz Leda Alves (Pina / Aeroclube)",
    type: "Pública",
    category: "Educação & Saúde",
    status: "concluida",
    description: "Sexta e mais recente unidade da Rede COMPAZ, localizada na área do antigo Aeroclube, em Pina. Inaugurada em junho de 2024, possui piscina semiolímpica, Centro de Atendimento PCD, sala de dança, auditório e todos os serviços sociais integrados.",
    location: {
      address: "Rua José Rodrigues, 586 – Pina (Área do Aeroclube)",
      neighborhood: "Pina",
      city: "Recife - PE",
      lat: -8.1095,
      lng: -34.8958
    },
    budget: { estimated: 48700000, spent: 48700000, finalCost: 48700000 },
    schedule: { plannedStart: "2022-08-01", plannedEnd: "2024-06-20", actualStart: "2022-08-01", actualEnd: "2024-06-20", inaugurationDate: "2024-06-20" },
    contract: { entity: "Prefeitura do Recife / EMLURB", contractor: "Construtora Pernambucana Ltda", contractNumber: "CT-PCR-2022/0031", supervisor: "Eng. Priscila Wanderley (CREA 123904-PE)" },
    progress: { physicalPercent: 100, plannedPercent: 100, financialPercent: 100 },
    impact: "Revitalização da área do Aeroclube com equipamento público de alto impacto social. Referência nacional em urbanismo social — 25.000+ atendimentos/mês projetados.",
    stoppageDetails: null,
    photos: [
      { url: "https://images.unsplash.com/photo-1555881400-74d7acaacd8b?auto=format&fit=crop&w=1000&q=80", caption: "Compaz Leda Alves – Pina / área do antigo Aeroclube", date: "2024-06-20" }
    ],
    documents: [
      { name: "Contrato CT-PCR-2022/0031.pdf", size: "5.8 MB", date: "2022-08-10" }
    ],
    timeline: [
      { date: "01/08/2022", title: "Início das Obras", desc: "Início da construção na área do Aeroclube, Pina." },
      { date: "20/06/2024", title: "Inauguração", desc: "Sexta unidade COMPAZ inaugurada. Centro de Atendimento PCD integrado." }
    ],
    cityKey: "recife"
  }
];

const DEFAULT_OUVIDORIA = [
  {
      "protocol": "OUV-CABO-2026-1044",
      "obraId": "SEOBP-001/24",
      "obraTitle": "Pavimentação, Drenagem Pluvial e Acessibilidade do Loteamento Cidade Garapu (Lote 2)",
      "name": "Severino Silva dos Santos",
      "email": "severino.santos@email.com",
      "category": "Solicitação de Informação",
      "message": "Gostaria de saber quando as máquinas de pavimentação em paver chegarão à Rua 18 do Cidade Garapu, pois no mapa da prefeitura constava início neste trimestre.",
      "date": "2026-10-05T10:14:00",
      "status": "Respondida",
      "response": "Prezado morador, a Secretaria Executiva de Obras Públicas informa que os serviços de drenagem da Rua 18 estão programados para início em 25/10, com pavimentação intertravada na sequência."
  },

  {
      "protocol": "OUV-CABO-2026-1188",
      "obraId": "SEOBP-004/23",
      "obraTitle": "Canal de Macrodrenagem e Drenagem da Bacia da Destilaria / Torrinha",
      "name": "Ana Cláudia Ferreira",
      "email": "ana.ferreira.cabo@email.com",
      "category": "Denúncia de Paralisação ou Atraso",
      "message": "O canteiro da Destilaria está parado e com mato alto, causando risco de mosquitos para a vizinhança. Quando a prefeitura vai retomar o canal?",
      "date": "2026-10-09T15:30:00",
      "status": "Em Análise",
      "response": "A fiscalização sanitária municipal realizou vistoria e limpeza preventiva no trecho em 11/10. O processo licitatório para nova empresa executora está em fase final de homologação."
  },

  {
      "protocol": "OUV-CABO-2026-1215",
      "obraId": "SEOBP-002/24",
      "obraTitle": "Construção do Centro Comunitário pela Vida (Convive) - Ponte dos Carvalhos",
      "name": "Marcos Vinícius de Andrade",
      "email": "marcos.andrade@email.com",
      "category": "Sugestão ou Elogio",
      "message": "Excelente iniciativa a construção do Convive em Ponte dos Carvalhos. Sugiro que a quadra tenha horários abertos para a comunidade aos sábados.",
      "date": "2026-10-12T08:45:00",
      "status": "Respondida",
      "response": "Sugestão acolhida com entusiasmo! O regulamento de uso comunitário dos finais de semana já está sendo elaborado junto às lideranças comunitárias do Engenho Ilha."
  },

  {
      "protocol": "OUV-REC-2026-2011",
      "obraId": "REC-007/24",
      "obraTitle": "Requalificação dos Passeios Públicos e Calçadas Acessíveis em Diversas Vias (Lote 02 - Zona Sul)",
      "name": "Maria Clara de Holanda",
      "email": "maria.holanda.rec@email.com",
      "category": "Elogio e Sugestão",
      "message": "Parabenizo a PCR pelas calçadas acessíveis em Boa Viagem! Gostaria de sugerir o mesmo tratamento para a Rua Capitão Zuzinha e transversais de pedestres.",
      "date": "2026-10-18T11:20:00",
      "status": "Respondida",
      "response": "A URB Recife agradece a manifestação! Informamos que o trecho da Rua Capitão Zuzinha já está contemplado no Lote 03 de requalificação viária com início programado para o próximo ciclo."
  },

  {
      "protocol": "OUV-JAB-2026-3042",
      "obraId": "JAB-005/24",
      "obraTitle": "Macrodrenagem, Revestimento e Alargamento da Calha do Canal da Muribeca",
      "name": "Carlos Eduardo Lima",
      "email": "carlos.muribeca@email.com",
      "category": "Solicitação de Informação",
      "message": "Gostaria de saber qual o prazo de conclusão da via marginal do canal que dá acesso ao conjunto habitacional, pois facilitará muito o tráfego escolar.",
      "date": "2026-10-22T09:15:00",
      "status": "Respondida",
      "response": "Prezado cidadão, a SEINFRA Jaboatão esclarece que a pavimentação da via marginal está prevista para ser entregue até novembro/2026, com iluminação em LED já instalada."
  },

  {
      "protocol": "OUV-OLI-2026-4089",
      "obraId": "OLI-005/24",
      "obraTitle": "Obras de Macrodrenagem, Revestimento e Implantação da Via Marginal do Canal do Fragoso / Lava Tripa",
      "name": "Gilberto Siqueira",
      "email": "gilberto.olinda@email.com",
      "category": "Acompanhamento Cidadão",
      "message": "Observamos a equipe trabalhando firme no trecho dos Bultrins. Parabéns pela obra tão esperada por nós moradores!",
      "date": "2026-10-25T14:40:00",
      "status": "Respondida",
      "response": "A Prefeitura de Olinda e a CEHAB agradecem o acompanhamento da população. A fiscalização segue atuante para garantir a entrega no cronograma contratual."
  },

  {
      "protocol": "OUV-CAR-2026-5120",
      "obraId": "CAR-005/24",
      "obraTitle": "Implantação do Parque Linear Via Parque e Anel Viário Leste de Caruaru",
      "name": "Juliana Silveira",
      "email": "juliana.caruaru@email.com",
      "category": "Sugestão",
      "message": "A ciclovia da Via Parque ficou maravilhosa! Sugiro mais lixeiras de coleta seletiva ao longo do trecho do Maurício de Nassau.",
      "date": "2026-10-27T16:05:00",
      "status": "Respondida",
      "response": "Agradecemos a excelente sugestão! A SEINFRA Caruaru já emitiu ordem de serviço para instalação de 30 novos conjuntos de lixeiras ecológicas ao longo do trecho."
  }
];
