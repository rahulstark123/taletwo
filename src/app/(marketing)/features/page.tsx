import type { Metadata } from "next";
import { Check } from "lucide-react";
import { CtaBanner } from "@/components/site/cta-banner";
import { PageHero } from "@/components/site/page-hero";
import { Reveal } from "@/components/site/reveal";
import { SampleScreen } from "@/components/site/sample-screen";
import { EYEBROW } from "@/components/site/styles";
import { ROOMS, TONES } from "@/config/rooms";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Couples app features: memories, love letters, plans and games",
  description:
    "Shared memories, notes, love letters, plans, bucket lists, special days, daily questions, video calls, a shared calendar, couple games and Astro AI, all in one private space for two.",
  alternates: { canonical: "/features" },
  openGraph: { title: "TaleTwo features", url: "/features" },
};

export default function FeaturesPage() {
  return (
    <>
      <PageHero
        eyebrow="Features"
        title="Twelve rooms, and only two keys."
        description="Each part of TaleTwo is built for a couple. Your memories, words and plans are shared only between you and your partner."
      />

      <nav aria-label="Features on this page" className="mx-auto max-w-7xl px-4 pt-10 sm:px-6">
        <ul className="flex flex-wrap gap-2">
          {ROOMS.map((room) => (
            <li key={room.id}>
              <a
                href={`#${room.id}`}
                className="flex min-h-11 items-center gap-2 rounded-full border border-border bg-card px-4 text-sm font-medium text-foreground outline-none transition-colors hover:bg-accent focus-visible:ring-[3px] focus-visible:ring-ring/50"
              >
                <room.icon className="size-4 text-brand" aria-hidden="true" />
                {room.name}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="mx-auto max-w-7xl px-4 pb-28 pt-10 sm:px-6 sm:pb-36">
        {ROOMS.map((room, index) => (
          <section
            key={room.id}
            id={room.id}
            aria-labelledby={`${room.id}-title`}
            className="grid items-center gap-12 border-b border-border py-16 last:border-b-0 sm:py-24 lg:grid-cols-2 lg:gap-20"
          >
            <Reveal className={cn(index % 2 === 1 && "lg:order-2")}>
              <p className={EYEBROW}>{room.kind}</p>
              <h2
                id={`${room.id}-title`}
                className="mt-4 font-display text-5xl font-light leading-none tracking-[-0.03em] text-foreground sm:text-7xl"
              >
                {room.name}
              </h2>
              <p className="mt-6 text-xl font-semibold tracking-[-0.01em] text-foreground">{room.outcome}</p>
              <p className="mt-3 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">{room.body}</p>
              <ul className="mt-8 grid gap-x-8 sm:grid-cols-2">
                {room.points.map((point) => (
                  <li key={point} className="flex items-start gap-3 border-t border-border py-3 text-[0.95rem] text-foreground">
                    <Check className="mt-1 size-4 shrink-0 text-brand" aria-hidden="true" />
                    {point}
                  </li>
                ))}
              </ul>
            </Reveal>

            {/* The screen runs off the bottom of its colour panel, as on the home page. */}
            <Reveal delay={0.08} className={cn("overflow-hidden rounded-3xl px-8 pt-10 sm:px-16 sm:pt-14", TONES[index % TONES.length].bg)}>
              <SampleScreen id={room.id} className="mx-auto h-[26rem] max-w-[21rem] rounded-t-[1.75rem] shadow-2xl shadow-tale-950/30" />
            </Reveal>
          </section>
        ))}
      </div>

      <CtaBanner title="Ready to open your little world?" />
    </>
  );
}
