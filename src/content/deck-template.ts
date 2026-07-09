import type { DeckSlide } from "@/content/deck";

export const templateDeckMeta = {
  title: "Template base de apresentações",
  shortTitle: "template base",
  description:
    "Deck-base do projeto principal de slides do Bóris, usado como ponto de partida para novas apresentações.",
  presenter: "Mateus Rocha",
  organization: "Bóris",
  footerLabel: "Template base de apresentações",
};

export const templateSlides: DeckSlide[] = [
  {
    id: 1,
    title: "capa",
    template: "cover",
    background: "cream",
    kicker: "Projeto principal de slides",
    headline: "Comece um novo deck\nsem recomeçar o sistema.",
    subheadline:
      "Este template é a base oficial para apresentações do Bóris: mesma navegação, mesma linguagem visual e liberdade para adaptar a narrativa ao contexto.",
    imageSrc: "/generated/boris/boris-slide-command-center-operacoes-v1.png",
    imageAlt: "Bóris diante de um painel de comando, representando a base do sistema de apresentações",
    tags: ["template", "reutilização"],
  },
  {
    id: 2,
    title: "quando-usar",
    template: "agenda",
    background: "cream",
    kicker: "Quando usar",
    headline: "O que este projeto já resolve.",
    items: [
      "abrir uma apresentação nova com estrutura pronta",
      "reaproveitar layouts e ritmo narrativo já validados",
      "organizar múltiplos decks no mesmo projeto",
      "manter consistência visual sem travar a copy",
    ],
  },
  {
    id: 3,
    title: "estrutura",
    template: "steps",
    background: "cream",
    kicker: "Fluxo recomendado",
    headline: "A lógica é simples:\ndefinir, montar,\nvalidar e publicar.",
    steps: [
      {
        title: "1. Definir a tese",
        body: "Clarificar audiência, contexto e próximo passo esperado.",
      },
      {
        title: "2. Escolher a sequência",
        body: "Montar a história com os templates que já existem.",
      },
      {
        title: "3. Adaptar a copy",
        body: "Escrever com foco no caso real, não no layout.",
      },
      {
        title: "4. Validar visualmente",
        body: "Revisar cada slide no navegador antes de apresentar.",
      },
    ],
    visualSrc: "/generated/product-crops/org-overview-slide-crop.png",
    visualAlt: "Painel do Bóris usado como apoio visual do template",
    visualLabel: "Base do sistema",
    visualCaption:
      "O projeto principal funciona como uma casa de decks: um núcleo visual compartilhado com narrativas diferentes por rota.",
  },
  {
    id: 4,
    title: "o-que-entra",
    template: "proof-strip",
    background: "cream",
    kicker: "Boas práticas",
    headline: "Todo deck novo entra aqui\ncom regra clara de organização.",
    items: [
      {
        title: "Um deck por contexto",
        detail: "Cada apresentação deve ter sua própria narrativa e metadados, sem misturar ICPs no mesmo percurso.",
      },
      {
        title: "Template segue vivo",
        detail: "O deck-base continua disponível como referência prática para futuras duplicações.",
      },
      {
        title: "Home como catálogo",
        detail: "A tela inicial mostra os decks ativos e pode crescer conforme novas apresentações forem entrando.",
      },
      {
        title: "Renderer compartilhado",
        detail: "Os layouts continuam centralizados, o que reduz retrabalho e mantém consistência.",
      },
    ],
  },
  {
    id: 5,
    title: "fechamento",
    template: "closing",
    background: "charcoal",
    kicker: "Próximo passo",
    headline: "Quando surgir uma nova\napresentação, ela entra\nnesta mesma casa.",
    body:
      "A ideia deste projeto principal é acumular repertório visual e comercial sem perder organização. O template vira sistema, e cada deck novo entra como mais uma rota pronta para uso.",
    contacts: ["template oficial", "decks ativos", "novas apresentações futuras"],
  },
];
