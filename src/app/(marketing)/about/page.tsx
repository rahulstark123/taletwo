import type { Metadata } from "next";
import { Purpose, StatementBand } from "@/components/landing/story";
import { CtaBanner } from "@/components/site/cta-banner";
import { PageHero } from "@/components/site/page-hero";
import { Reveal } from "@/components/site/reveal";
import { EYEBROW } from "@/components/site/styles";
import { SITE } from "@/config/site";

export const metadata: Metadata = {
  title: "About TaleTwo: a private app for couples",
  description: "Why TaleTwo exists: a calm, private place for two people to keep their memories and plan their future.",
  alternates: { canonical: "/about" },
  openGraph: { title: "About TaleTwo", url: "/about" },
};

const linkClass = "font-medium text-foreground underline decoration-brand decoration-2 underline-offset-4";

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="About" title="A little world, made for two." description={SITE.description} />

      <section aria-label="Why we built it" className="py-20 sm:py-28">
        <Reveal className="mx-auto max-w-4xl space-y-8 px-4 sm:px-6">
          <p className="text-pretty font-display text-3xl font-light leading-snug tracking-[-0.01em] text-foreground sm:text-4xl">
            Most of the things couples care about are scattered: photos in one app, plans in a chat, dreams in a notebook
            that never gets opened. TaleTwo gathers them into one private space.
          </p>
          <p className="text-pretty text-lg leading-relaxed text-muted-foreground">
            We are building for couples wherever they are: newly married, engaged, long-distance, or simply planning a
            future together. TaleTwo is designed to work in any country, in your own time zone and in your own currency.
          </p>
          <p className="text-pretty text-lg leading-relaxed text-muted-foreground">
            Privacy is the foundation. Your photographs, notes and letters are never public, and every feature is designed
            so that only the two partners in a space can see what is shared there.
          </p>
        </Reveal>
      </section>

      <Purpose />
      <StatementBand />

      <section id="founder-note" aria-labelledby="founder-title" className="py-28 sm:py-36">
        <Reveal className="mx-auto max-w-4xl px-4 sm:px-6">
          <p className={EYEBROW}>A note from the founder</p>
          <h2 id="founder-title" className="mt-6 text-balance font-display text-4xl font-light leading-tight tracking-[-0.01em] text-foreground sm:text-5xl">
            Hi, I&apos;m Rahul Raj, from Muzaffarpur, Bihar, India.
          </h2>
          <div className="mt-10 h-px w-16 bg-brand" aria-hidden="true" />
          <div className="mt-8 space-y-6 text-pretty text-lg leading-relaxed text-muted-foreground">
            <p>
              If you have any doubts or ideas on how TaleTwo could get better, please reach out to me at{" "}
              <a href={`mailto:${SITE.supportEmail}`} className={linkClass}>{SITE.supportEmail}</a> or call{" "}
              <a href={`tel:${SITE.supportPhone}`} className={linkClass}>{SITE.supportPhone}</a>. I read every message myself.
            </p>
            <p>
              I built TaleTwo because I know how much small things matter in a relationship: a message that arrives at the
              right moment, a photo from a trip we almost forgot, a plan we both promised to keep. I wanted one calm place
              where those things could live, safe and just for two.
            </p>
            <p>
              I am in love, and I feel that love closely every day. It is the reason this exists. Every feature here is
              meant to help two people hold on to what they feel for each other, so that love never gets lost in the noise
              of ordinary life.
            </p>
            <p>If TaleTwo helps you remember one more good day together, it has done its job. Thank you for being here.</p>
          </div>
        </Reveal>
      </section>

      <section aria-labelledby="company-details" className="pb-28 sm:pb-36">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <h2 id="company-details" className="text-xl font-semibold text-foreground">Company details</h2>
          <dl className="mt-6 grid gap-6 rounded-2xl border border-border bg-card p-7 text-sm sm:grid-cols-3">
            <div>
              <dt className="text-muted-foreground">Parent company</dt>
              <dd className="mt-1">
                <a href="https://www.rasimlabs.store" target="_blank" rel="noopener noreferrer" className={linkClass}>
                  Rasim Labs<span className="sr-only"> (opens in a new tab)</span>
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Country</dt>
              <dd className="mt-1 font-medium text-foreground">India</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Email</dt>
              <dd className="mt-1">
                <a href={`mailto:${SITE.supportEmail}`} className={linkClass}>{SITE.supportEmail}</a>
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <CtaBanner title={SITE.brandMessage} />
    </>
  );
}
