import { useEffect } from "react";
import { useNavigate } from "@tanstack/react-router";
import type { DeckKey } from "@/content/decks";

export function useDeckNavigation(current: number, total: number, onFullscreen: () => void, deck: DeckKey) {
  const navigate = useNavigate();

  useEffect(() => {
    const go = (n: number) => {
      const clamped = Math.max(1, Math.min(total, n));
      if (clamped !== current) {
        navigate({ to: "/$deck/slides/$slideId", params: { deck, slideId: String(clamped) } });
      }
    };
    const handler = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      switch (e.key) {
        case "ArrowRight":
        case "PageDown":
        case " ":
          e.preventDefault();
          go(current + 1);
          break;
        case "ArrowLeft":
        case "PageUp":
          e.preventDefault();
          go(current - 1);
          break;
        case "Home":
          e.preventDefault();
          go(1);
          break;
        case "End":
          e.preventDefault();
          go(total);
          break;
        case "f":
        case "F":
          e.preventDefault();
          onFullscreen();
          break;
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [current, total, navigate, onFullscreen, deck]);
}
