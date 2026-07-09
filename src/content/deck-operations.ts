import type { DeckSlide } from "@/content/deck";

export const operationsDeckMeta = {
  title: "Bóris para grupos de operação",
  shortTitle: "grupos de operação",
  description:
    "Apresentação comercial do Bóris para times que usam grupos como camada de operação, alinhamento e acompanhamento.",
  presenter: "Mateus Rocha",
  organization: "Bóris",
  footerLabel: "Bóris para grupos de operação",
};

export const operationsSlides: DeckSlide[] = [
  {
    id: 1,
    title: "abertura",
    template: "cover",
    background: "cream",
    kicker: "Bóris para grupos de operação",
    headline: "Quando o grupo vira\nparte da operação,\na leitura precisa acompanhar.",
    subheadline:
      "O Bóris lê o fluxo do grupo e devolve sinais, prioridades e resumos para a equipe acompanhar melhor, responder mais rápido e retrabalhar menos.",
    imageSrc: "/generated/boris/boris-slide-command-center-operacoes-v1.png",
    imageAlt: "Bóris diante de uma central de leitura operacional",
    tags: ["operação", "priorização"],
  },
  {
    id: 2,
    title: "agenda",
    template: "agenda",
    background: "cream",
    kicker: "Roteiro",
    headline: "O que você vai ver aqui.",
    items: [
      "onde o grupo operacional começa a cansar o time",
      "como o Bóris lê o fluxo sem atrapalhar o canal",
      "que tipo de sinal volta para a liderança",
      "como isso reduz ruído, atraso e retrabalho",
    ],
  },
  {
    id: 3,
    title: "tese",
    template: "big-number",
    background: "sand",
    kicker: "Tese central",
    value: "1",
    label: "grupo ativo sem leitura\nvira operação reativa",
    body:
      "Em grupos operacionais, o problema não é trocar mensagem demais. É perder prioridade, contexto e coordenação no meio do fluxo.",
    imageSrc: "/generated/boris/boris-slide-03-signals-v2.png",
    imageAlt: "Bóris observando sinais e padrões operacionais",
    supportingPoints: [
      "o urgente atropela o importante",
      "decisão volta em ciclos",
      "o time responde sem enxergar o todo",
    ],
  },
  {
    id: 4,
    title: "antes e depois",
    template: "comparison-plus",
    background: "cream",
    kicker: "A virada que importa",
    headline: "O Bóris não responde no lugar do time.\nEle devolve leitura para o time agir melhor.",
    leftTitle: "Sem Bóris",
    leftBody:
      "Mensagens se acumulam, prioridade vira percepção e a coordenação depende de memória, pressa e improviso.",
    leftImageSrc: "/generated/boris/boris-slide-04-group-without-v2.png",
    leftImageAlt: "Grupo sem mediação, com sensação de vazio e desorganização",
    rightTitle: "Com Bóris",
    rightBody:
      "O grupo passa a mostrar sinais úteis: ritmo, contexto e pontos de atenção ficam mais visíveis para quem precisa decidir.",
    rightImageSrc: "/generated/boris/boris-slide-04-group-with-boris-operacoes-v1.png",
    rightImageAlt: "Bóris interagindo com um grupo em contexto operacional",
    recommendation:
      "O ganho aparece quando o grupo deixa de só emitir urgência e começa a devolver leitura.",
  },
  {
    id: 5,
    title: "friccoes",
    template: "metrics",
    background: "sand",
    kicker: "Onde a operação perde tempo",
    headline: "O custo do grupo mal lido\naparece em fricções recorrentes.",
    intro:
      "Antes de virar falha visível, a operação já começa a perder tempo nesses padrões.",
    metrics: [
      {
        value: "01",
        label: "Prioridade difusa",
        note: "Tudo parece urgente, mas o time não sabe o que precisa de ação primeiro.",
      },
      {
        value: "02",
        label: "Contexto quebrado",
        note: "Decisões e combinações se perdem no fluxo e voltam como retrabalho ou dúvida repetida.",
      },
      {
        value: "03",
        label: "Resposta reativa",
        note: "A equipe age no que chamou mais atenção, não necessariamente no que mais impacta a operação.",
      },
    ],
  },
  {
    id: 6,
    title: "feed",
    template: "image-focus",
    background: "charcoal",
    kicker: "Leitura do grupo",
    headline: "O grupo continua sendo o canal.\nO que muda é a capacidade\nde leitura.",
    body:
      "O Bóris acompanha o fluxo, destaca recorrência e ajuda a localizar contexto sem tirar a equipe do canal.",
    imageSrc: "/generated/product-crops/group-messages-slide-crop.png",
    imageAlt: "Tela do Bóris mostrando leitura do feed de mensagens",
    mediaLabel: "Feed operacional",
    caption:
      "A leitura do feed ajuda a localizar contexto, termos críticos e mudanças de ritmo no próprio grupo.",
  },
  {
    id: 7,
    title: "painel",
    template: "steps",
    background: "cream",
    kicker: "Como o Bóris apoia a operação",
    headline: "O Bóris lê o grupo\ne devolve sinais\npara o time agir.",
    steps: [
      {
        title: "1. Lê o que está se repetindo",
        body: "Agrupa assuntos e padrões que merecem atenção.",
      },
      {
        title: "2. Destaca o que pede ação",
        body: "Separa ruído do que realmente pede resposta.",
      },
      {
        title: "3. Devolve leitura",
        body: "Entrega leitura pronta para alinhamento.",
      },
      {
        title: "4. Reduz retrabalho",
        body: "Com mais clareza, o time volta menos ao mesmo assunto.",
      },
    ],
    visualSrc: "/generated/product-crops/org-overview-slide-crop.png",
    visualAlt: "Painel do Bóris com visão executiva da operação",
    visualLabel: "Painel executivo",
    visualCaption:
      "A visão executiva ajuda a enxergar base, alertas e situação operacional no mesmo lugar.",
  },
  {
    id: 8,
    title: "prova",
    template: "proof-strip",
    background: "cream",
    kicker: "Sinais de valor no piloto",
    headline: "No piloto, o valor aparece\nem sinais bem concretos.",
    items: [
      {
        title: "Prioridade aparece antes",
        detail: "A equipe enxerga mais cedo o que merece atenção em vez de reagir só ao que fez mais barulho.",
      },
      {
        title: "Menos volta no mesmo assunto",
        detail: "Resumo e contexto reaproveitado reduzem revisitas, repetições e combinações quebradas.",
      },
      {
        title: "Decisão com mais contexto",
        detail: "Quem coordena o grupo responde com mais leitura do cenário, não só com urgência percebida.",
      },
      {
        title: "Ritual mais simples de acompanhamento",
        detail: "Painel, resumo e leitura do fluxo ajudam a sustentar revisão contínua sem criar outro sistema.",
      },
    ],
  },
  {
    id: 9,
    title: "resumo",
    template: "steps",
    background: "cream",
    kicker: "Primeiro ciclo de implantação",
    headline: "A entrada do Bóris\nprecisa caber na rotina\nda liderança.",
    steps: [
      {
        title: "1. Escolher um grupo com coordenação real",
        body: "Começar onde já existe volume, acompanhamento e necessidade prática de alinhamento.",
      },
      {
        title: "2. Definir o que precisa ser lido",
        body: "Combinar se o foco inicial é prioridade, atraso, atendimento, repasse ou acompanhamento.",
      },
      {
        title: "3. Receber devolutiva no canal certo",
        body: "Fazer a leitura chegar onde a liderança já decide e acompanha a operação.",
      },
      {
        title: "4. Revisar o efeito com o time",
        body: "Medir se a leitura ajudou a ganhar clareza, velocidade e menos retrabalho.",
      },
    ],
    visualSrc: "/generated/boris/boris-slide-summary-operacoes-v1.png",
    visualAlt: "Bóris entregando resumo operacional no WhatsApp",
    visualLabel: "Resumo no WhatsApp",
    visualCaption:
      "A devolutiva precisa sair do grupo já em formato útil para coordenação e ação.",
  },
  {
    id: 10,
    title: "oferta",
    template: "pricing",
    background: "cream",
    kicker: "Modelo comercial sugerido",
    headline: "Comece pelo grupo onde\na clareza mais importa.",
    plans: [
      {
        name: "Diagnóstico operacional",
        price: "R$ 0",
        detail: "Leitura inicial do grupo para entender volume, rotina, ruído e se existe uma dor real de prioridade.",
      },
      {
        name: "Piloto assistido",
        price: "R$ 290",
        detail: "Ciclo guiado de 10 dias em um grupo piloto para validar leitura, resumo e utilidade operacional em rotina real.",
        highlight: true,
      },
      {
        name: "Bóris Operação",
        price: "R$ 297/mês",
        detail: "Por grupo monitorado, com leitura contínua e devolutivas para equipes que dependem do grupo para coordenar.",
      },
    ],
  },
  {
    id: 11,
    title: "objeções",
    template: "proof-strip",
    background: "cream",
    kicker: "Alinhamentos importantes",
    headline: "O Bóris rende mais\nquando o uso está bem combinado.",
    items: [
      {
        title: "Não substitui coordenação",
        detail: "Ele apoia leitura e decisão, mas a responsabilidade de coordenar continua com a equipe.",
      },
      {
        title: "Não troca o grupo por outro sistema",
        detail: "A ideia é melhorar leitura e acompanhamento sem arrancar a operação do canal atual.",
      },
      {
        title: "Precisa de dono do piloto",
        detail: "Alguém do time precisa usar a leitura para revisar prioridade, e não só observar o material.",
      },
      {
        title: "Fica melhor com objetivo claro",
        detail: "Quanto mais claro o problema inicial, mais rápido a equipe percebe utilidade e ganho real.",
      },
    ],
  },
  {
    id: 12,
    title: "fechamento",
    template: "closing",
    background: "charcoal",
    kicker: "Próximo passo",
    headline: "Se esse grupo já sustenta a operação,\no próximo passo é fazer\nele devolver leitura.",
    body:
      "O Bóris entra melhor quando existe volume real, coordenação frequente e necessidade de ganhar clareza sem trocar o time de canal.",
    contacts: ["diagnóstico operacional", "piloto assistido de 10 dias", "próxima conversa"],
  },
];
