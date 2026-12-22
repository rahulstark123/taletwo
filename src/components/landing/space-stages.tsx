"use client";

import { useEffect, useState } from "react";
import { Heart } from "lucide-react";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { cn } from "@/lib/utils";

const STAGE_MS = 2800;

const STAGES = [
  { label: "Create", note: "Your space gets a code" },
  { label: "Join", note: "Your partner enters it" },
  { label: "Share", note: "You write the same story" },
];

const CODE = ["T", "W", "O", "4", "U", "S"];

/**
 * A couple space being opened in front of the visitor: a code, two people, then a shared story.
 * It cycles on its own, and choosing a stage stops the cycle. Reduced motion shows the last stage.
 */
export function SpaceStages() {
  const reducedMotion = useReducedMotion();
  const [chosen, setChosen] = useState<number | null>(null);
  const [auto, setAuto] = useState(0);

  useEffect(() => {
    if (reducedMotion || chosen !== null) return;
    const id = window.setInterval(() => setAuto((current) => (current + 1) % STAGES.length), STAGE_MS);
    return () => window.clearInterval(id);
  }, [reducedMotion, chosen]);

  const stage = chosen ?? (reducedMotion ? 2 : auto);
  const layer = (index: number) =>
    cn("col-start-1 row-start-1 flex flex-col justify-center transition-opacity duration-700", stage === index ? "opacity-100" : "opacity-0");

  return (
    <div>
      {/* Decorative screen; the stage buttons below carry the meaning for screen readers. */}
      <div aria-hidden="true" className="overflow-hidden rounded-xl border border-white/15 bg-[#3a1822] shadow-2xl shadow-black/40">
        <div className="flex items-center gap-1.5 border-b border-white/10 px-4 py-3">
          {[0, 1, 2].map((dot) => (
            <span key={dot} className="size-2.5 rounded-full bg-white/20" />
          ))}
          <span className="ml-3 rounded-md bg-white/[0.06] px-3 py-1 font-mono text-[0.7rem] text-white/60">taletwo.rasimlabs.store</span>
        </div>

        {/* All three stages share one grid cell and cross-fade, so the screen never changes size. */}
        <div className="grid min-h-80 p-6 sm:p-8">
          <div className={layer(0)}>
            <p className="text-center text-sm text-white/70">Your space code</p>
            <div className="mt-4 flex justify-center gap-2">
              {CODE.map((character, index) => (
                <span
                  key={index}
                  className="flex h-14 w-10 items-center justify-center rounded-lg border border-dashed border-tale-300/60 font-mono text-xl text-tale-200 sm:h-16 sm:w-12 sm:text-2xl"
                >
                  {character}
                </span>
              ))}
            </div>
            <p className="mt-5 text-center text-xs text-white/60">Share it with one person only</p>
          </div>

          <div className={layer(1)}>
            <div className="flex items-center justify-center">
              <span className="flex size-24 items-center justify-center rounded-full bg-tale-300 font-display text-xl text-tale-950">You</span>
              <span className="z-10 -mx-3 flex size-12 items-center justify-center rounded-full bg-tale-700">
                <Heart className="size-5 fill-white text-white" />
              </span>
              <span className="flex size-24 items-center justify-center rounded-full bg-sage-200 font-display text-xl text-tale-950">Them</span>
            </div>
            <p className="mt-6 text-center font-display text-2xl">You are both in</p>
            <p className="mt-1 text-center text-xs text-white/60">2 of 2 places taken</p>
          </div>

          <div className={layer(2)}>
            <p className="font-display text-2xl">Today, together</p>
            <ul className="mt-4 divide-y divide-white/10 text-sm">
              {[
                { what: "The rain at the lake", tag: "Memory", tone: "bg-tale-300/15 text-tale-200" },
                { what: "Open when you need a smile", tag: "Letter", tone: "bg-sage-200/15 text-sage-200" },
                { what: "Weekend in the hills", tag: "Plan", tone: "bg-white/10 text-white/80" },
                { what: "Both answers are ready", tag: "Question", tone: "bg-tale-300/15 text-tale-200" },
              ].map((row) => (
                <li key={row.what} className="flex items-center justify-between gap-3 py-3">
                  <span className="text-white/90">{row.what}</span>
                  <span className={cn("rounded-full px-2.5 py-0.5 text-[0.7rem]", row.tone)}>{row.tag}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div role="group" aria-label="How a couple space opens" className="mt-6 grid grid-cols-3 gap-3">
        {STAGES.map((step, index) => {
          const active = index === stage;
          return (
            <button
              key={step.label}
              type="button"
              aria-pressed={active}
              onClick={() => setChosen(index)}
              className="cursor-pointer rounded-md text-left outline-none focus-visible:ring-[3px] focus-visible:ring-tale-300/60"
            >
              <span className="block h-0.5 overflow-hidden rounded-full bg-white/15">
                <span
                  className={cn("block h-full bg-tale-300 transition-[width] ease-linear", index <= stage ? "w-full" : "w-0")}
                  style={{ transitionDuration: active && chosen === null && !reducedMotion ? `${STAGE_MS}ms` : "300ms" }}
                />
              </span>
              <span className="mt-3 block font-mono text-xs text-tale-300">0{index + 1}</span>
              <span className={cn("mt-1 block font-display text-xl transition-colors", active ? "text-white" : "text-white/65")}>{step.label}</span>
              <span className="mt-0.5 block text-xs text-white/65 sm:text-sm">{step.note}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
