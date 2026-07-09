import { createContext, useContext, type ReactNode } from "react";
import { deckMeta as defaultDeckMeta } from "@/content/deck";
import type { DeckMeta } from "@/content/decks";

const DeckRuntimeContext = createContext<DeckMeta>(defaultDeckMeta);

export function DeckRuntimeProvider({ meta, children }: { meta: DeckMeta; children: ReactNode }) {
  return <DeckRuntimeContext.Provider value={meta}>{children}</DeckRuntimeContext.Provider>;
}

export function useDeckRuntimeMeta() {
  return useContext(DeckRuntimeContext);
}
