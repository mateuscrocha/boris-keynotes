import { Link } from "@tanstack/react-router";
import { CaretLeft, CaretRight, ArrowsOut, ArrowsIn } from "@phosphor-icons/react";
import { useEffect, useState } from "react";
import type { DeckKey } from "@/content/decks";

interface Props {
  current: number;
  total: number;
  deck: DeckKey;
  isFullscreen: boolean;
  onFullscreen: () => void;
}

export function SlideNav({ current, total, deck, isFullscreen, onFullscreen }: Props) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    let t: ReturnType<typeof setTimeout>;
    const show = () => {
      setVisible(true);
      clearTimeout(t);
      t = setTimeout(() => setVisible(false), 2800);
    };
    show();
    window.addEventListener("mousemove", show);
    window.addEventListener("keydown", show);
    return () => {
      window.removeEventListener("mousemove", show);
      window.removeEventListener("keydown", show);
      clearTimeout(t);
    };
  }, []);

  const prev = Math.max(1, current - 1);
  const next = Math.min(total, current + 1);
  const pct = (current / total) * 100;

  return (
    <>
      <div className="pointer-events-none fixed left-0 right-0 top-0 z-50 h-[3px] bg-transparent">
        <div
          className="h-full bg-[color:var(--boris-orange)] transition-[width] duration-500 ease-out"
          style={{ width: `${pct}%` }}
        />
      </div>

      <div
        className={`pointer-events-none fixed bottom-6 left-1/2 z-50 -translate-x-1/2 transition-opacity duration-300 ${
          visible ? "opacity-100" : "opacity-0"
        }`}
      >
        <div className="pointer-events-auto flex items-center gap-2 rounded-full border border-[color:var(--boris-sand-dense)] bg-[color:var(--boris-cream)]/95 px-3 py-2 shadow-[0_8px_28px_-12px_rgba(31,29,26,0.2)] backdrop-blur">
          <Link
            to="/$deck/slides/$slideId"
            params={{ deck, slideId: String(prev) }}
            aria-label="slide anterior"
            className="flex h-10 w-10 items-center justify-center rounded-full text-[color:var(--boris-charcoal)] transition hover:bg-[color:var(--boris-sand)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--boris-orange)]"
          >
            <CaretLeft size={20} weight="bold" />
          </Link>
          <div className="min-w-[78px] text-center text-sm font-semibold tracking-wider text-[color:var(--boris-charcoal)]">
            {String(current).padStart(2, "0")}
            <span className="mx-1 text-[color:var(--boris-graphite)]/60">/</span>
            {String(total).padStart(2, "0")}
          </div>
          <Link
            to="/$deck/slides/$slideId"
            params={{ deck, slideId: String(next) }}
            aria-label="próximo slide"
            className="flex h-10 w-10 items-center justify-center rounded-full text-[color:var(--boris-charcoal)] transition hover:bg-[color:var(--boris-sand)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--boris-orange)]"
          >
            <CaretRight size={20} weight="bold" />
          </Link>
          <div className="mx-1 h-6 w-px bg-[color:var(--boris-sand-dense)]" />
          <button
            type="button"
            onClick={onFullscreen}
            aria-label={isFullscreen ? "sair de tela cheia" : "tela cheia"}
            className="flex h-10 w-10 items-center justify-center rounded-full text-[color:var(--boris-charcoal)] transition hover:bg-[color:var(--boris-sand)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--boris-orange)]"
          >
            {isFullscreen ? <ArrowsIn size={18} weight="bold" /> : <ArrowsOut size={18} weight="bold" />}
          </button>
        </div>
      </div>
    </>
  );
}
