import type { ReactNode } from "react";

import { deckMeta } from "@/content/deck";

export function Kicker({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`slide-kicker inline-flex items-center gap-4 text-[color:var(--boris-orange-burnt)] ${className}`}>
      <span className="inline-block h-[3px] w-[64px] bg-[color:var(--boris-orange)]" />
      {children}
    </div>
  );
}

export function Tag({ children, tone = "orange" }: { children: ReactNode; tone?: "orange" | "sand" | "dark" | "green" }) {
  const tones = {
    orange: "bg-[color:var(--boris-orange)] text-[color:var(--boris-cream)]",
    sand: "bg-[color:var(--boris-sand-dense)] text-[color:var(--boris-charcoal)]",
    dark: "bg-[color:var(--boris-charcoal)] text-[color:var(--boris-cream)]",
    green: "bg-[color:var(--boris-green)] text-[color:var(--boris-cream)]",
  } as const;
  return (
    <span className={`slide-badge inline-flex items-center rounded-[6px] px-5 py-2 ${tones[tone]}`}>
      {children}
    </span>
  );
}

export function NumberMark({ value }: { value: string }) {
  return (
    <div
      className="font-extrabold leading-none tracking-tighter text-[color:var(--boris-orange)] opacity-[0.13]"
      style={{ fontSize: "560px" }}
    >
      {value}
    </div>
  );
}

export function Divider({ className = "" }: { className?: string }) {
  return <div className={`h-[2px] w-full bg-[color:var(--boris-sand-dense)] ${className}`} />;
}

export function DeckMark({ className = "", tone = "dark" }: { className?: string; tone?: "dark" | "light" }) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <img
        src="/generated/boris/boris-logo-oficial.png"
        alt="Logo do Bóris"
        className="h-12 w-12 object-contain"
      />
      <span className={`slide-chrome ${tone === "light" ? "text-[color:var(--boris-cream)]" : "text-[color:var(--boris-charcoal)]"}`}>
        {deckMeta.organization}
      </span>
    </div>
  );
}
