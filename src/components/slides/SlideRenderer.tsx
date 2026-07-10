import { deckMeta, type DeckSlide } from "@/content/deck";
import { Divider, Kicker, NumberMark, Tag } from "@/components/deck/primitives";
import { SlideLayout } from "@/components/deck/SlideLayout";

export function SlideRenderer({
  slide,
  index,
  total,
}: {
  slide: DeckSlide;
  index: number;
  total: number;
}) {
  switch (slide.template) {
    case "cover":
      return (
        <SlideLayout
          index={index}
          total={total}
          background={slide.background}
          showChrome={slide.showChrome}
        >
          <div className="relative flex h-full flex-col justify-between">
            <div className="grid items-center gap-12 pr-8 [grid-template-columns:minmax(0,0.95fr)_minmax(520px,0.85fr)]">
              <div className="max-w-[980px] space-y-10">
                <Kicker>{slide.kicker}</Kicker>
                <h1 className="max-w-[860px] whitespace-pre-line text-[74px] leading-[0.93] font-extrabold tracking-[-0.054em]">
                  {renderMarkedText(slide.headline)}
                </h1>
                <p className="max-w-[760px] text-[30px] leading-[1.12] tracking-[-0.028em] text-[color:var(--boris-graphite)]">
                  {renderMarkedText(slide.subheadline)}
                </p>
              </div>

              <div className="slide-hero-frame">
                {slide.imageSrc ? (
                  <img
                    src={slide.imageSrc}
                    alt={slide.imageAlt ?? slide.headline}
                    className="h-full w-full rounded-[36px] object-cover object-center"
                  />
                ) : null}
              </div>
            </div>

            <div className="flex items-end justify-between gap-12">
              <div className="slide-meta-inline">{slide.tags.join(" · ")}</div>
              <div className="h-[2px] w-[160px] bg-[color:var(--boris-orange)]" />
            </div>
          </div>
        </SlideLayout>
      );

    case "profile":
      return (
        <SlideLayout index={index} total={total} background={slide.background}>
          <div className="grid h-full grid-cols-[1.15fr_0.85fr] gap-16">
            <div className="space-y-10">
              <Kicker>{slide.kicker}</Kicker>
              <h2 className="slide-title max-w-[1180px]">{renderMarkedText(slide.headline)}</h2>
              <div className="space-y-6">
                {slide.paragraphs.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="slide-body-lg max-w-[980px] text-[color:var(--boris-graphite)]"
                  >
                    {renderMarkedText(paragraph)}
                  </p>
                ))}
              </div>
            </div>

            <div className="flex flex-col justify-end gap-10">
              {slide.facts.map((fact, factIndex) => (
                <div key={fact} className="slide-open-block">
                  <p className="slide-caption text-[color:var(--boris-orange-burnt)]">
                    {String(factIndex + 1).padStart(2, "0")}
                  </p>
                  <p className="slide-subtitle mt-4 max-w-[560px]">{renderMarkedText(fact)}</p>
                </div>
              ))}
            </div>
          </div>
        </SlideLayout>
      );

    case "agenda":
      return (
        <SlideLayout index={index} total={total} background={slide.background}>
          <div className="flex h-full flex-col">
            <div className="space-y-8">
              <Kicker>{slide.kicker}</Kicker>
              <h2 className="slide-title max-w-[1180px]">{renderMarkedText(slide.headline)}</h2>
            </div>
            <div className="mt-16 grid flex-1 grid-cols-2 gap-x-16 gap-y-10">
              {slide.items.map((item, itemIndex) => (
                <div key={item} className="slide-open-block">
                  <p className="text-[30px] leading-none font-semibold tracking-[-0.03em] text-[color:var(--boris-orange-burnt)]">
                    {String(itemIndex + 1).padStart(2, "0")}
                  </p>
                  <p className="slide-body-lg mt-4 max-w-[720px]">{renderMarkedText(item)}</p>
                </div>
              ))}
            </div>
          </div>
        </SlideLayout>
      );

    case "statement":
      return (
        <SlideLayout index={index} total={total} background={slide.background}>
          <div className="relative flex h-full items-center">
            {slide.numberMark ? (
              <div className="absolute right-[-60px] top-1/2 -translate-y-1/2">
                <NumberMark value={slide.numberMark} />
              </div>
            ) : null}
            <div className="relative z-10 max-w-[1460px] space-y-10">
              <Kicker className="text-[color:var(--boris-orange)]">{slide.kicker}</Kicker>
              <h2 className="slide-title-lg max-w-[1380px] whitespace-pre-line">
                {renderMarkedText(slide.headline)}
              </h2>
              <p className="slide-body-lg max-w-[1040px] text-[color:var(--boris-cream)]/82">
                {renderMarkedText(slide.body)}
              </p>
              <div className="flex flex-wrap gap-4">
                {slide.points.map((point) => (
                  <Tag key={point} tone="sand">
                    {point}
                  </Tag>
                ))}
              </div>
            </div>
          </div>
        </SlideLayout>
      );

    case "columns":
      return (
        <SlideLayout index={index} total={total} background={slide.background}>
          <div className="flex h-full flex-col">
            <div className="space-y-8">
              <Kicker>{slide.kicker}</Kicker>
              <h2 className="slide-title max-w-[1180px]">{renderMarkedText(slide.headline)}</h2>
            </div>
            <div className="mt-18 grid flex-1 grid-cols-[1fr_1fr] gap-20">
              <ColumnCard title={slide.leftTitle} items={slide.leftItems} />
              <ColumnCard title={slide.rightTitle} items={slide.rightItems} />
            </div>
          </div>
        </SlideLayout>
      );

    case "cards":
      return (
        <SlideLayout index={index} total={total} background={slide.background}>
          <div className="flex h-full flex-col">
            <div className="space-y-8">
              <Kicker>{slide.kicker}</Kicker>
              <h2 className="slide-title max-w-[1240px] whitespace-pre-line">
                {renderMarkedText(slide.headline)}
              </h2>
            </div>
            <div
              className={`mt-12 grid flex-1 ${slide.cards.length === 3 ? "grid-cols-3 gap-8" : "grid-cols-2 gap-6"}`}
            >
              {slide.cards.map((card, cardIndex) => (
                <div key={card.title} className="slide-tool-card flex flex-col justify-between">
                  <div>
                    <p className="slide-subtitle">{card.title}</p>
                    <p className="slide-kicker mt-8 text-[color:var(--boris-orange-burnt)]">
                      {cardIndex === 0 ? "Pensar" : cardIndex === 1 ? "Construir" : "Criar"}
                    </p>
                    <p className="slide-body mt-6 max-w-[460px]">{renderMarkedText(card.body)}</p>
                  </div>
                  <div className="slide-tool-footer">exemplo de desdobramento</div>
                </div>
              ))}
            </div>
          </div>
        </SlideLayout>
      );

    case "metrics":
      return (
        <SlideLayout index={index} total={total} background={slide.background}>
          <div className="flex h-full flex-col">
            <div className="space-y-8">
              <Kicker>{slide.kicker}</Kicker>
              <h2 className="slide-title max-w-[1240px]">{renderMarkedText(slide.headline)}</h2>
              <p className="slide-body-lg max-w-[1080px] text-[color:var(--boris-graphite)]">
                {renderMarkedText(slide.intro)}
              </p>
            </div>
            <div className="mt-16 grid flex-1 grid-cols-3 gap-8">
              {slide.metrics.map((metric) => (
                <div key={metric.label} className="slide-open-block flex flex-col justify-between">
                  <div className="space-y-4">
                    <p className="slide-title-lg text-[color:var(--boris-orange)]">
                      {metric.value}
                    </p>
                    <p className="slide-subtitle">{metric.label}</p>
                  </div>
                  <p className="slide-body mt-8 max-w-[420px] text-[color:var(--boris-graphite)]">
                    {renderMarkedText(metric.note)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </SlideLayout>
      );

    case "steps":
      return (
        <SlideLayout index={index} total={total} background={slide.background}>
          {slide.visualSrc ? (
            <div className="grid h-full grid-cols-[1.02fr_0.98fr] gap-10">
              <div className="flex h-full flex-col">
                <div className="space-y-5">
                  <Kicker>{slide.kicker}</Kicker>
                  <h2 className="max-w-[760px] text-[68px] leading-[0.95] font-extrabold tracking-[-0.046em]">
                    {renderMarkedText(slide.headline)}
                  </h2>
                </div>
                <div className="mt-8 grid flex-1 grid-cols-2 gap-x-10 gap-y-6">
                  {slide.steps.map((step, stepIndex) => (
                    <div key={step.title} className="slide-open-block pt-5">
                      <p className="slide-caption text-[color:var(--boris-orange-burnt)]">
                        {String(stepIndex + 1).padStart(2, "0")}
                      </p>
                      <p className="mt-2.5 max-w-[400px] text-[36px] leading-[0.98] font-semibold tracking-[-0.04em] text-[color:var(--boris-charcoal)]">
                        {renderMarkedText(step.title)}
                      </p>
                      <p className="mt-2.5 max-w-[400px] text-[20px] leading-[1.2] tracking-[-0.018em] text-[color:var(--boris-graphite)]">
                        {renderMarkedText(step.body)}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex h-full flex-col rounded-[34px] border border-[color:rgba(95,90,83,0.12)] bg-[color:rgba(255,255,255,0.58)] p-5">
                <div className="flex items-center justify-between gap-5 px-2 pb-4">
                  <p className="slide-caption text-[color:var(--boris-orange-burnt)]">
                    {slide.visualLabel ?? "Visual de apoio"}
                  </p>
                  <div className="flex gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-[color:var(--boris-orange)]/55" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[color:var(--boris-sand-dense)]/65" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[color:var(--boris-graphite)]/18" />
                  </div>
                </div>
                <div className="min-h-0 flex-1 overflow-hidden rounded-[28px] border border-[color:rgba(95,90,83,0.12)] bg-white/92">
                  <img
                    src={slide.visualSrc}
                    alt={slide.visualAlt ?? slide.headline}
                    className="h-full w-full object-contain object-center"
                  />
                </div>
                {slide.visualCaption ? (
                  <div className="border-t border-[color:rgba(95,90,83,0.14)] px-2 pt-4">
                    <p className="slide-caption text-[color:var(--boris-graphite)]">
                      {renderMarkedText(slide.visualCaption)}
                    </p>
                  </div>
                ) : null}
              </div>
            </div>
          ) : (
            <div className="flex h-full flex-col">
              <div className="space-y-8">
                <Kicker>{slide.kicker}</Kicker>
                <h2 className="slide-title max-w-[1260px]">{renderMarkedText(slide.headline)}</h2>
              </div>
              <div className="mt-14 grid flex-1 grid-cols-2 gap-x-16 gap-y-12">
                {slide.steps.map((step, stepIndex) => (
                  <div key={step.title} className="slide-open-block">
                    <p className="slide-caption text-[color:var(--boris-orange-burnt)]">
                      {String(stepIndex + 1).padStart(2, "0")}
                    </p>
                    <p className="slide-subtitle mt-4 max-w-[620px]">
                      {renderMarkedText(step.title)}
                    </p>
                    <p className="slide-body mt-5 max-w-[640px] text-[color:var(--boris-graphite)]">
                      {renderMarkedText(step.body)}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </SlideLayout>
      );

    case "faq":
      return (
        <SlideLayout index={index} total={total} background={slide.background}>
          <div className="flex h-full flex-col">
            <div className="space-y-8">
              <Kicker>{slide.kicker}</Kicker>
              <h2 className="slide-title max-w-[1280px]">{renderMarkedText(slide.headline)}</h2>
            </div>
            <div className="mt-14 grid flex-1 gap-8">
              {slide.questions.map((item, itemIndex) => (
                <div
                  key={item.question}
                  className="grid grid-cols-[100px_1fr] gap-8 border-b border-[color:var(--boris-sand-dense)] pb-8"
                >
                  <p className="slide-caption text-[color:var(--boris-orange-burnt)]">
                    {String(itemIndex + 1).padStart(2, "0")}
                  </p>
                  <div className="space-y-4">
                    <p className="slide-subtitle max-w-[980px]">
                      {renderMarkedText(item.question)}
                    </p>
                    <p className="slide-body max-w-[980px] text-[color:var(--boris-graphite)]">
                      {renderMarkedText(item.answer)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </SlideLayout>
      );

    case "case-study":
      return (
        <SlideLayout index={index} total={total} background={slide.background}>
          <div className="flex h-full flex-col">
            <div className="space-y-8">
              <Kicker>{slide.kicker}</Kicker>
              <h2 className="slide-title max-w-[1260px]">{renderMarkedText(slide.headline)}</h2>
              <p className="slide-body-lg max-w-[1120px] text-[color:var(--boris-graphite)]">
                {renderMarkedText(slide.summary)}
              </p>
            </div>
            <div className="mt-14 grid flex-1 grid-cols-3 gap-10">
              <CaseBlock label="Desafio" body={slide.challenge} />
              <CaseBlock label="Caminho" body={slide.approach} />
              <CaseBlock label="Resultado" body={slide.outcome} />
            </div>
          </div>
        </SlideLayout>
      );

    case "timeline":
      return (
        <SlideLayout index={index} total={total} background={slide.background}>
          <div className="flex h-full flex-col">
            <div className="space-y-8">
              <Kicker>{slide.kicker}</Kicker>
              <h2 className="slide-title max-w-[1280px]">{renderMarkedText(slide.headline)}</h2>
            </div>
            <div className="mt-10 grid grid-cols-3 gap-8">
              {slide.events.map((event, eventIndex) => (
                <div key={event.title} className="slide-open-block flex flex-col gap-8">
                  <div className="space-y-5">
                    <p className="slide-caption text-[color:var(--boris-orange-burnt)]">
                      {event.period || String(eventIndex + 1).padStart(2, "0")}
                    </p>
                    <p className="slide-subtitle max-w-[420px]">{renderMarkedText(event.title)}</p>
                  </div>
                  <p className="slide-body max-w-[420px] text-[color:var(--boris-graphite)]">
                    {renderMarkedText(event.body)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </SlideLayout>
      );

    case "proof-strip":
      return (
        <SlideLayout index={index} total={total} background={slide.background}>
          <div className="flex h-full flex-col">
            <div className="space-y-8">
              <Kicker>{slide.kicker}</Kicker>
              <h2 className="slide-title max-w-[1240px]">{renderMarkedText(slide.headline)}</h2>
            </div>
            <div className="mt-16 grid flex-1 grid-cols-2 gap-x-12 gap-y-10">
              {slide.items.map((item, itemIndex) => (
                <div key={item.title} className="slide-proof-card">
                  <p className="slide-caption text-[color:var(--boris-orange-burnt)]">
                    {String(itemIndex + 1).padStart(2, "0")}
                  </p>
                  <p className="slide-subtitle mt-4">{renderMarkedText(item.title)}</p>
                  <p className="slide-body mt-4 max-w-[720px] text-[color:var(--boris-graphite)]">
                    {renderMarkedText(item.detail)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </SlideLayout>
      );

    case "big-number":
      return (
        <SlideLayout index={index} total={total} background={slide.background}>
          <div className="grid h-full grid-cols-[0.95fr_1.05fr] gap-14">
            <div className="flex flex-col justify-between">
              <div className="space-y-8">
                <Kicker>{slide.kicker}</Kicker>
                <div className="space-y-4">
                  <p className="slide-title-xl leading-[0.9] text-[color:var(--boris-orange)]">
                    {slide.value}
                  </p>
                  <p className="max-w-[500px] text-[34px] leading-[1.02] tracking-[-0.04em] text-[color:var(--boris-charcoal)]">
                    {renderMarkedText(slide.label)}
                  </p>
                </div>
              </div>
              <p className="max-w-[620px] text-[28px] leading-[1.14] tracking-[-0.024em] text-[color:var(--boris-graphite)]">
                {renderMarkedText(slide.body)}
              </p>
            </div>

            <div className="flex flex-col justify-end gap-6">
              {slide.imageSrc ? (
                <div className="overflow-hidden rounded-[30px] border border-[color:rgba(95,90,83,0.12)] bg-[color:rgba(255,255,255,0.42)]">
                  <img
                    src={slide.imageSrc}
                    alt={slide.imageAlt ?? slide.label}
                    className="h-[250px] w-full object-cover"
                  />
                </div>
              ) : null}
              {slide.supportingPoints.map((point, pointIndex) => (
                <div key={point} className="slide-open-block">
                  <p className="slide-caption text-[color:var(--boris-orange-burnt)]">
                    {String(pointIndex + 1).padStart(2, "0")}
                  </p>
                  <p className="mt-3 max-w-[720px] text-[30px] leading-[1.02] tracking-[-0.038em] text-[color:var(--boris-charcoal)]">
                    {renderMarkedText(point)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </SlideLayout>
      );

    case "testimonial":
      return (
        <SlideLayout index={index} total={total} background={slide.background}>
          <div className="grid h-full grid-cols-[0.84fr_1.16fr] items-start gap-12">
            <div className="flex h-full flex-col justify-start gap-8 pt-6">
              <div className="max-w-[700px] space-y-7">
                <Kicker>{slide.kicker}</Kicker>
                <p
                  className={`max-w-[700px] whitespace-pre-line font-extrabold tracking-[-0.05em] text-[color:var(--boris-charcoal)] ${
                    slide.imageSrc || slide.clientLogoSrc
                      ? "text-[50px] leading-[0.94]"
                      : "slide-title-lg"
                  }`}
                >
                  {renderMarkedText(`“${slide.quote}”`)}
                </p>
              </div>

              <div className="space-y-2">
                <p className="slide-kicker text-[color:var(--boris-orange-burnt)]">
                  {slide.author}
                </p>
                <p className="max-w-[520px] text-[30px] leading-[1.05] tracking-[-0.03em] text-[color:var(--boris-charcoal)]">
                  {renderMarkedText(slide.role)}
                </p>
              </div>
            </div>

            <div className="flex h-full flex-col justify-start gap-5 pt-10">
              <div className="rounded-[34px] border border-[color:var(--boris-sand-dense)] bg-[color:rgba(255,255,255,0.56)] p-7 shadow-[0_26px_68px_-48px_rgba(31,29,26,0.22)]">
                <div className="space-y-5">
                  {slide.clientLogoSrc ? (
                    <div className="flex items-center justify-between gap-6">
                      <p className="slide-caption text-[color:var(--boris-orange-burnt)]">
                        comunidade parceira
                      </p>
                      <div className="flex h-[72px] min-w-[220px] items-center justify-end rounded-[18px] bg-white/80 px-5">
                        <img
                          src={slide.clientLogoSrc}
                          alt={slide.clientLogoAlt ?? slide.author}
                          className="max-h-[42px] w-auto object-contain"
                        />
                      </div>
                    </div>
                  ) : slide.clientWordmark ? (
                    <div className="space-y-3">
                      <p className="slide-caption text-[color:var(--boris-orange-burnt)]">
                        comunidade parceira
                      </p>
                      <div className="inline-flex rounded-[18px] bg-white/80 px-5 py-3">
                        <p className="text-[30px] leading-none font-semibold tracking-[-0.05em] text-[color:var(--boris-charcoal)]">
                          {slide.clientWordmark}
                        </p>
                      </div>
                    </div>
                  ) : null}

                  <div className="slide-open-block flex-1">
                    <p className="max-w-[760px] text-[28px] leading-[1.22] tracking-[-0.022em] text-[color:var(--boris-graphite)]">
                      {renderMarkedText(slide.detail)}
                    </p>
                  </div>
                </div>

                {slide.imageSrc ? (
                  <div className="mt-5 overflow-hidden rounded-[26px] border border-[color:rgba(95,90,83,0.12)] bg-[color:rgba(255,248,240,0.92)]">
                    <img
                      src={slide.imageSrc}
                      alt={slide.imageAlt ?? slide.author}
                      className="h-[210px] w-full object-cover"
                      style={
                        slide.imagePosition ? { objectPosition: slide.imagePosition } : undefined
                      }
                    />
                  </div>
                ) : null}

                {slide.evidencePoints?.length ? (
                  <div className="mt-5 flex flex-wrap gap-3">
                    {slide.evidencePoints.map((point) => (
                      <Tag key={point} tone="sand">
                        {point}
                      </Tag>
                    ))}
                  </div>
                ) : null}
              </div>
            </div>
          </div>
        </SlideLayout>
      );

    case "comparison-plus":
      return (
        <SlideLayout index={index} total={total} background={slide.background}>
          <div className="flex h-full flex-col">
            <div className="space-y-6">
              <Kicker>{slide.kicker}</Kicker>
              <h2 className="max-w-[1180px] text-[68px] leading-[0.95] font-extrabold tracking-[-0.048em]">
                {renderMarkedText(slide.headline)}
              </h2>
            </div>

            <div className="mt-6 grid flex-1 grid-cols-2 gap-6">
              <ComparisonPanel
                title={slide.leftTitle}
                body={slide.leftBody}
                tone="muted"
                imageSrc={slide.leftImageSrc}
                imageAlt={slide.leftImageAlt}
              />
              <ComparisonPanel
                title={slide.rightTitle}
                body={slide.rightBody}
                tone="accent"
                imageSrc={slide.rightImageSrc}
                imageAlt={slide.rightImageAlt}
              />
            </div>

            <div className="mt-3 border-t-2 border-[color:var(--boris-orange)] pt-3">
              <p className="max-w-[1100px] text-[26px] leading-[1.14] tracking-[-0.028em] text-[color:var(--boris-charcoal)]">
                {renderMarkedText(slide.recommendation)}
              </p>
            </div>
          </div>
        </SlideLayout>
      );

    case "image-focus":
      return (
        <SlideLayout index={index} total={total} background={slide.background}>
          <div className="grid h-full grid-cols-[0.88fr_1.12fr] gap-14">
            <div className="flex flex-col gap-12">
              <div className="space-y-8">
                <Kicker>{slide.kicker}</Kicker>
                <h2 className="slide-title max-w-[860px]">{renderMarkedText(slide.headline)}</h2>
              </div>
              <p className="slide-body-lg max-w-[620px] text-[color:var(--boris-graphite)]">
                {renderMarkedText(slide.body)}
              </p>
            </div>

            <div className="slide-image-frame flex h-full flex-col">
              <div className="slide-image-fill flex-1">
                {slide.imageSrc ? (
                  <img
                    src={slide.imageSrc}
                    alt={slide.imageAlt ?? slide.headline}
                    className="h-full w-full rounded-[30px] object-cover"
                  />
                ) : (
                  <div className="slide-image-placeholder h-full">
                    <p className="slide-kicker text-[color:var(--boris-orange-burnt)]">
                      {slide.mediaLabel}
                    </p>
                  </div>
                )}
              </div>
              <div className="mt-5 border-t border-[color:rgba(95,90,83,0.14)] pt-4">
                <p className="slide-caption text-[color:var(--boris-graphite)]">
                  {renderMarkedText(slide.caption)}
                </p>
              </div>
            </div>
          </div>
        </SlideLayout>
      );

    case "logo-wall":
      return (
        <SlideLayout index={index} total={total} background={slide.background}>
          <div className="flex h-full flex-col">
            <div className="space-y-8">
              <Kicker>{slide.kicker}</Kicker>
              <h2 className="slide-title max-w-[1280px]">{renderMarkedText(slide.headline)}</h2>
            </div>
            <div className="mt-16 grid flex-1 grid-cols-3 gap-8">
              {slide.logos.map((logo) => (
                <div key={logo} className="slide-logo-chip">
                  <span>{renderMarkedText(logo)}</span>
                </div>
              ))}
            </div>
            <div className="mt-10 border-t-2 border-[color:var(--boris-orange)] pt-6">
              <p className="slide-body max-w-[1120px] text-[color:var(--boris-graphite)]">
                {renderMarkedText(slide.footerNote)}
              </p>
            </div>
          </div>
        </SlideLayout>
      );

    case "team-grid":
      return (
        <SlideLayout index={index} total={total} background={slide.background}>
          <div className="flex h-full flex-col">
            <div className="space-y-8">
              <Kicker>{slide.kicker}</Kicker>
              <h2 className="max-w-[1640px] text-[68px] leading-[0.98] font-extrabold tracking-[-0.042em]">
                {renderMarkedText(slide.headline)}
              </h2>
            </div>
            <div className="mt-10 grid flex-1 grid-cols-2 gap-6">
              {slide.members.map((member, memberIndex) => (
                <div key={member.name} className="slide-team-card">
                  <p className="slide-caption text-[color:var(--boris-orange-burnt)]">
                    {String(memberIndex + 1).padStart(2, "0")}
                  </p>
                  <p className="slide-subtitle mt-5">{renderMarkedText(member.name)}</p>
                  <p className="slide-kicker mt-6 text-[color:var(--boris-orange-burnt)]">
                    {renderMarkedText(member.role)}
                  </p>
                  <p className="slide-body mt-5 max-w-[620px] text-[color:var(--boris-graphite)]">
                    {renderMarkedText(member.detail)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </SlideLayout>
      );

    case "pricing":
      return (
        <SlideLayout index={index} total={total} background={slide.background}>
          <div className="flex h-full flex-col">
            <div className="space-y-8">
              <Kicker>{slide.kicker}</Kicker>
              <h2 className="slide-title max-w-[1320px]">{renderMarkedText(slide.headline)}</h2>
            </div>
            <div className="mt-14 grid flex-1 grid-cols-3 gap-8">
              {slide.plans.map((plan) => (
                <div
                  key={plan.name}
                  className={`slide-pricing-card ${plan.highlight ? "slide-pricing-card--highlight" : ""}`}
                >
                  <div className="space-y-4">
                    {plan.highlight ? (
                      <span className="slide-pricing-pill">mais indicado</span>
                    ) : null}
                    <p className="slide-subtitle">{renderMarkedText(plan.name)}</p>
                    <p
                      className={`slide-pricing-price ${plan.highlight ? "text-[color:var(--boris-orange)]" : ""}`}
                    >
                      {plan.price}
                    </p>
                  </div>
                  <p className="slide-body mt-10 max-w-[420px] text-[color:var(--boris-graphite)]">
                    {renderMarkedText(plan.detail)}
                  </p>
                  <div className="slide-pricing-bar" />
                </div>
              ))}
            </div>
          </div>
        </SlideLayout>
      );

    case "quote":
      return (
        <SlideLayout index={index} total={total} background={slide.background}>
          <div className="flex h-full flex-col items-center justify-center text-center">
            <div className="space-y-10 max-w-[1280px]">
              <p className="slide-title-lg">{renderMarkedText(`“${slide.quote}”`)}</p>
              <div className="space-y-3">
                <p className="slide-subtitle text-[color:var(--boris-yellow)]">{slide.author}</p>
                <p className="slide-caption text-[color:var(--boris-cream)]/68">{slide.role}</p>
              </div>
            </div>
          </div>
        </SlideLayout>
      );

    case "closing":
      return (
        <SlideLayout
          index={index}
          total={total}
          background={slide.background}
          showChrome={slide.showChrome}
        >
          <div className="flex h-full flex-col justify-center gap-8">
            <div className="space-y-8">
              <Kicker className="text-[color:var(--boris-orange)]">{slide.kicker}</Kicker>
              <h2 className="max-w-[1180px] whitespace-pre-line text-[72px] leading-[0.95] font-extrabold tracking-[-0.048em] text-[color:var(--boris-cream)]">
                {renderMarkedText(slide.headline)}
              </h2>
            </div>

            <div className="space-y-6">
              <Divider className="bg-[color:var(--boris-cream)]/14" />
              <div className="grid grid-cols-[1fr_auto] items-end gap-12">
                <div className="space-y-5">
                  <p className="slide-kicker text-[color:var(--boris-orange)]">
                    {deckMeta.presenter}
                  </p>
                  <p className="slide-subtitle text-[color:var(--boris-cream)]">
                    {deckMeta.organization}
                  </p>
                  <p className="max-w-[640px] text-[27px] leading-[1.18] tracking-[-0.022em] text-[color:var(--boris-cream)]/78">
                    {renderMarkedText(slide.body)}
                  </p>
                </div>

                <div className="space-y-3 text-right">
                  {slide.contacts.map((contact) => (
                    <p
                      key={contact}
                      className="text-[21px] leading-[1.14] tracking-[-0.02em] text-[color:var(--boris-cream)]"
                    >
                      {contact}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </SlideLayout>
      );
  }
}

function ColumnCard({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <div className="slide-open-block">
        <p className="slide-subtitle">{renderMarkedText(title)}</p>
      </div>
      <div className="mt-10 space-y-6">
        {items.map((item) => (
          <div key={item} className="border-b border-[color:var(--boris-sand-dense)] pb-6">
            <p className="slide-body-lg">{renderMarkedText(item)}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function CaseBlock({ label, body }: { label: string; body: string }) {
  return (
    <div className="slide-open-block flex flex-col justify-between">
      <div className="space-y-4">
        <p className="slide-caption text-[color:var(--boris-orange-burnt)]">{label}</p>
      </div>
      <p className="slide-body-lg mt-8 max-w-[420px]">{renderMarkedText(body)}</p>
    </div>
  );
}

function ComparisonPanel({
  title,
  body,
  tone,
  imageSrc,
  imageAlt,
}: {
  title: string;
  body: string;
  tone: "muted" | "accent";
  imageSrc?: string;
  imageAlt?: string;
}) {
  return (
    <div
      className={`flex flex-col gap-5 rounded-[40px] border px-8 py-7 ${
        tone === "accent"
          ? "border-[color:var(--boris-orange)] bg-[color:var(--boris-sand)]"
          : "border-[color:var(--boris-sand-dense)] bg-[color:rgba(255,255,255,0.45)]"
      }`}
    >
      {imageSrc ? (
        <div className="overflow-hidden rounded-[28px] border border-[color:rgba(95,90,83,0.12)] bg-[color:rgba(255,255,255,0.45)]">
          <img src={imageSrc} alt={imageAlt ?? title} className="h-[200px] w-full object-cover" />
        </div>
      ) : null}
      <p className="max-w-[520px] text-[40px] leading-[0.98] font-semibold tracking-[-0.04em] text-[color:var(--boris-charcoal)]">
        {renderMarkedText(title)}
      </p>
      <p className="max-w-[560px] text-[24px] leading-[1.2] tracking-[-0.024em] text-[color:var(--boris-graphite)]">
        {renderMarkedText(body)}
      </p>
    </div>
  );
}

function renderMarkedText(text: string) {
  const lines = text.split("\n");

  return lines.map((line, lineIndex) => (
    <span key={`${line}-${lineIndex}`}>
      {line.split(/(\[\[.*?\]\])/g).map((part, partIndex) => {
        if (part.startsWith("[[") && part.endsWith("]]")) {
          return (
            <span key={`${part}-${partIndex}`} className="slide-accent">
              {part.slice(2, -2)}
            </span>
          );
        }

        return <span key={`${part}-${partIndex}`}>{part}</span>;
      })}
      {lineIndex < lines.length - 1 ? <br /> : null}
    </span>
  ));
}
