"use client";

import Link from "next/link";
import { useState } from "react";
import { Check, Minus } from "lucide-react";
import { APP_PLANS, PLAN_FEATURES, priceFor, yearlySavingPercent, type AppPlan, type BillingCycle, type FeatureValue } from "@/config/subscriptions";
import { pill } from "@/components/site/styles";
import { formatMoney } from "@/lib/locale";
import { cn } from "@/lib/utils";

/**
 * Public pricing: plan cards and the full comparison. Every number comes from config/subscriptions.ts, the
 * same source the app's Subscriptions page uses, so the public page and the app always agree.
 */
export function PricingTable() {
  const [cycle, setCycle] = useState<BillingCycle>("month");
  const saving = Math.max(...APP_PLANS.map(yearlySavingPercent));

  return (
    <div className="space-y-16">
      <div className="flex flex-col items-center gap-4">
        <div role="radiogroup" aria-label="Billing period" className="inline-flex rounded-full border border-border bg-card p-1">
          {(["month", "year"] as const).map((option) => {
            const active = cycle === option;
            return (
              <button
                key={option}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => setCycle(option)}
                className={cn(
                  "min-h-11 cursor-pointer rounded-full px-6 text-sm font-medium outline-none transition-colors focus-visible:ring-[3px] focus-visible:ring-ring/50",
                  active ? "bg-brand text-brand-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"
                )}
              >
                {option === "month" ? "Monthly" : "Yearly"}
                {option === "year" && saving > 0 && (
                  <span className={cn("ml-2 text-xs", active ? "text-brand-foreground/85" : "text-brand")}>Save {saving}%</span>
                )}
              </button>
            );
          })}
        </div>
        <p className="text-center text-sm text-muted-foreground">
          One payment covers both partners in your space. Prices are in Indian rupees in India and US dollars elsewhere.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {APP_PLANS.map((plan) => (
          <PlanCard key={plan.id} plan={plan} cycle={cycle} />
        ))}
      </div>

      <div className="overflow-x-auto rounded-3xl border border-border bg-card shadow-sm">
        <table className="w-full min-w-[640px] text-left text-sm">
          <caption className="px-5 pb-2 pt-5 text-left font-display text-3xl font-light text-foreground">Compare every plan</caption>
          <thead className="text-sm text-muted-foreground">
            <tr>
              <th scope="col" className="px-5 py-3 font-medium">Feature</th>
              {APP_PLANS.map((p) => (
                <th key={p.id} scope="col" className="px-5 py-3 text-center font-medium">{p.name}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {PLAN_FEATURES.map((group) => (
              <FeatureGroupRows key={group.title} title={group.title} rows={group.rows} />
            ))}
          </tbody>
        </table>
      </div>

      <p className="mx-auto max-w-2xl text-center text-xs text-muted-foreground">
        Pro and Max are one-time payments for one month or one year. They do not renew automatically. Taxes, if any, are shown at checkout inside the app.
      </p>
    </div>
  );
}

function PriceLine({ plan, cycle }: { plan: AppPlan; cycle: BillingCycle }) {
  const free = plan.monthlyMinor === 0;
  const period = cycle === "year" ? "a year" : "a month";
  return (
    <div>
      <p className="font-display text-6xl font-light leading-none tracking-[-0.03em]">
        {free ? "₹0" : formatMoney(priceFor(plan, cycle, "INR") / 100, "INR")}
        <span className="ml-2 font-sans text-sm font-normal tracking-normal text-current/80">{free ? "forever" : period}</span>
      </p>
      <p className="mt-3 text-sm text-current/80">
        {free ? "No card needed." : `${formatMoney(priceFor(plan, cycle, "USD") / 100, "USD")} ${period} outside India`}
      </p>
    </div>
  );
}

function PlanCard({ plan, cycle }: { plan: AppPlan; cycle: BillingCycle }) {
  const featured = plan.id === "pro";
  return (
    <article
      aria-labelledby={`plan-${plan.id}`}
      className={cn(
        "flex flex-col rounded-3xl p-7 sm:p-8",
        featured ? "bg-tale-700 text-white shadow-2xl shadow-tale-950/20" : "border border-border bg-card text-foreground shadow-sm"
      )}
    >
      <div className="flex items-center justify-between gap-3">
        <h2 id={`plan-${plan.id}`} className="font-display text-3xl font-light">{plan.name}</h2>
        {plan.highlight && (
          <span className={cn("rounded-full px-3 py-1 font-mono text-[0.7rem] uppercase tracking-wider", featured ? "bg-white/15" : "bg-accent")}>{plan.highlight}</span>
        )}
      </div>
      <p className="mt-3 min-h-12 text-[0.95rem] leading-relaxed text-current/85">{plan.tagline}</p>
      <div className="mt-8">
        <PriceLine plan={plan} cycle={cycle} />
      </div>
      <div className="mt-auto pt-10">
        <Link
          href="/signup"
          className={pill(
            featured ? "primary" : "outline",
            cn("h-12 w-full", featured && "bg-white text-tale-900 shadow-none hover:bg-tale-50 focus-visible:ring-white/70")
          )}
        >
          {plan.monthlyMinor === 0 ? "Start free" : `Choose ${plan.name}`}
        </Link>
        <p className="mt-3 text-center text-xs text-current/80">
          {plan.monthlyMinor > 0 ? "Pay inside the app after you create your space." : "Upgrade whenever you like."}
        </p>
      </div>
    </article>
  );
}

function FeatureGroupRows({ title, rows }: { title: string; rows: { label: string; free: FeatureValue; pro: FeatureValue; max: FeatureValue }[] }) {
  return (
    <>
      <tr>
        <th scope="rowgroup" colSpan={4} className="bg-accent px-5 py-3 text-left font-mono text-xs font-medium uppercase tracking-wider text-brand">
          {title}
        </th>
      </tr>
      {rows.map((row) => (
        <tr key={row.label} className="border-t border-border">
          <th scope="row" className="px-5 py-3 text-left font-normal text-foreground">{row.label}</th>
          {(["free", "pro", "max"] as const).map((id) => (
            <td key={id} className="px-5 py-3 text-center text-foreground">
              <FeatureCell value={row[id]} />
            </td>
          ))}
        </tr>
      ))}
    </>
  );
}

function FeatureCell({ value }: { value: FeatureValue }) {
  if (value === true) return <Check className="mx-auto size-4 text-brand" aria-label="Included" />;
  if (value === false) return <Minus className="mx-auto size-4 text-muted-foreground" aria-label="Not included" />;
  return <span>{value}</span>;
}
