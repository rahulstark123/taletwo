import Link from "next/link";
import { Check } from "lucide-react";
import { Reveal } from "@/components/site/reveal";
import { SectionHeading } from "@/components/site/section-heading";
import { pill } from "@/components/site/styles";
import { PLAN_AI_CREDITS_PER_MONTH, SIGNUP_AI_CREDITS } from "@/config/ai-credits";
import { PLAN_LIMITS } from "@/config/plan-limits";
import { APP_PLANS, type PlanId } from "@/config/subscriptions";
import { formatMoney } from "@/lib/locale";
import { cn } from "@/lib/utils";

/** What each plan gives, in short lines. Numbers come from the same config the app enforces. */
const POINTS: Record<PlanId, string[]> = {
  free: [
    "Your private space for two",
    `${PLAN_LIMITS.free.photos} photos and ${PLAN_LIMITS.free.notes} shared notes`,
    `${PLAN_LIMITS.free.lettersPerMonth} letters and ${PLAN_LIMITS.free.confessionsPerMonth} confessions a month`,
    `Daily questions and ${PLAN_LIMITS.free.games} games`,
    `${SIGNUP_AI_CREDITS} Astro AI credits at signup`,
  ],
  pro: [
    `${PLAN_LIMITS.pro.photos.toLocaleString("en-US")} photos, unlimited notes and plans`,
    "Unlimited letters, with “Open when” dates",
    `Party Room calls, ${PLAN_LIMITS.pro.partyMinutesPerWeek} minutes a week`,
    "All 21 couple games",
    `${PLAN_AI_CREDITS_PER_MONTH.pro} Astro AI credits a month`,
  ],
  max: [
    "Everything in Pro",
    "Unlimited photos, with fair use",
    `Party Room calls, ${PLAN_LIMITS.max.partyMinutesPerWeek} minutes a week`,
    "Unlimited confessions",
    `${PLAN_AI_CREDITS_PER_MONTH.max} Astro AI credits a month`,
  ],
};

export function Plans() {
  return (
    <section id="pricing" className="bg-muted/60 py-28 sm:py-36">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Pricing"
          title="Start free. Grow together."
          description="One payment covers both of you. Pro and Max last a month or a year and do not renew by themselves. Your first space starts with 7 days of Pro, free."
        />
        <div className="mt-16 grid gap-4 md:grid-cols-3">
          {APP_PLANS.map((plan, index) => {
            const featured = plan.id === "pro";
            const paid = plan.monthlyMinor > 0;
            return (
              <Reveal key={plan.id} delay={index * 0.08} className="h-full">
                <article
                  className={cn(
                    "flex h-full flex-col rounded-3xl p-7 sm:p-8",
                    featured ? "bg-tale-700 text-white shadow-2xl shadow-tale-950/20" : "border border-border bg-card text-foreground shadow-sm",
                  )}
                >
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="font-display text-3xl font-light">{plan.name}</h3>
                    {plan.highlight && (
                      <span className={cn("rounded-full px-3 py-1 font-mono text-[0.7rem] uppercase tracking-wider", featured ? "bg-white/15" : "bg-accent")}>
                        {plan.highlight}
                      </span>
                    )}
                  </div>
                  <p className="mt-8 font-display text-6xl font-light leading-none tracking-[-0.03em]">
                    {paid ? formatMoney(plan.monthlyMinor / 100, "INR") : "₹0"}
                    <span className="ml-2 font-sans text-sm font-normal tracking-normal text-current/80">{paid ? "a month" : "forever"}</span>
                  </p>
                  <p className="mt-3 min-h-10 text-sm leading-relaxed text-current/80">
                    {paid
                      ? `or ${formatMoney(plan.yearlyMinor / 100, "INR")} a year. Outside India, ${formatMoney(plan.usdMonthlyMinor / 100, "USD")} a month.`
                      : "No card needed."}
                  </p>
                  <ul className="mb-8 mt-6 text-[0.95rem]">
                    {POINTS[plan.id].map((point) => (
                      <li key={point} className={cn("flex items-start gap-3 border-t py-3", featured ? "border-white/25" : "border-border")}>
                        <Check className={cn("mt-1 size-4 shrink-0", !featured && "text-brand")} aria-hidden="true" />
                        {point}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/signup"
                    className={pill(
                      featured ? "primary" : "outline",
                      cn("mt-auto h-12 w-full", featured && "bg-white text-tale-900 shadow-none hover:bg-tale-50 focus-visible:ring-white/70"),
                    )}
                  >
                    {paid ? `Choose ${plan.name}` : "Start free"}
                  </Link>
                </article>
              </Reveal>
            );
          })}
        </div>
        <p className="mt-10 text-center">
          <Link href="/pricing" className="font-medium text-foreground underline decoration-brand decoration-2 underline-offset-8">
            Compare every plan
          </Link>
        </p>
      </div>
    </section>
  );
}
