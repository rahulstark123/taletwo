"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { HeroSpotlight } from "@/components/site/hero-spotlight";
import { SampleScreen } from "@/components/site/sample-screen";
import { pill } from "@/components/site/styles";
import { TypewriterWord } from "@/components/site/typewriter-word";
import { ROOMS } from "@/config/rooms";
import { cn } from "@/lib/utils";

/** The headline ends with a phrase that cycles through these. Each one brings its own screen to the front. */
const PHRASES = [
  { text: "made for two.", screen: "special-days" },
  { text: "for love letters.", screen: "letters" },
  { text: "for missing you.", screen: "party-room" },
  { text: "for big dreams.", screen: "bucket-list" },
];
const WORDS = PHRASES.map((phrase) => phrase.text);

export function LandingHero() {
  const [index, setIndex] = useState(0);

  return (
    <section id="top" className="relative isolate overflow-hidden">
      <div aria-hidden="true" className="hero-aurora pointer-events-none absolute inset-0 -z-10" />
      <div aria-hidden="true" className="bg-grid pointer-events-none absolute inset-0 -z-10 opacity-60" />
      <HeroSpotlight />

      <div className="mx-auto grid max-w-7xl gap-16 px-4 pb-14 pt-36 sm:px-6 lg:grid-cols-[1.25fr_1fr] lg:items-center lg:gap-10 lg:pt-32">
        <div>
          <h1 className="font-display text-[2.75rem] font-normal leading-[1.05] tracking-[-0.025em] text-foreground sm:text-7xl lg:text-[3.75rem] xl:text-[5rem]">
            {/* Screen readers get one steady headline instead of letters being typed. */}
            <span className="sr-only">Your little world, made for two.</span>
            <span aria-hidden="true" className="block">Your little world,</span>
            <span aria-hidden="true" className="block min-h-[1.05em] text-brand">
              <TypewriterWord words={WORDS} onWordChange={setIndex} />
            </span>
          </h1>
          <p className="mt-7 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground sm:text-xl">
            TaleTwo is a private space for couples. Keep your memories, write love letters, plan what comes next and
            spend time together, even from far away.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link href="/signup" className={pill()}>
              Create your space
              <ArrowRight aria-hidden="true" className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            <Link href="/#inside" className={pill("outline")}>
              Look inside
            </Link>
          </div>
          <p className="mt-6 text-sm text-muted-foreground">Free to start. No card needed.</p>
        </div>

        <HeroDeck active={PHRASES[index].screen} />
      </div>

      <RoomsMarquee />
    </section>
  );
}

const CARDS = [
  { id: "special-days", frame: "bg-tale-300" },
  { id: "letters", frame: "bg-tale-700" },
  { id: "party-room", frame: "bg-sage-200" },
  { id: "bucket-list", frame: "bg-tale-900" },
];

/** Where a card sits by its place in the deck: 0 is the front, the last one waits on the left. */
const PLACES = [
  "z-40 -rotate-2",
  "z-30 translate-x-[16%] -translate-y-[3%] rotate-[5deg] scale-[0.96]",
  "z-20 translate-x-[30%] -translate-y-[3%] rotate-[12deg] scale-[0.9]",
  "z-10 -translate-x-[18%] translate-y-[1%] -rotate-[10deg] scale-[0.93]",
];

/** A hand of sample screens. The one that matches the headline comes to the front. */
function HeroDeck({ active }: { active: string }) {
  const front = Math.max(0, CARDS.findIndex((card) => card.id === active));

  return (
    <div className="flex flex-col items-center">
      <div aria-hidden="true" className="relative h-[27rem] w-[16.5rem] sm:h-[30rem] sm:w-[19rem] xl:h-[32rem] xl:w-[21rem]">
        {CARDS.map((card, index) => (
          <div
            key={card.id}
            className={cn(
              "absolute inset-0 rounded-[2rem] p-2.5 shadow-2xl shadow-tale-950/25 transition-[translate,rotate,scale] duration-700 ease-[cubic-bezier(0.3,1.2,0.4,1)] motion-reduce:transition-none",
              card.frame,
              PLACES[(index - front + CARDS.length) % CARDS.length],
            )}
          >
            <SampleScreen id={card.id} className="h-full rounded-[1.4rem]" />
          </div>
        ))}
      </div>
      <p className="mt-9 text-sm text-muted-foreground">Sample screens</p>
    </div>
  );
}

/** Slow strip of everything inside TaleTwo. It repeats what the page says below, so it is hidden from screen readers. */
function RoomsMarquee() {
  return (
    <div
      aria-hidden="true"
      className="relative border-y border-border bg-background/70 py-5 backdrop-blur [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]"
    >
      <div className="animate-marquee flex w-max">
        {[0, 1].map((half) => (
          <ul key={half} className="flex shrink-0 items-center gap-12 pr-12">
            {ROOMS.map((room) => (
              <li key={room.id} className="flex items-center gap-3 whitespace-nowrap text-sm font-medium text-muted-foreground">
                <room.icon className="size-5 text-brand" />
                {room.name}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
