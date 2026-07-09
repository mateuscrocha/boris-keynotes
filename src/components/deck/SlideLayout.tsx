import type { ReactNode } from "react";
import { DeckMark } from "./primitives";
import { useDeckRuntimeMeta } from "./DeckRuntimeContext";

interface Props {
  children: ReactNode;
  index: number;
  total: number;
  background?: "cream" | "sand" | "charcoal";
  showChrome?: boolean;
}

export function SlideLayout({ children, index, total, background = "cream", showChrome = true }: Props) {
  const deckMeta = useDeckRuntimeMeta();
  const bg = {
    cream: "bg-[color:var(--boris-cream)] text-[color:var(--boris-charcoal)]",
    sand: "bg-[color:var(--boris-sand)] text-[color:var(--boris-charcoal)]",
    charcoal: "bg-[color:var(--boris-charcoal)] text-[color:var(--boris-cream)]",
  }[background];

  const isDark = background === "charcoal";
  const ambient = {
    cream:
      "bg-[radial-gradient(circle_at_top_left,rgba(255,122,61,0.08),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(241,227,212,0.52),transparent_32%)]",
    sand:
      "bg-[radial-gradient(circle_at_top_left,rgba(255,122,61,0.12),transparent_30%),radial-gradient(circle_at_80%_20%,rgba(255,255,255,0.46),transparent_32%)]",
    charcoal:
      "bg-[radial-gradient(circle_at_top_left,rgba(255,122,61,0.12),transparent_26%),radial-gradient(circle_at_bottom_right,rgba(255,208,122,0.08),transparent_26%)]",
  }[background];

  return (
    <div className={`relative h-full w-full ${bg}`}>
      <div className={`pointer-events-none absolute inset-0 ${ambient}`} />
      {showChrome && (
        <>
          <header className="absolute left-0 right-0 top-0 flex items-center justify-between px-[96px] pt-[56px]">
            <DeckMark tone={isDark ? "light" : "dark"} />
            <div className={`slide-page ${isDark ? "text-[color:var(--boris-cream)]/70" : "text-[color:var(--boris-graphite)]"}`}>
              {String(index).padStart(2, "0")} <span className="opacity-40">/ {String(total).padStart(2, "0")}</span>
            </div>
          </header>
          <footer className={`absolute bottom-[48px] left-[96px] right-[96px] flex items-center justify-between slide-footer ${isDark ? "text-[color:var(--boris-cream)]/60" : "text-[color:var(--boris-graphite)]"}`}>
            <span>{deckMeta.footerLabel}</span>
            <span>
              {deckMeta.organization} · {deckMeta.presenter}
            </span>
          </footer>
        </>
      )}
      <main className="absolute inset-0 px-[96px] pt-[164px] pb-[124px]">
        {children}
      </main>
    </div>
  );
}
