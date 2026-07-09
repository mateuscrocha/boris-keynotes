import { createFileRoute, notFound } from "@tanstack/react-router";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect } from "react";

import { ScaledSlide } from "@/components/deck/ScaledSlide";
import { DeckRuntimeProvider } from "@/components/deck/DeckRuntimeContext";
import { SlideNav } from "@/components/deck/SlideNav";
import { getDeckDefinition, getDeckKey } from "@/components/slides";
import { SlideRenderer } from "@/components/slides/SlideRenderer";
import { useDeckNavigation } from "@/hooks/useDeckNavigation";
import { useFullscreen } from "@/hooks/useFullscreen";

export const Route = createFileRoute("/$deck/slides/$slideId")({
  head: ({ params }) => {
    const deck = getDeckDefinition(getDeckKey(params.deck));
    const idx = Number(params.slideId);
    const slide = deck.slides.find((s) => s.id === idx);
    const title = slide
      ? `${String(idx).padStart(2, "0")}/${deck.slides.length} — ${slide.title}`
      : deck.meta.title;
    return {
      meta: [
        { title: `${title} · ${deck.meta.shortTitle}` },
        { name: "description", content: deck.meta.description },
      ],
    };
  },
  loader: ({ params }) => {
    const deckKey = getDeckKey(params.deck);
    const deck = getDeckDefinition(deckKey);
    const idx = Number(params.slideId);
    if (!Number.isFinite(idx) || idx < 1 || idx > deck.slides.length) {
      throw notFound();
    }
    return { idx, deckKey };
  },
  component: DeckPage,
  notFoundComponent: () => (
    <div className="flex min-h-screen items-center justify-center bg-background">
      <p className="text-muted-foreground">slide não encontrado</p>
    </div>
  ),
});

function DeckPage() {
  const { idx, deckKey } = Route.useLoaderData();
  const deck = getDeckDefinition(deckKey);
  const total = deck.slides.length;
  const slide = deck.slides[idx - 1];
  const reduced = useReducedMotion();
  const { isFullscreen, toggle } = useFullscreen();
  useDeckNavigation(idx, total, toggle, deckKey);

  useEffect(() => {
    document.title = `${String(idx).padStart(2, "0")}/${total} — ${slide.title} · ${deck.meta.shortTitle}`;
  }, [idx, total, slide.title, deck.meta.shortTitle]);

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-[color:var(--boris-sand)]">
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={`${deckKey}-${idx}`}
          initial={reduced ? { opacity: 0 } : { opacity: 0, x: 32 }}
          animate={reduced ? { opacity: 1 } : { opacity: 1, x: 0 }}
          exit={reduced ? { opacity: 0 } : { opacity: 0, x: -32 }}
          transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          className="h-screen w-screen"
        >
          <DeckRuntimeProvider meta={deck.meta}>
            <ScaledSlide>
              <SlideRenderer slide={slide} index={idx} total={total} />
            </ScaledSlide>
          </DeckRuntimeProvider>
        </motion.div>
      </AnimatePresence>

      <SlideNav current={idx} total={total} deck={deckKey} isFullscreen={isFullscreen} onFullscreen={toggle} />
    </div>
  );
}
