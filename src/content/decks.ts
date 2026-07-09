import { deckMeta as communitiesDeckMeta, slides as communitiesSlides, type DeckSlide } from "@/content/deck";
import { operationsDeckMeta, operationsSlides } from "@/content/deck-operations";
import { templateDeckMeta, templateSlides } from "@/content/deck-template";

export type DeckKey = "template" | "comunidades" | "operacoes";
export type DeckCategory = "base" | "comercial";

export type DeckMeta = typeof communitiesDeckMeta;

export type DeckDefinition = {
  key: DeckKey;
  category: DeckCategory;
  label: string;
  shortLabel: string;
  description: string;
  audience: string;
  statusLabel: string;
  href: string;
  meta: DeckMeta;
  slides: DeckSlide[];
};

export const deckDefinitions: Record<DeckKey, DeckDefinition> = {
  template: {
    key: "template",
    category: "base",
    label: "Template base",
    shortLabel: "base oficial",
    description:
      "Base oficial do projeto principal de slides do Bóris para iniciar novas apresentações com estrutura pronta.",
    audience: "interno / criação de novos decks",
    statusLabel: "template vivo",
    href: "/template/slides/1",
    meta: templateDeckMeta,
    slides: templateSlides,
  },
  comunidades: {
    key: "comunidades",
    category: "comercial",
    label: "Comunidades pagas",
    shortLabel: "comunidades",
    description:
      "Para quem precisa aumentar valor percebido, ativação e retenção dentro da comunidade.",
    audience: "ICP comercial",
    statusLabel: "deck ativo",
    href: "/comunidades/slides/1",
    meta: communitiesDeckMeta,
    slides: communitiesSlides,
  },
  operacoes: {
    key: "operacoes",
    category: "comercial",
    label: "Grupos para operações",
    shortLabel: "operações",
    description:
      "Para times que usam grupos no dia a dia e precisam de mais clareza, prioridade e acompanhamento.",
    audience: "ICP comercial",
    statusLabel: "deck ativo",
    href: "/operacoes/slides/1",
    meta: operationsDeckMeta,
    slides: operationsSlides,
  },
};

export function getDeckKey(value: unknown): DeckKey {
  if (value === "operacoes") return "operacoes";
  if (value === "template") return "template";
  return "comunidades";
}

export function getDeckDefinition(key: DeckKey): DeckDefinition {
  return deckDefinitions[key];
}
