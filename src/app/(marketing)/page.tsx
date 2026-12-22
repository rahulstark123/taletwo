import type { Metadata } from "next";
import { SITE, getAppUrl } from "@/config/site";
import { APP_PLANS } from "@/config/subscriptions";
import { LANDING_FAQS } from "@/config/faq";
import { JsonLd } from "@/components/seo/json-ld";
import { LandingHero } from "@/components/landing/hero";
import { RoomIndex } from "@/components/landing/room-index";
import { MomentExplorer } from "@/components/landing/moment-explorer";
import { Beliefs, FounderNote, HowItWorks, NameBand, Purpose, StatementBand } from "@/components/landing/story";
import { WhySection } from "@/components/landing/why-section";
import { AstroCredits } from "@/components/landing/astro-credits";
import { Plans } from "@/components/landing/plans";
import { FaqSection } from "@/components/landing/faq";
import { CtaBanner } from "@/components/site/cta-banner";
import { ContactLetter } from "@/components/site/contact-letter";

const HOME_TITLE = `${SITE.name} by ${SITE.parent.name}: a private app for couples`;
const HOME_DESCRIPTION =
  "Save shared memories, write love letters, plan together and play couple games in one private space for two. Free to start.";

export const metadata: Metadata = {
  title: { absolute: HOME_TITLE },
  description: HOME_DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    url: "/",
    siteName: SITE.name,
    type: "website",
  },
  twitter: { card: "summary_large_image", title: HOME_TITLE, description: HOME_DESCRIPTION },
};

/** Structured data for the app and its questions. Prices come from the same plan config the pricing page uses. */
const appJsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: SITE.name,
  description: HOME_DESCRIPTION,
  applicationCategory: "LifestyleApplication",
  operatingSystem: "Any modern web browser",
  url: getAppUrl(),
  publisher: { "@type": "Organization", name: SITE.parent.name, url: SITE.parent.url },
  offers: APP_PLANS.map((plan) => ({
    "@type": "Offer",
    name: `${plan.name} plan`,
    price: plan.monthlyMinor / 100,
    priceCurrency: "INR",
    description: plan.tagline,
  })),
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: LANDING_FAQS.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  })),
};

/** Landing page. Section order and layout follow the Rasim Labs home page, in TaleTwo's colours. */
export default function LandingPage() {
  return (
    <>
      <JsonLd data={[appJsonLd, faqJsonLd]} />
      <LandingHero />
      <RoomIndex />
      <Purpose />
      <MomentExplorer />
      <StatementBand />
      <HowItWorks />
      <WhySection />
      <FounderNote />
      <NameBand />
      <Beliefs />
      <AstroCredits />
      <Plans />
      <FaqSection faqs={LANDING_FAQS} />
      <CtaBanner />
      <ContactLetter />
    </>
  );
}
