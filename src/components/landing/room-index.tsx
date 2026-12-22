"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/site/reveal";
import { EYEBROW, H2 } from "@/components/site/styles";
import { ROOMS, TONES } from "@/config/rooms";
import { cn } from "@/lib/utils";

const FEATURED = ROOMS.slice(0, 4);

/**
 * The main rooms as a full-width list in very large type. One row is always lit with its colour: the one
 * under the pointer or focus, or, while scrolling, the one nearest the middle of the screen.
 */
export function RoomIndex() {
  const listRef = useRef<HTMLUListElement>(null);
  const [lit, setLit] = useState(0);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const rows = Array.from(list.children);
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries.find((item) => item.isIntersecting);
        if (entry) setLit(rows.indexOf(entry.target));
      },
      // A thin line across the middle of the screen: whichever row crosses it lights up.
      { rootMargin: "-50% 0px -50% 0px" },
    );
    rows.forEach((row) => observer.observe(row));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="inside" className="pt-28 sm:pt-36">
      <Reveal className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 lg:grid-cols-2 lg:items-end lg:gap-16">
        <div>
          <p className={EYEBROW}>Inside your space</p>
          <h2 className={cn(H2, "mt-4")}>Twelve little rooms. One private home.</h2>
        </div>
        <p className="text-pretty text-lg leading-relaxed text-muted-foreground">
          Each room does one thing well, and everything in it is shared only between the two of you.{" "}
          <Link href="/features" className="font-medium text-foreground underline decoration-brand decoration-2 underline-offset-4">
            See all twelve
          </Link>
        </p>
      </Reveal>

      <ul ref={listRef} className="mt-14 border-b border-border sm:mt-20">
        {FEATURED.map((room, index) => {
          const active = index === lit;
          const tone = TONES[index];
          return (
            <li
              key={room.id}
              onPointerEnter={(event) => event.pointerType === "mouse" && setLit(index)}
              onFocus={() => setLit(index)}
              className={cn(
                "relative isolate overflow-hidden border-t border-border transition-colors duration-300",
                active ? tone.text : "text-foreground",
              )}
            >
              {/* The colour rises from the bottom edge of the row. */}
              <span
                aria-hidden="true"
                className={cn(
                  "absolute inset-0 -z-10 origin-bottom transition-transform duration-500 ease-out motion-reduce:transition-none",
                  tone.bg,
                  active ? "scale-y-100" : "scale-y-0",
                )}
              />
              <div className="mx-auto grid max-w-7xl gap-x-10 gap-y-4 px-4 py-9 sm:px-6 md:grid-cols-[1.35fr_1fr_auto] md:items-center md:py-10">
                <h3
                  className={cn(
                    "font-display text-[3.5rem] font-light leading-[0.95] tracking-[-0.03em] transition-transform duration-500 ease-out motion-reduce:transition-none sm:text-7xl lg:text-[7rem]",
                    active && "md:translate-x-4",
                  )}
                >
                  {room.name}
                </h3>
                <div>
                  <p className="font-mono text-xs uppercase tracking-widest text-current/85">{room.kind}</p>
                  <p className="mt-2 text-xl font-semibold leading-snug tracking-[-0.01em]">{room.outcome}</p>
                  <p className="mt-2 max-w-md text-pretty text-[0.95rem] leading-relaxed text-current/85">{room.body}</p>
                </div>
                {/* The link covers the whole row. */}
                <Link
                  href={`/features#${room.id}`}
                  aria-label={`More about ${room.name}`}
                  className="flex w-fit items-center gap-2 text-base font-semibold outline-none after:absolute after:inset-0 focus-visible:after:ring-[3px] focus-visible:after:ring-inset focus-visible:after:ring-current/70"
                >
                  <span className="md:hidden">More about it</span>
                  <ArrowUpRight
                    aria-hidden="true"
                    strokeWidth={1.25}
                    className={cn(
                      "size-6 transition-[rotate,opacity] duration-500 motion-reduce:transition-none md:size-16",
                      active ? "rotate-0" : "md:rotate-45 md:opacity-40",
                    )}
                  />
                </Link>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
