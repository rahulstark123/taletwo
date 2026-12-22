"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, Cake, Gamepad2, Luggage, Moon, Plus, Umbrella, Wifi, type LucideIcon } from "lucide-react";
import { Reveal } from "@/components/site/reveal";
import { SampleScreen } from "@/components/site/sample-screen";
import { EYEBROW, H2 } from "@/components/site/styles";
import { roomById, TONES } from "@/config/rooms";
import { cn } from "@/lib/utils";

/** Everyday moments, each matched with the room that helps. */
const MOMENTS: { id: string; title: string; icon: LucideIcon; text: string; room: string }[] = [
  { id: "apart", title: "Far apart", icon: Wifi, room: "party-room", text: "Different cities tonight. Call each other, put something on the shared screen and talk over the good parts." },
  { id: "quiet", title: "A quiet evening", icon: Moon, room: "daily-questions", text: "Nothing planned and nowhere to be. Answer one question each, then open both answers together." },
  { id: "hard", title: "A hard day", icon: Umbrella, room: "letters", text: "Some things are easier to write than to say. Leave a letter for the moment it is needed." },
  { id: "trip", title: "A trip ahead", icon: Luggage, room: "plans", text: "You keep saying “we should go”. Pick the date, split the list and watch it become real." },
  { id: "game", title: "Game night", icon: Gamepad2, room: "games", text: "Phones out, for once on purpose. Take turns, laugh a lot and learn something new about each other." },
  { id: "big", title: "A big day", icon: Cake, room: "special-days", text: "First meeting, birthday, anniversary. See how many days are left, and never be surprised by it." },
];

/**
 * Moments as a row of coloured panels: one is open, the others fold into strips with vertical titles.
 * On small screens the same panels stack and open downwards.
 */
export function MomentExplorer() {
  const [active, setActive] = useState(MOMENTS[0].id);

  return (
    <section id="moments" className="py-28 sm:py-36">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal className="max-w-3xl">
          <p className={EYEBROW}>Explore by moment</p>
          <h2 className={cn(H2, "mt-4")}>Pick the kind of day you are having.</h2>
        </Reveal>

        {/* --strip is the folded width. Content is sized from the container, so text does not re-wrap while a panel opens. */}
        <div className="mt-12 [--strip:3.5rem] [container-type:inline-size] xl:[--strip:4.5rem]">
          <div className="flex flex-col overflow-hidden rounded-3xl lg:h-[38rem] lg:flex-row">
            {MOMENTS.map((moment, index) => {
              const open = moment.id === active;
              const tone = TONES[index];
              const room = roomById(moment.room);
              const panelId = `moment-${moment.id}`;

              return (
                <div
                  key={moment.id}
                  className={cn(
                    "flex min-w-0 flex-col overflow-hidden transition-[flex-grow] duration-700 ease-in-out motion-reduce:transition-none lg:basis-[var(--strip)] lg:flex-row",
                    open ? "lg:grow" : "lg:grow-0",
                    tone.bg,
                    tone.text,
                  )}
                >
                  <h3 className="shrink-0 lg:h-full lg:w-[var(--strip)]">
                    <button
                      type="button"
                      aria-expanded={open}
                      aria-controls={panelId}
                      onClick={() => setActive(moment.id)}
                      className="flex w-full cursor-pointer items-center gap-4 px-5 py-5 text-left outline-none transition-colors hover:bg-current/10 focus-visible:ring-[3px] focus-visible:ring-inset focus-visible:ring-current/70 lg:h-full lg:flex-col lg:px-0 lg:py-7"
                    >
                      <moment.icon className="size-5 shrink-0" aria-hidden="true" />
                      <span className="flex-1 whitespace-nowrap font-display text-2xl leading-none lg:rotate-180 lg:text-right lg:[writing-mode:vertical-rl]">
                        {moment.title}
                      </span>
                      <Plus
                        aria-hidden="true"
                        className={cn("size-5 shrink-0 transition-[opacity,rotate] duration-500 motion-reduce:transition-none", open && "rotate-90 opacity-0")}
                      />
                    </button>
                  </h3>

                  <div
                    id={panelId}
                    role="region"
                    aria-label={moment.title}
                    inert={!open}
                    className={cn(
                      "grid transition-[grid-template-rows,opacity] duration-500 motion-reduce:transition-none lg:h-full lg:shrink-0 lg:grid-rows-[1fr]",
                      open ? "grid-rows-[1fr] opacity-100 lg:delay-200" : "grid-rows-[0fr] opacity-0",
                    )}
                  >
                    <div className="min-h-0 overflow-hidden lg:w-[calc(100cqw-6*var(--strip))]">
                      <div className="grid gap-10 pl-5 pt-3 lg:h-full lg:grid-cols-[1fr_15rem] lg:gap-8 lg:pl-6 lg:pt-8 xl:grid-cols-[1fr_19rem] xl:gap-12 xl:pl-8">
                        <div className="flex flex-col pr-5 lg:pb-8 lg:pr-0">
                          <p className="font-mono text-xs uppercase tracking-widest">{room.kind}</p>
                          <p className="mt-5 text-pretty font-display text-[1.75rem] font-light leading-[1.2] tracking-[-0.01em] xl:text-4xl xl:leading-[1.15]">
                            {moment.text}
                          </p>
                          <ul className="mt-7 grid gap-x-6 sm:grid-cols-2">
                            {room.points.map((point) => (
                              <li key={point} className="border-t border-current/25 py-2.5 text-sm font-medium">
                                {point}
                              </li>
                            ))}
                          </ul>
                          <div className="mt-8 flex flex-wrap items-center justify-between gap-x-4 gap-y-3 lg:mt-auto lg:pt-6">
                            <div>
                              <p className="text-lg font-semibold leading-tight">{room.name}</p>
                              <p className="mt-1 text-sm text-current/85">{room.outcome}</p>
                            </div>
                            <Link
                              href={`/features#${room.id}`}
                              className={cn(
                                "inline-flex min-h-11 items-center gap-1.5 whitespace-nowrap rounded-full px-5 text-sm font-semibold outline-none transition-colors focus-visible:ring-[3px] focus-visible:ring-current/70",
                                tone.button,
                              )}
                            >
                              See how it works
                              <ArrowUpRight className="size-4" aria-hidden="true" />
                            </Link>
                          </div>
                        </div>

                        {/* The screen runs off the bottom-right corner, so it reads as part of the panel and not as a card in it. */}
                        <div className="flex flex-col justify-end">
                          <p className="mb-3 font-mono text-[0.7rem] uppercase tracking-widest text-current/85">Sample screen</p>
                          <SampleScreen id={room.id} className="h-[25rem] rounded-tl-2xl lg:h-[29rem]" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
