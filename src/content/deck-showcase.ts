export const deckMeta = {
  title: "Template de apresentação",
  shortTitle: "template de slides",
  description:
    "Base reutilizável para palestras, propostas, aulas, workshops e apresentações institucionais.",
  presenter: "Seu nome",
  organization: "Sua marca",
  footerLabel: "template padrão",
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
  supportingPoints: string[];
};

export type TestimonialSlide = BaseSlide & {
  template: "testimonial";
  kicker: string;
  quote: string;
  author: string;
  role: string;
  detail: string;
};

export type ComparisonPlusSlide = BaseSlide & {
  template: "comparison-plus";
  kicker: string;
  headline: string;
  leftTitle: string;
  leftBody: string;
  rightTitle: string;
  rightBody: string;
  recommendation: string;
};

export type ImageFocusSlide = BaseSlide & {
  template: "image-focus";
  kicker: string;
  headline: string;
  body: string;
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
    kicker: "Conversa prática",
    headline: "Substitua este título\npela ideia central da sua\n[[apresentação]].",
    subheadline:
      "Use esta primeira tela para deixar claro, em poucos segundos, o que a audiência vai entender, sentir ou decidir ao final.",
    tags: ["Seu nome", "sua marca ou cargo"],
  },
  {
    id: 2,
    title: "apresentação",
    template: "profile",
    background: "cream",
    kicker: "Quem está conduzindo",
    headline: "Apresente a pessoa, a empresa ou o ponto de vista que sustenta o resto do deck.",
    paragraphs: [
      "Esta área funciona bem para uma mini-bio, uma tese de autoridade, uma origem pessoal ou um motivo real para você estar falando sobre o tema.",
      "A ideia não é listar currículo inteiro. É construir confiança com clareza, ritmo e presença.",
    ],
    facts: ["Cargo ou papel", "Experiência relevante", "Projeto principal", "Resultado marcante"],
  },
  {
    id: 3,
    title: "agenda",
    template: "agenda",
    background: "cream",
    kicker: "Roteiro",
    headline: "Mostre o caminho para orientar a audiência.",
    items: [
      "Contexto ou provocação inicial",
      "Leitura do problema ou da oportunidade",
      "Método, framework ou narrativa principal",
      "Casos, exemplos ou demonstrações",
      "Fechamento com próximos passos",
    ],
  },
  {
    id: 4,
    title: "tese",
    template: "statement",
    background: "charcoal",
    kicker: "A mensagem central",
    headline: "Toda apresentação forte tem uma frase que organiza o resto.",
    body:
      "Use este slide para nomear a tese, a virada de perspectiva ou a verdade simples que você quer fixar antes de entrar nos detalhes.",
    points: [
      "curto e memorável",
      "forte o bastante para ser citado",
      "simples o bastante para guiar o restante do deck",
    ],
    numberMark: "01",
  },
  {
    id: 5,
    title: "comparação",
    template: "columns",
    background: "cream",
    kicker: "Antes e depois",
    headline: "Ótimo para comparar abordagens, cenários, caminhos ou decisões.",
    leftTitle: "Como normalmente acontece",
    leftItems: [
      "Muito contexto solto",
      "Baixa clareza de prioridade",
      "Decisão atrasada",
      "A mensagem principal se perde",
    ],
    rightTitle: "Como você quer propor",
    rightItems: [
      "Narrativa mais enxuta",
      "Hierarquia forte",
      "Leitura rápida",
      "Conclusão que sustenta ação",
    ],
  },
  {
    id: 6,
    title: "blocos",
    template: "cards",
    background: "cream",
    kicker: "O caso · ao vivo",
    headline: "Use este tipo quando você quiser mostrar\n[[três frentes]] de trabalho com clareza.",
    cards: [
      {
        title: "Pensar",
        body: "Estruture a ideia: nome, promessa, público e a mensagem central do convite.",
        tone: "orange",
      },
      {
        title: "Construir",
        body: "Mostre a peça, a página, a proposta ou o fluxo que transforma intenção em algo concreto.",
        tone: "sand",
      },
      {
        title: "Criar",
        body: "Feche com os materiais de ativação: visuais, divulgação, síntese ou desdobramentos.",
        tone: "green",
      },
    ],
  },
  {
    id: 7,
    title: "métricas",
    template: "metrics",
    background: "cream",
    kicker: "Leitura rápida",
    headline: "Use este slide para destacar números, sinais ou resultados que merecem atenção imediata.",
    intro:
      "Não precisa ser dashboard. Pode ser só uma leitura clara do que importa agora, com números que ajudam a orientar a conversa.",
    metrics: [
      { value: "3", label: "frentes principais", note: "pensar, construir e criar" },
      { value: "30min", label: "janela de atenção", note: "tempo que você precisa sustentar com clareza" },
      { value: "1 tese", label: "mensagem central", note: "o que a audiência deve lembrar no fim" },
    ],
  },
  {
    id: 8,
    title: "etapas",
    template: "steps",
    background: "cream",
    kicker: "Processo",
    headline: "Quando fizer sentido, transforme a apresentação em um caminho de etapas.",
    steps: [
      {
        title: "Ler o contexto",
        body: "Abra com a situação real, a tensão ou a oportunidade que justifica a conversa.",
      },
      {
        title: "Escolher a direção",
        body: "Mostre a tese, o recorte ou a decisão principal que organiza o raciocínio.",
      },
      {
        title: "Dar forma",
        body: "Traga exemplos, materiais, proposta, execução ou experiência concreta.",
      },
      {
        title: "Fechar com ação",
        body: "Deixe claro o próximo passo, o convite ou o movimento esperado depois do deck.",
      },
    ],
  },
  {
    id: 9,
    title: "objeções",
    template: "faq",
    background: "sand",
    kicker: "Perguntas que aparecem",
    headline: "Um bom template também precisa acomodar objeções, dúvidas e alinhamentos rápidos.",
    questions: [
      {
        question: "Preciso usar todos os tipos de slide?",
        answer: "Não. A ideia é montar só a combinação que ajuda sua narrativa.",
      },
      {
        question: "Posso manter o mesmo visual em propostas e palestras?",
        answer: "Sim. O segredo é ajustar densidade, copy e ordem, não trocar toda a linguagem visual.",
      },
      {
        question: "Quando vale usar cards?",
        answer: "Quando houver blocos equivalentes de informação. Se não houver, prefira composição mais aberta.",
      },
    ],
  },
  {
    id: 10,
    title: "caso",
    template: "case-study",
    background: "sand",
    kicker: "Estudo de caso",
    headline: "Use este formato quando você precisar contar uma história curta de problema, caminho e resultado.",
    summary:
      "Esse tipo funciona bem para mostrar aplicação real sem virar textão. Você enquadra o caso, explica a lógica e fecha com o efeito percebido.",
    challenge: "O cenário estava confuso, a mensagem se perdia e ninguém conseguia decidir com velocidade.",
    approach: "A proposta foi reduzir ruído, reorganizar a narrativa e transformar a apresentação em um roteiro mais legível.",
    outcome: "O resultado foi uma leitura mais clara, mais confiança na condução e um próximo passo mais evidente.",
  },
  {
    id: 11,
    title: "timeline",
    template: "timeline",
    background: "cream",
    kicker: "Linha do tempo",
    headline: "Quando houver sequência temporal, mostre o avanço de forma direta e visual.",
    events: [
      {
        period: "Etapa 1",
        title: "Descoberta",
        body: "Mapeie contexto, objetivo, audiência e restrições.",
      },
      {
        period: "Etapa 2",
        title: "Construção",
        body: "Organize narrativa, tipos de slide e exemplos-chave.",
      },
      {
        period: "Etapa 3",
        title: "Refino",
        body: "Ajuste ritmo, destaque, hierarquia e clareza final.",
      },
    ],
  },
  {
    id: 12,
    title: "provas",
    template: "proof-strip",
    background: "cream",
    kicker: "Faixa de provas",
    headline: "Esse formato é útil para reunir sinais curtos de confiança, consistência ou maturidade.",
    items: [
      { title: "Clareza", detail: "mensagem principal legível em poucos segundos" },
      { title: "Ritmo", detail: "transição natural entre abertura, desenvolvimento e fechamento" },
      { title: "Reuso", detail: "base pronta para propostas, palestras, aulas e workshops" },
      { title: "Fidelidade", detail: "linguagem visual alinhada ao deck de referência" },
    ],
  },
  {
    id: 13,
    title: "número",
    template: "big-number",
    background: "sand",
    kicker: "Dado central",
    value: "1",
    label: "mensagem principal",
    body:
      "Quando existir um número, uma tese ou um fato que precisa dominar a memória da audiência, este formato ajuda a concentrar atenção.",
    supportingPoints: [
      "funciona para KPI, tese ou estatística",
      "bom para virada de capítulo",
      "quebra o ritmo de slides mais densos",
    ],
  },
  {
    id: 14,
    title: "depoimento",
    template: "testimonial",
    background: "cream",
    kicker: "Voz externa",
    quote:
      "A apresentação ficou mais fácil de seguir, mais convincente e muito mais simples de defender na reunião.",
    author: "Cliente, líder ou participante",
    role: "Formato para depoimento, feedback ou validação",
    detail: "Use quando quiser emprestar credibilidade ao deck sem transformar o slide em mural de logos.",
  },
  {
    id: 15,
    title: "recomendação",
    template: "comparison-plus",
    background: "cream",
    kicker: "Decisão",
    headline: "Quando a apresentação precisar defender um caminho, compare opções e explicite a recomendação.",
    leftTitle: "Opção mais fraca",
    leftBody: "Mantém volume de informação, mas continua difícil de ler, sustentar e transformar em decisão.",
    rightTitle: "Opção recomendada",
    rightBody: "Reduz ruído, melhora a hierarquia e torna a mensagem principal muito mais fácil de absorver.",
    recommendation: "Recomendação: escolher a rota mais simples, mais forte e mais legível.",
  },
  {
    id: 16,
    title: "visual",
    template: "image-focus",
    background: "sand",
    kicker: "Foco visual",
    headline: "Quando a imagem, mockup ou print for parte da argumentação, dê espaço real para ele respirar.",
    body:
      "Este formato funciona para mostrar interface, conceito, frame de vídeo, fotografia, mapa ou qualquer peça visual que precise de protagonismo.",
    mediaLabel: "Área de imagem",
    caption: "Substitua este bloco por print, mockup, frame ou foto principal.",
  },
  {
    id: 17,
    title: "logos",
    template: "logo-wall",
    background: "cream",
    kicker: "Confiança institucional",
    headline: "Use esta composição para reunir marcas, clientes, parceiros ou iniciativas associadas.",
    logos: ["Marca 1", "Marca 2", "Marca 3", "Marca 4", "Marca 5", "Marca 6"],
    footerNote: "Melhor quando os nomes funcionam como prova de contexto e não como excesso decorativo.",
  },
  {
    id: 18,
    title: "time",
    template: "team-grid",
    background: "cream",
    kicker: "Quem faz",
    headline: "Quando a apresentação precisar apresentar pessoas, mantenha a leitura humana e objetiva.",
    members: [
      { name: "Pessoa 1", role: "Estratégia", detail: "contexto, direção e construção da narrativa" },
      { name: "Pessoa 2", role: "Execução", detail: "produção, refinamento e entrega" },
      { name: "Pessoa 3", role: "Operação", detail: "ritmo, acompanhamento e sustentação" },
      { name: "Pessoa 4", role: "Relacionamento", detail: "alinhamento, comunicação e próximos passos" },
    ],
  },
  {
    id: 19,
    title: "proposta",
    template: "pricing",
    background: "sand",
    kicker: "Modelo comercial",
    headline: "Quando fizer sentido apresentar oferta, organize a proposta em blocos simples e comparáveis.",
    plans: [
      { name: "Essencial", price: "R$ 0.000", detail: "escopo enxuto para começar com clareza" },
      { name: "Principal", price: "R$ 0.000", detail: "melhor equilíbrio entre profundidade e velocidade", highlight: true },
      { name: "Expandido", price: "R$ 0.000", detail: "mais amplitude, acompanhamento e desdobramentos" },
    ],
  },
  {
    id: 20,
    title: "citação",
    template: "quote",
    background: "charcoal",
    quote:
      "Uma boa apresentação não é um monte de slides bonitos. É uma linha de raciocínio que a audiência consegue seguir até o fim.",
    author: "Observação do template",
    role: "Slide de citação, insight ou frase de síntese",
  },
  {
    id: 21,
    title: "fechamento",
    template: "closing",
    background: "charcoal",
    kicker: "Para fechar",
    headline: "A apresentação não muda nada sozinha.\n[[Quem muda é você]] usando ela.",
    body:
      "Use o encerramento para convidar conversa, reforçar o próximo passo ou deixar um contato memorável.",
    contacts: ["site.com", "@perfil", "email@exemplo.com"],
  },
];
