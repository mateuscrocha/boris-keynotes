export const deckMeta = {
  title: "Bóris para comunidades pagas",
  shortTitle: "comunidades pagas",
  description:
    "Apresentação comercial e estratégica do Bóris para comunidades pagas com problema de retenção e valor percebido.",
  presenter: "Mateus Rocha",
  organization: "Bóris",
  footerLabel: "Bóris para comunidades pagas",
};

export type SlideBackground = "cream" | "sand" | "charcoal";

type BaseSlide = {
  id: number;
  title: string;
  background?: SlideBackground;
  showChrome?: boolean;
};

export type CoverSlide = BaseSlide & {
  template: "cover";
  kicker: string;
  headline: string;
  subheadline: string;
  imageSrc?: string;
  imageAlt?: string;
  tags: string[];
};

export type ProfileSlide = BaseSlide & {
  template: "profile";
  kicker: string;
  headline: string;
  paragraphs: string[];
  facts: string[];
};

export type AgendaSlide = BaseSlide & {
  template: "agenda";
  kicker: string;
  headline: string;
  items: string[];
};

export type StatementSlide = BaseSlide & {
  template: "statement";
  kicker: string;
  headline: string;
  body: string;
  points: string[];
  numberMark?: string;
};

export type ColumnsSlide = BaseSlide & {
  template: "columns";
  kicker: string;
  headline: string;
  leftTitle: string;
  leftItems: string[];
  rightTitle: string;
  rightItems: string[];
};

export type CardsSlide = BaseSlide & {
  template: "cards";
  kicker: string;
  headline: string;
  cards: Array<{
    title: string;
    body: string;
    tone?: "orange" | "sand" | "dark" | "green";
  }>;
};

export type MetricsSlide = BaseSlide & {
  template: "metrics";
  kicker: string;
  headline: string;
  intro: string;
  metrics: Array<{
    value: string;
    label: string;
    note: string;
  }>;
};

export type StepsSlide = BaseSlide & {
  template: "steps";
  kicker: string;
  headline: string;
  steps: Array<{
    title: string;
    body: string;
  }>;
  visualSrc?: string;
  visualAlt?: string;
  visualLabel?: string;
  visualCaption?: string;
};

export type FAQSlide = BaseSlide & {
  template: "faq";
  kicker: string;
  headline: string;
  questions: Array<{
    question: string;
    answer: string;
  }>;
};

export type CaseStudySlide = BaseSlide & {
  template: "case-study";
  kicker: string;
  headline: string;
  summary: string;
  challenge: string;
  approach: string;
  outcome: string;
};

export type TimelineSlide = BaseSlide & {
  template: "timeline";
  kicker: string;
  headline: string;
  events: Array<{
    period: string;
    title: string;
    body: string;
  }>;
};

export type ProofStripSlide = BaseSlide & {
  template: "proof-strip";
  kicker: string;
  headline: string;
  items: Array<{
    title: string;
    detail: string;
  }>;
};

export type BigNumberSlide = BaseSlide & {
  template: "big-number";
  kicker: string;
  value: string;
  label: string;
  body: string;
  imageSrc?: string;
  imageAlt?: string;
  supportingPoints: string[];
};

export type TestimonialSlide = BaseSlide & {
  template: "testimonial";
  kicker: string;
  quote: string;
  author: string;
  role: string;
  detail: string;
  clientLogoSrc?: string;
  clientLogoAlt?: string;
  clientWordmark?: string;
  imageSrc?: string;
  imageAlt?: string;
  imagePosition?: string;
  evidencePoints?: string[];
};

export type ComparisonPlusSlide = BaseSlide & {
  template: "comparison-plus";
  kicker: string;
  headline: string;
  leftTitle: string;
  leftBody: string;
  leftImageSrc?: string;
  leftImageAlt?: string;
  rightTitle: string;
  rightBody: string;
  rightImageSrc?: string;
  rightImageAlt?: string;
  recommendation: string;
};

export type ImageFocusSlide = BaseSlide & {
  template: "image-focus";
  kicker: string;
  headline: string;
  body: string;
  imageSrc?: string;
  imageAlt?: string;
  mediaLabel: string;
  caption: string;
};

export type LogoWallSlide = BaseSlide & {
  template: "logo-wall";
  kicker: string;
  headline: string;
  logos: string[];
  footerNote: string;
};

export type TeamGridSlide = BaseSlide & {
  template: "team-grid";
  kicker: string;
  headline: string;
  members: Array<{
    name: string;
    role: string;
    detail: string;
  }>;
};

export type PricingSlide = BaseSlide & {
  template: "pricing";
  kicker: string;
  headline: string;
  plans: Array<{
    name: string;
    price: string;
    detail: string;
    highlight?: boolean;
  }>;
};

export type QuoteSlide = BaseSlide & {
  template: "quote";
  quote: string;
  author: string;
  role: string;
};

export type ClosingSlide = BaseSlide & {
  template: "closing";
  kicker: string;
  headline: string;
  body: string;
  contacts: string[];
};

export type DeckSlide =
  | CoverSlide
  | ProfileSlide
  | AgendaSlide
  | StatementSlide
  | ColumnsSlide
  | CardsSlide
  | MetricsSlide
  | StepsSlide
  | FAQSlide
  | CaseStudySlide
  | TimelineSlide
  | ProofStripSlide
  | BigNumberSlide
  | TestimonialSlide
  | ComparisonPlusSlide
  | ImageFocusSlide
  | LogoWallSlide
  | TeamGridSlide
  | PricingSlide
  | QuoteSlide
  | ClosingSlide;

export const slides: DeckSlide[] = [
  {
    id: 1,
    title: "abertura",
    template: "cover",
    background: "cream",
    showChrome: false,
    kicker: "Bóris para comunidades pagas",
    headline: "Quando o valor da comunidade\nfica opaco,\na retenção sofre.",
    subheadline:
      "O Bóris transforma conversa em leitura acionável para ajudar sua operação a sustentar valor percebido e retenção.",
    imageSrc: "/generated/boris/boris-slide-command-center-clean.png",
    imageAlt: "Bóris diante de uma central de leitura operacional",
    tags: ["retenção", "valor percebido"],
  },
  {
    id: 2,
    title: "agenda",
    template: "agenda",
    background: "cream",
    kicker: "Roteiro",
    headline: "O que você vai ver aqui.",
    items: [
      "onde o valor da comunidade costuma se perder",
      "como o Bóris entra sem virar ruído",
      "que tipo de leitura ele devolve para sua operação",
      "como isso ajuda a sustentar retenção",
    ],
  },
  {
    id: 3,
    title: "tese",
    template: "big-number",
    background: "sand",
    kicker: "Tese central",
    value: "1",
    label: "sinal ignorado já basta\npara o valor percebido cair",
    body: "Em uma comunidade paga, a saída raramente começa no pagamento. Ela começa quando o valor deixa de ficar claro no dia a dia.",
    imageSrc: "/generated/boris/boris-slide-03-signals-v2.png",
    imageAlt: "Bóris observando sinais e padrões da comunidade",
    supportingPoints: [
      "movimento não é valor percebido",
      "atividade sozinha não garante retenção",
      "sem leitura, a operação reage tarde",
    ],
  },
  {
    id: 4,
    title: "antes e depois",
    template: "comparison-plus",
    background: "cream",
    kicker: "A virada que importa",
    headline:
      "O Bóris não entra para automatizar tudo.\nEntra para dar clareza de leitura ao grupo.",
    leftTitle: "Sem Bóris",
    leftBody:
      "A comunidade conversa, mas a operação ainda depende de percepção, memória e reação tardia.",
    leftImageSrc: "/generated/boris/boris-slide-04-group-without-v2.png",
    leftImageAlt: "Grupo vazio e triste, com baixa energia e pouca conversa",
    rightTitle: "Com Bóris",
    rightBody:
      "A conversa vira leitura acionável: temas aparecem, sinais ficam visíveis e a operação ganha direção.",
    rightImageSrc: "/generated/boris/boris-slide-04-group-with-boris-v3.png",
    rightImageAlt: "Bóris interagindo com uma comunidade ativa e conectada",
    recommendation: "O valor aparece quando a conversa passa a orientar decisão.",
  },
  {
    id: 5,
    title: "onde o valor se perde",
    template: "metrics",
    background: "sand",
    kicker: "Sintomas do problema",
    headline: "A perda de valor percebido\naparece em sinais bem visíveis.",
    intro:
      "Antes da renovação ficar em risco, o problema costuma aparecer como padrão mal lido dentro da comunidade.",
    metrics: [
      {
        value: "01",
        label: "Onboarding fraco",
        note: "A pessoa entra, mas não entende como participar bem nem o que deveria extrair dali.",
      },
      {
        value: "02",
        label: "Curadoria reativa",
        note: "A comunidade fala, mas dúvidas e dores não viram pauta ou ação na velocidade certa.",
      },
      {
        value: "03",
        label: "Sinais invisíveis",
        note: "Esfriamento, recorrência e perda de contexto passam despercebidos até o valor percebido já ter caído.",
      },
    ],
  },
  {
    id: 6,
    title: "cena da comunidade",
    template: "image-focus",
    background: "charcoal",
    kicker: "O grupo como fonte de leitura",
    headline: "O Bóris precisa entrar\ncomo presença de leitura,\nnão como mais ruído.",
    body: "Na sua operação, o valor cresce quando o Bóris escuta melhor a comunidade e devolve sinais com clareza prática.",
    imageSrc: "/generated/product-crops/group-messages-slide-crop.png",
    imageAlt: "Tela do Bóris mostrando a leitura do feed de mensagens do grupo",
    mediaLabel: "Leitura do grupo",
    caption:
      "O feed de mensagens ajuda a localizar contexto, recorrência e trechos específicos sem perder o fio do grupo.",
  },
  {
    id: 7,
    title: "o que o boris faz",
    template: "steps",
    background: "cream",
    kicker: "Como o Bóris entra",
    headline: "O Bóris entra como leitura\nque ajuda sua operação a agir.",
    steps: [
      {
        title: "1. Lê o que se repete",
        body: "Transforma conversa em temas, dores e sinais que sua equipe consegue enxergar.",
      },
      {
        title: "2. Organiza valor percebido",
        body: "Mostra onde a comunidade entrega valor e onde esse valor está ficando opaco.",
      },
      {
        title: "3. Apoia a próxima ação",
        body: "Leitura melhor vira pauta, ritual e ação prática de reativação.",
      },
      {
        title: "4. Reduz leitura no escuro",
        body: "Sua operação sai da sensação e passa a agir com mais direção.",
      },
    ],
    visualSrc: "/generated/product-crops/group-overview-slide-crop.png",
    visualAlt: "Painel do grupo no Bóris com métricas de participação e crescimento",
    visualLabel: "Painel do grupo",
    visualCaption:
      "A leitura operacional do grupo mostra pulso, participação e crescimento no mesmo lugar.",
  },
  {
    id: 8,
    title: "b2mamy",
    template: "testimonial",
    background: "cream",
    kicker: "Caso real",
    quote:
      "Quando a leitura do grupo fica mais clara, a curadoria para de correr atrás do fluxo e volta a conduzir a comunidade.",
    author: "B2Mamy",
    role: "Comunidade que precisava enxergar melhor dores recorrentes, contexto e temperatura do grupo",
    detail:
      "No piloto, a conversa começa a virar leitura útil para pauta, relacionamento e ação de retenção, em vez de continuar só como volume difícil de interpretar.",
    clientWordmark: "B2Mamy",
    imageSrc: "/generated/boris/boris-slide-08-b2mamy-proof-v3.png",
    imageAlt: "Bóris interagindo com uma comunidade engajada",
    imagePosition: "72% center",
    evidencePoints: [
      "leitura mais clara de recorrência",
      "curadoria com menos reação tardia",
      "mais contexto antes da decisão",
    ],
  },
  {
    id: 9,
    title: "sinais de valor",
    template: "big-number",
    background: "sand",
    kicker: "O que precisa mudar logo no começo",
    value: "3",
    label: "sinais de que a leitura\ncomeçou a gerar valor",
    body: "O sinal certo não é o grupo parecer mais organizado. É sua operação começar a decidir melhor, reagir antes e conduzir com mais clareza.",
    imageSrc: "/generated/boris/boris-slide-09-value-signals-v2.png",
    imageAlt: "Bóris lendo sinais da comunidade para apoiar ação antecipada",
    supportingPoints: [
      "a equipe enxerga recorrência antes do problema escalar",
      "a curadoria escolhe melhor o que vira ação",
      "a liderança decide com mais contexto e menos improviso",
    ],
  },
  {
    id: 10,
    title: "implantacao",
    template: "steps",
    background: "cream",
    kicker: "Primeiro ciclo de uso",
    headline: "A entrada do Bóris\nprecisa ser leve\ne prática.",
    steps: [
      {
        title: "1. Escolher o grupo e o objetivo",
        body: "Definir com você qual grupo entra primeiro e qual problema está mais vivo agora.",
      },
      {
        title: "2. Começar a leitura do grupo",
        body: "Deixar o Bóris captar sinais, dúvidas, temas e mudanças de ritmo sem trocar de canal.",
      },
      {
        title: "3. Gerar devolutiva acionável",
        body: "Transformar o que apareceu em leitura simples e próximos passos claros.",
      },
      {
        title: "4. Revisar o efeito",
        body: "Revisar com você se a leitura virou ação real e aumentou clareza.",
      },
    ],
    visualSrc: "/generated/product-crops/boris-resumo-whatsapp-slide-crop.png",
    visualAlt: "Bóris entregando resumo diário no WhatsApp do grupo",
    visualLabel: "Resumo no WhatsApp",
    visualCaption:
      "A devolutiva precisa chegar leve, no canal certo e pronta para virar próxima ação.",
  },
  {
    id: 11,
    title: "entrada comercial",
    template: "pricing",
    background: "cream",
    kicker: "Modelo de entrada sugerido",
    headline: "Começar pequeno.\nValidar rápido.\nDecidir com clareza.",
    plans: [
      {
        name: "Diagnóstico",
        price: "R$ 0",
        detail:
          "Leitura inicial do grupo, da dor principal e do momento da sua operação para entender se existe aderência real antes de avançar.",
      },
      {
        name: "Trial seletivo",
        price: "7 dias",
        detail:
          "Primeiro ciclo guiado em um grupo com dor clara para validar utilidade prática, devolutiva e ganho de leitura com baixo risco.",
        highlight: true,
      },
      {
        name: "Bóris Essencial",
        price: "R$ 150",
        detail:
          "Por grupo por mês, para operações que já enxergaram valor no piloto e querem manter leitura contínua de retenção e valor percebido.",
      },
    ],
  },
  {
    id: 12,
    title: "faq",
    template: "proof-strip",
    background: "cream",
    kicker: "Objeções prováveis",
    headline: "O que vale deixar claro\ndesde o começo.",
    items: [
      {
        title: "Não substitui a community manager",
        detail: "O Bóris entra como leitura e apoio à decisão, não como substituição da curadoria.",
      },
      {
        title: "Não resolve churn sozinho",
        detail:
          "Ele ajuda sua equipe a enxergar melhor o grupo para agir antes, com mais contexto.",
      },
      {
        title: "Não precisa virar app pesado",
        detail: "O ponto é entrar de forma leve, conectado ao WhatsApp e com devolutiva prática.",
      },
      {
        title: "Precisa de uso recorrente",
        detail:
          "O valor aparece quando sua operação incorpora a leitura do Bóris no ritual da comunidade.",
      },
    ],
  },
  {
    id: 13,
    title: "fechamento visual",
    template: "image-focus",
    background: "sand",
    kicker: "Leitura com presença",
    headline: "Quando sua comunidade é lida melhor,\na retenção depende menos\ndo improviso.",
    body: "Essa é a presença que o Bóris busca construir com você: clareza, calma operacional e capacidade de transformar conversa em direção.",
    imageSrc: "/generated/boris/boris-slide-closing-premium.png",
    imageAlt: "Bóris em uma cena de fechamento premium, sugerindo clareza e direção",
    mediaLabel: "Fechamento visual",
    caption:
      "Imagem de encerramento para reforçar sofisticação, leitura e confiança sem virar ruído visual.",
  },
  {
    id: 14,
    title: "fechamento",
    template: "closing",
    background: "charcoal",
    showChrome: false,
    kicker: "Próximo passo",
    headline: "Se a comunidade já conversa,\no próximo passo é transformar isso\nem retenção.",
    body: "O Bóris entra para dar leitura ao que sua comunidade já produz todos os dias. A questão não é se existe conversa. É se a sua operação já consegue transformar essa conversa em permanência.",
    contacts: [
      "diagnóstico inicial do grupo",
      "trial guiado de 7 dias",
      "decisão sobre continuidade",
    ],
  },
];
