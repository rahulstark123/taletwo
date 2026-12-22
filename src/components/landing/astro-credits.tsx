import { Reveal } from "@/components/site/reveal";
import { AI_FEATURE_COSTS, PLAN_AI_CREDITS_PER_MONTH, SIGNUP_AI_CREDITS, type AiFeature } from "@/config/ai-credits";
import { cn } from "@/lib/utils";

const SOURCES = [
  { amount: SIGNUP_AI_CREDITS, label: "credits", note: "When you sign up, on any plan." },
  { amount: PLAN_AI_CREDITS_PER_MONTH.pro, label: "a month on Pro", note: "Added for each month of your plan." },
  { amount: PLAN_AI_CREDITS_PER_MONTH.max, label: "a month on Max", note: "For couples who ask a lot of questions." },
];

const COSTS: { label: string; feature: AiFeature }[] = [
  { label: "Chat session", feature: "chat" },
  { label: "Partnership report", feature: "partnership" },
  { label: "Numerology reading", feature: "numerology" },
  { label: "Daily note", feature: "daily-horoscope" },
];

/** One strand per source. On wide screens each starts beside its number; all of them end at Astro AI. */
const STRANDS = [
  { wide: "M0 72 C130 72 100 216 224 216", tall: "M50 0 C50 80 150 50 150 120", color: "text-tale-400" },
  { wide: "M0 216 H224", tall: "M150 0 V120", color: "text-sage-300" },
  { wide: "M0 360 C130 360 100 216 224 216", tall: "M250 0 C250 80 150 50 150 120", color: "text-tale-300" },
];

function Strands({ shape, viewBox, className }: { shape: "wide" | "tall"; viewBox: string; className: string }) {
  return (
    <svg viewBox={viewBox} aria-hidden="true" className={className} fill="none" stroke="currentColor" strokeLinecap="round">
      {STRANDS.map((strand, index) => (
        <g key={strand.wide} className={strand.color}>
          <path d={strand[shape]} strokeWidth="2" opacity="0.55" />
          <path d={strand[shape]} pathLength={1} strokeWidth="5" className="ai-flow" style={{ animationDelay: `${index * -1.1}s` }} />
        </g>
      ))}
    </svg>
  );
}

/** Where credits come from on one side, what Astro AI costs on the other. Numbers come from config/ai-credits.ts. */
export function AstroCredits() {
  return (
    <section id="astro" className="overflow-hidden py-28 sm:py-36">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="grid gap-6 lg:grid-cols-[1.4fr_1fr] lg:items-end lg:gap-16">
          <h2 className="text-balance font-display text-4xl font-light leading-[1.08] tracking-[-0.02em] text-foreground sm:text-6xl">
            Ask the stars, with credits you control.
          </h2>
          <p className="text-pretty text-lg leading-relaxed text-muted-foreground">
            Astro AI answers with Vedic astrology and Western numerology. It is in preview, and you always see the cost before you ask.
          </p>
        </Reveal>

        <div className="mt-16 lg:mt-20 lg:grid lg:h-[27rem] lg:grid-cols-[minmax(0,1fr)_14rem_24rem]">
          <ul className="grid lg:grid-rows-3">
            {SOURCES.map((source) => (
              <li key={source.label} className="flex flex-col justify-center border-t border-border py-6 first:border-t-0 lg:border-t-0 lg:py-0 lg:pr-6">
                <h3 className="flex flex-wrap items-baseline gap-x-3 font-display text-5xl font-light leading-none tracking-[-0.02em] text-foreground xl:text-6xl">
                  {source.amount}
                  <span className="font-sans text-sm font-normal tracking-normal text-muted-foreground">{source.label}</span>
                </h3>
                <p className="mt-3 text-base leading-relaxed text-muted-foreground">{source.note}</p>
              </li>
            ))}
          </ul>

          <Strands shape="wide" viewBox="0 0 224 432" className="hidden h-full w-full lg:block" />
          <Strands shape="tall" viewBox="0 0 300 120" className="mx-auto mt-4 block w-full max-w-md lg:hidden" />

          {/* The rose shape runs off the right edge on wide screens, and fills the width on small ones. */}
          <div className="relative -mx-4 flex flex-col justify-center rounded-t-[8rem] bg-tale-700 px-8 pb-16 pt-20 text-white sm:-mx-6 sm:items-center lg:mx-0 lg:items-start lg:rounded-none lg:bg-transparent lg:py-0 lg:pl-28 lg:pr-0">
            <div aria-hidden="true" className="absolute inset-y-0 -right-[50vw] left-0 hidden rounded-l-full bg-tale-700 lg:block" />
            <div className="relative w-full max-w-xs">
              <h3 className="font-display text-5xl font-light leading-none tracking-[-0.02em]">Astro AI</h3>
              <ul className="mt-6 text-lg">
                {COSTS.map((cost, index) => (
                  <li key={cost.feature} className={cn("flex items-baseline justify-between gap-4 py-3", index > 0 && "border-t border-white/25")}>
                    {cost.label}
                    <span className="whitespace-nowrap font-mono text-sm">{AI_FEATURE_COSTS[cost.feature].credits} credits</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <p className="mt-12 max-w-2xl text-sm leading-relaxed text-muted-foreground">
          Astro AI is for reflection and fun. It is not a substitute for medical, legal or financial advice.
        </p>
      </div>
    </section>
  );
}
