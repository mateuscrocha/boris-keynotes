import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowRight } from "@phosphor-icons/react";
import { deckDefinitions } from "@/content/decks";
import { ScaledSlide } from "@/components/deck/ScaledSlide";

export const Route = createFileRoute("/")({
  component: DeckChooserPage,
});

function DeckChooserPage() {
  const decks = Object.values(deckDefinitions);
  const baseDecks = decks.filter((deck) => deck.category === "base");
  const commercialDecks = decks.filter((deck) => deck.category === "comercial");

  return (
    <div className="fixed inset-0 bg-[color:var(--boris-cream)]">
      <ScaledSlide>
        <div className="flex h-full flex-col justify-between bg-[radial-gradient(circle_at_top_left,rgba(255,122,61,0.14),transparent_28%),linear-gradient(180deg,#fffaf5_0%,#f8efe5_100%)] px-[96px] py-[72px]">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[color:var(--boris-orange)] text-[28px] font-extrabold text-[color:var(--boris-cream)] shadow-[0_16px_34px_-18px_rgba(31,29,26,0.35)]">
                B
              </div>
              <p className="text-[34px] font-semibold tracking-[-0.04em] text-[color:var(--boris-charcoal)]">Bóris</p>
            </div>
            <p className="text-[18px] font-semibold tracking-[0.18em] uppercase text-[color:var(--boris-orange-burnt)]">
              Projeto principal de slides
            </p>
          </div>

          <div className="grid grid-cols-[0.66fr_1.34fr] gap-14">
            <div className="flex flex-col justify-center gap-8">
              <p className="text-[18px] font-bold tracking-[0.22em] uppercase text-[color:var(--boris-orange-burnt)]">
                Biblioteca oficial do Bóris
              </p>
              <h1 className="max-w-[760px] text-[98px] leading-[0.92] font-extrabold tracking-[-0.058em] text-[color:var(--boris-charcoal)]">
                Uma casa só para template, decks ativos e futuras apresentações.
              </h1>
              <p className="max-w-[640px] text-[34px] leading-[1.18] tracking-[-0.03em] text-[color:var(--boris-graphite)]">
                O template oficial continua vivo aqui dentro, e cada nova apresentação entra como mais um percurso organizado no mesmo sistema.
              </p>
            </div>

            <div className="flex flex-col gap-8">
              <section className="space-y-4">
                <div className="flex items-center justify-between">
                  <p className="text-[18px] font-bold tracking-[0.18em] uppercase text-[color:var(--boris-orange-burnt)]">
                    Base do sistema
                  </p>
                  <p className="text-[18px] font-semibold text-[color:var(--boris-graphite)]">1 deck</p>
                </div>
                <div className="grid grid-cols-1 gap-6">
                  {baseDecks.map((deck) => (
                    <DeckCard key={deck.key} deck={deck} />
                  ))}
                </div>
              </section>

              <section className="space-y-4">
                <div className="flex items-center justify-between">
                  <p className="text-[18px] font-bold tracking-[0.18em] uppercase text-[color:var(--boris-orange-burnt)]">
                    Decks ativos
                  </p>
                  <p className="text-[18px] font-semibold text-[color:var(--boris-graphite)]">
                    {commercialDecks.length} apresentações
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-6">
                  {commercialDecks.map((deck) => (
                    <DeckCard key={deck.key} deck={deck} />
                  ))}
                </div>
              </section>
            </div>
          </div>

          <div className="flex items-end justify-between">
            <p className="text-[18px] font-semibold text-[color:var(--boris-graphite)]">
              Catálogo central para template oficial e apresentações futuras
            </p>
            <p className="text-[18px] font-semibold text-[color:var(--boris-graphite)]">Mateus Rocha · Bóris</p>
          </div>
        </div>
      </ScaledSlide>
    </div>
  );
}

function DeckCard({ deck }: { deck: (typeof deckDefinitions)[keyof typeof deckDefinitions] }) {
  return (
    <Link
      to="/$deck/slides/$slideId"
      params={{ deck: deck.key, slideId: "1" }}
      className="group flex h-full flex-col justify-between rounded-[40px] border border-[color:var(--boris-sand-dense)] bg-[color:rgba(255,255,255,0.72)] p-10 shadow-[0_26px_80px_-44px_rgba(31,29,26,0.24)] transition hover:-translate-y-1 hover:border-[color:var(--boris-orange)] hover:shadow-[0_34px_88px_-40px_rgba(31,29,26,0.28)]"
    >
      <div className="space-y-6">
        <div className="flex items-center justify-between gap-4">
          <p className="text-[18px] font-bold tracking-[0.18em] uppercase text-[color:var(--boris-orange-burnt)]">
            {deck.shortLabel}
          </p>
          <span className="rounded-full bg-[color:rgba(255,122,61,0.12)] px-4 py-2 text-[15px] font-semibold tracking-[0.04em] text-[color:var(--boris-orange-burnt)]">
            {deck.statusLabel}
          </span>
        </div>
        <h2 className="max-w-[520px] text-[56px] leading-[0.98] font-extrabold tracking-[-0.048em] text-[color:var(--boris-charcoal)]">
          {deck.label}
        </h2>
        <p className="max-w-[560px] text-[26px] leading-[1.2] tracking-[-0.028em] text-[color:var(--boris-graphite)]">
          {deck.description}
        </p>
      </div>

      <div className="space-y-5">
        <div className="flex items-center justify-between text-[18px] font-semibold text-[color:var(--boris-graphite)]">
          <p>{deck.audience}</p>
          <p>{deck.slides.length} slides</p>
        </div>
        <div className="flex items-center justify-between border-t border-[color:rgba(95,90,83,0.14)] pt-6">
          <p className="text-[20px] font-semibold tracking-[-0.02em] text-[color:var(--boris-charcoal)]">
            Abrir deck
          </p>
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[color:var(--boris-orange)] text-[color:var(--boris-cream)] transition group-hover:translate-x-1">
            <ArrowRight size={24} weight="bold" />
          </span>
        </div>
      </div>
    </Link>
  );
}
