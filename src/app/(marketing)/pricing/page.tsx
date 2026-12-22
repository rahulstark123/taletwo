import type { Metadata } from "next";
import { FaqSection } from "@/components/landing/faq";
import { PricingTable } from "@/components/marketing/pricing-table";
import { CtaBanner } from "@/components/site/cta-banner";
import { PageHero } from "@/components/site/page-hero";
import { LANDING_FAQS } from "@/config/faq";

export const metadata: Metadata = {
  title: "Pricing: free couples app with Pro and Max plans",
  description:
    "TaleTwo is free to start. Pro and Max unlock more room, unlimited notes and letters, every couple game and more. One subscription covers both partners.",
  alternates: { canonical: "/pricing" },
  openGraph: { title: "TaleTwo pricing", url: "/pricing" },
};

/** The money questions from the landing page, so both pages always give the same answer. */
const PRICING_FAQS = LANDING_FAQS.filter((item) => /free|subscription|credits|photos/i.test(item.q));

export default function PricingPage() {
  return (
    <>
      <PageHero
        eyebrow="Pricing"
        title="Simple plans for your shared space."
        description="Start free and upgrade when you want more room. One payment covers both partners, and your first space begins with 7 days of Pro."
      />
      <section aria-label="Plans" className="py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <PricingTable />
        </div>
      </section>
      <div className="bg-muted/60">
        <FaqSection faqs={PRICING_FAQS} title="Before you choose." id="pricing-questions" />
      </div>
      <CtaBanner />
    </>
  );
}
