"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, CreditCard, KeyRound, Lock, MessagesSquare, Pause, Play, Smartphone, Sparkles, type LucideIcon } from "lucide-react";
import { Reveal } from "@/components/site/reveal";
import { EYEBROW, H2 } from "@/components/site/styles";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { cn } from "@/lib/utils";

const POINTS: { icon: LucideIcon; title: string; body: string }[] = [
  { icon: CreditCard, title: "One payment covers you both", body: "Upgrade once and the whole space gets the plan. There is no second bill for your partner." },
  { icon: Sparkles, title: "No surprise renewals", body: "Pro and Max are one-time payments for a month or a year. When the time is up, nothing is charged by itself." },
  { icon: Lock, title: "Confessions even we cannot read", body: "They are sealed on your device with a password you choose, before they reach us." },
  { icon: KeyRound, title: "Joined with one short code", body: "No hunting for each other by email. Share six characters and you are in the same space." },
  { icon: Smartphone, title: "Works on the phone you have", body: "TaleTwo runs in the browser, on mobile and on a laptop. There is nothing to install." },
  { icon: MessagesSquare, title: "Real people on the other side", body: "Raise a ticket in the app, or write to us. Every message is read by the team." },
];

const AUTOPLAY_MS = 5000;

const PANELS = [
  { panel: "from-tale-200 to-tale-50 dark:from-tale-400/30 dark:to-tale-400/5", icon: "text-tale-700 dark:text-tale-300" },
  { panel: "from-sage-200 to-sage-200/30 dark:from-sage-300/25 dark:to-sage-300/5", icon: "text-sage-700 dark:text-sage-300" },
];

const arrowClass =
  "absolute top-1/2 z-10 flex size-12 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-background text-foreground shadow-md outline-none transition-opacity hover:bg-accent focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-40";

/**
 * Reasons as a centred carousel: the active card is large and bright, the neighbours are smaller and dimmed.
 * It moves by itself until the visitor uses an arrow or the pause button. Reduced motion turns that off.
 */
export function WhySection() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const reducedMotion = useReducedMotion();
  const autoplay = playing && !reducedMotion;
  const last = POINTS.length - 1;

  useEffect(() => {
    if (!autoplay) return;
    const id = window.setInterval(() => setIndex((current) => (current + 1) % POINTS.length), AUTOPLAY_MS);
    return () => window.clearInterval(id);
  }, [autoplay]);

  function go(next: number) {
    setPlaying(false);
    setIndex(Math.min(Math.max(next, 0), last));
  }

  return (
    <section id="why" className="bg-aurora-band overflow-hidden py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-6 lg:grid-cols-2 lg:items-end lg:gap-16">
          <Reveal>
            <p className={EYEBROW}>Why TaleTwo</p>
            <h2 className={cn(H2, "mt-4")}>Private, simple and fair to both of you.</h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="text-pretty text-lg leading-relaxed text-foreground/80">Built in India, for couples in any country and any time zone.</p>
          </Reveal>
        </div>
      </div>

      <div role="region" aria-roledescription="carousel" aria-label="Why TaleTwo" className="relative mt-14 [--gap:1.5rem] [--w:min(21rem,78vw)]">
        <div className="overflow-hidden py-6" aria-live={autoplay ? "off" : "polite"}>
          <ul
            className="relative left-1/2 flex w-max gap-[var(--gap)] transition-transform duration-500 ease-out motion-reduce:transition-none"
            style={{ transform: `translateX(calc(var(--w) / -2 - ${index} * (var(--w) + var(--gap))))` }}
          >
            {POINTS.map((point, i) => {
              const tint = PANELS[i % PANELS.length];
              const active = i === index;
              return (
                <li
                  key={point.title}
                  aria-roledescription="slide"
                  aria-label={`${i + 1} of ${POINTS.length}`}
                  aria-hidden={!active}
                  inert={!active}
                  className={cn("w-[var(--w)] shrink-0 transition-all duration-500 motion-reduce:transition-none", active ? "scale-100 opacity-100" : "scale-90 opacity-50")}
                >
                  <article
                    className={cn(
                      "flex h-full min-h-[27rem] flex-col rounded-3xl bg-card p-5 transition-shadow duration-500",
                      active ? "shadow-2xl shadow-tale-950/15" : "shadow-sm",
                    )}
                  >
                    <div className={cn("relative flex h-48 items-center justify-center overflow-hidden rounded-2xl bg-linear-to-br", tint.panel)}>
                      <span className="absolute left-4 top-3 font-mono text-xs tabular-nums text-foreground/70">
                        0{i + 1} / 0{POINTS.length}
                      </span>
                      <point.icon className={cn("size-20", tint.icon)} strokeWidth={1.25} aria-hidden="true" />
                    </div>
                    <h3 className="mt-6 text-xl font-semibold tracking-[-0.01em] text-foreground">{point.title}</h3>
                    <p className="mt-2 text-[0.95rem] leading-relaxed text-muted-foreground">{point.body}</p>
                  </article>
                </li>
              );
            })}
          </ul>
        </div>

        <button type="button" onClick={() => go(index - 1)} disabled={index === 0} aria-label="Previous reason" className={cn(arrowClass, "left-3 lg:left-[max(1rem,calc(50%-34rem))]")}>
          <ChevronLeft className="size-5" aria-hidden="true" />
        </button>
        <button type="button" onClick={() => go(index + 1)} disabled={index === last} aria-label="Next reason" className={cn(arrowClass, "right-3 lg:right-[max(1rem,calc(50%-34rem))]")}>
          <ChevronRight className="size-5" aria-hidden="true" />
        </button>

        {!reducedMotion && (
          <div className="mt-6 flex justify-center">
            <button
              type="button"
              onClick={() => setPlaying((current) => !current)}
              aria-label={autoplay ? "Pause automatic sliding" : "Start automatic sliding"}
              className="flex size-11 cursor-pointer items-center justify-center rounded-full bg-background text-foreground shadow-md outline-none hover:bg-accent focus-visible:ring-[3px] focus-visible:ring-ring/50"
            >
              {autoplay ? <Pause className="size-4" aria-hidden="true" /> : <Play className="size-4" aria-hidden="true" />}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
