import Link from "next/link";
import { CalendarHeart, Heart } from "lucide-react";
import { greetingFor } from "@/lib/format";
import { daysBetween, formatDate } from "@/lib/dates";

interface HomeHeaderProps {
  name: string;
  initial: string;
  /** Null until someone joins the space. */
  partner: { name: string; initial: string } | null;
  /** Null until the couple sets a relationship start date in their profile. */
  relationshipStart: { year: number; month: number; day: number } | null;
  timezone: string;
  now: Date;
}

/** Greeting, today's date, partner avatars and the days-together counter. */
export function HomeHeader({ name, initial, partner, relationshipStart, timezone, now }: HomeHeaderProps) {
  const hour = Number(
    new Intl.DateTimeFormat("en-GB", { timeZone: timezone, hour: "2-digit", hourCycle: "h23" }).format(now)
  );
  const startInstant = relationshipStart
    ? new Date(Date.UTC(relationshipStart.year, relationshipStart.month - 1, relationshipStart.day))
    : null;
  // The start date counts as day 1.
  const dayCount = startInstant ? Math.max(1, daysBetween(startInstant, now, timezone) + 1) : 0;
  const today = formatDate(now, { weekday: "long", day: "numeric", month: "long" }, timezone);
  const greeting = partner ? `${greetingFor(hour)}, ${name} & ${partner.name}.` : `${greetingFor(hour)}, ${name}.`;

  return (
    <section aria-labelledby="home-greeting" className="relative isolate overflow-hidden rounded-3xl border border-border px-6 py-8 sm:px-10 sm:py-12">
      <div aria-hidden="true" className="hero-aurora pointer-events-none absolute inset-0 -z-10" />
      <div aria-hidden="true" className="bg-grid pointer-events-none absolute inset-0 -z-10 opacity-60" />
      <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl space-y-4">
          <p className="font-mono text-[0.8125rem] uppercase tracking-[0.14em] text-brand">{today}</p>
          <h1 id="home-greeting" className="font-display text-[2.75rem] font-light leading-[1.05] tracking-[-0.02em] text-foreground sm:text-6xl">
            {greeting}
          </h1>
          <p className="text-lg leading-relaxed text-muted-foreground">
            {partner ? "Your story, one moment at a time." : "Invite your partner to start your shared space."}
          </p>
        </div>

        <div className="shrink-0 space-y-3">
          <div className="flex -space-x-2.5">
            <span className="flex size-12 items-center justify-center rounded-full bg-tale-300 text-base font-semibold text-tale-950 ring-2 ring-background">
              {initial}
            </span>
            {partner ? (
              <span className="flex size-12 items-center justify-center rounded-full bg-sage-200 text-base font-semibold text-tale-950 ring-2 ring-background">
                {partner.initial}
              </span>
            ) : null}
          </div>
          {startInstant ? (
            <div>
              <p className="flex items-center gap-2.5 font-display text-5xl font-light leading-none tracking-[-0.02em] text-foreground">
                Day {dayCount.toLocaleString("en-GB")}
                <Heart className="size-5 fill-brand text-brand" aria-hidden="true" />
              </p>
              <p className="mt-2.5 flex items-center gap-1.5 text-sm text-muted-foreground">
                <CalendarHeart className="size-4" aria-hidden="true" />
                Together since {formatDate(startInstant, { day: "numeric", month: "short", year: "numeric" }, "UTC")}
              </p>
            </div>
          ) : (
            <Link href="/app/profile" className="inline-block border-b-2 border-brand pb-0.5 text-sm font-medium text-foreground">
              Add the day you started together
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
