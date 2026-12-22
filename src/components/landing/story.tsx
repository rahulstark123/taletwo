import Link from "next/link";
import { CreditCard, EyeOff, Feather, Heart, HeartHandshake, KeyRound, Lock, UserPlus, Users, type LucideIcon } from "lucide-react";
import { LogoMark } from "@/components/brand/logo";
import { SpaceStages } from "@/components/landing/space-stages";
import { Reveal } from "@/components/site/reveal";
import { SectionHeading } from "@/components/site/section-heading";
import { EYEBROW } from "@/components/site/styles";
import { SITE } from "@/config/site";

interface Point {
  icon: LucideIcon;
  title: string;
  body: string;
}

/* ---------------- Why TaleTwo exists ---------------- */

const VALUES: Point[] = [
  { icon: Lock, title: "Private", body: "Your space is closed to everyone outside it. Nothing is public or searchable." },
  { icon: EyeOff, title: "Quiet", body: "No followers, no likes, no view counters and no ads reading your letters." },
  { icon: Heart, title: "Made for two", body: "Every room is designed for a couple, not for a crowd." },
  { icon: CreditCard, title: "Fair", body: "Free to start. One payment covers both of you, and it never renews by itself." },
];

export function Purpose() {
  return (
    <section id="purpose" className="bg-muted/60 py-28 sm:py-36">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex items-start justify-between gap-8">
          <Reveal className="max-w-3xl">
            <p className={EYEBROW}>Our purpose</p>
            <h2 className="mt-5 text-balance font-display text-4xl font-light tracking-[-0.02em] text-foreground sm:text-5xl sm:leading-[1.1]">
              Why we exist
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="hidden shrink-0 text-brand md:block">
            <LogoMark className="size-28 lg:size-36" />
          </Reveal>
        </div>

        <div className="mt-14 grid gap-14 md:grid-cols-2 md:gap-20">
          {[
            { label: "Vision", text: "Every couple has one calm place for the moments they never want to lose." },
            { label: "Mission", text: "Gather the photos, plans and words that are scattered today into a space that belongs to two people." },
          ].map((item, index) => (
            <Reveal key={item.label} delay={index * 0.08}>
              <p className="font-mono text-sm uppercase tracking-widest text-muted-foreground">{item.label}</p>
              <p className="mt-5 text-2xl leading-snug text-foreground sm:text-4xl sm:leading-tight">{item.text}</p>
            </Reveal>
          ))}
        </div>

        <ul className="mt-24 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {VALUES.map((value) => (
            <li key={value.title} className="rounded-2xl border border-border bg-card p-7 shadow-sm">
              <span className="flex size-11 items-center justify-center rounded-xl bg-brand/10 text-brand">
                <value.icon className="size-5" aria-hidden="true" />
              </span>
              <h3 className="mt-6 font-semibold text-foreground">{value.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{value.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------------- Full-colour promise ---------------- */

export function StatementBand() {
  return (
    <section className="bg-tale-300 text-tale-950">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-24 sm:px-6 sm:py-32 lg:grid-cols-5 lg:gap-16">
        <Reveal className="lg:col-span-3">
          <p className="font-mono text-sm uppercase tracking-widest">Our promise</p>
          <h2 className="mt-5 text-balance font-display text-5xl font-light leading-[1.05] tracking-[-0.01em] sm:text-7xl">
            Less scrolling. More of each other.
          </h2>
        </Reveal>
        <Reveal delay={0.1} className="flex items-end lg:col-span-2 lg:border-l lg:border-tale-950/20 lg:pl-12">
          <p className="text-pretty text-lg leading-relaxed sm:text-xl">
            Some moments are too special to get lost between a camera roll and a chat. Give them a home you both can open.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- Three steps ---------------- */

const STEPS: Point[] = [
  { icon: Feather, title: "Create your space", body: "Sign up, verify your email and set up your profile. It takes a few minutes." },
  { icon: UserPlus, title: "Share your code", body: "Your space has a six-character code. Your partner enters it and you are both in." },
  { icon: HeartHandshake, title: "Start your story", body: "Add a first memory, write a letter or answer today's question. Go at your own pace." },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-28 sm:py-36">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading eyebrow="How it works" title="Your story starts with two." description="Three steps, and the rest is yours to fill in." />
        <div className="relative mt-16">
          {/* Timeline line: vertical on mobile, horizontal on desktop */}
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-6 top-0 w-px bg-border md:bottom-auto md:left-[16.67%] md:top-6 md:h-px md:w-[66.67%]"
          />
          <ol className="relative grid gap-10 md:grid-cols-3 md:gap-6">
            {STEPS.map((step, index) => (
              <li key={step.title}>
                <Reveal delay={index * 0.08} className="relative flex gap-5 md:flex-col md:items-center md:text-center">
                  <span className="relative z-10 flex size-12 shrink-0 items-center justify-center rounded-full border-4 border-background bg-brand text-sm font-semibold text-brand-foreground shadow-md">
                    0{index + 1}
                  </span>
                  <div className="space-y-2 md:mt-6">
                    <div className="flex items-center gap-2 md:justify-center">
                      <step.icon className="size-4 text-brand" aria-hidden="true" />
                      <h3 className="text-lg font-semibold text-foreground">{step.title}</h3>
                    </div>
                    <p className="mx-auto max-w-xs text-sm leading-relaxed text-muted-foreground">{step.body}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
        <p className="mt-14 text-center">
          <Link href="/how-it-works" className="font-medium text-foreground underline decoration-brand decoration-2 underline-offset-8">
            See each step in detail
          </Link>
        </p>
      </div>
    </section>
  );
}

/* ---------------- A note from the founder ---------------- */

export function FounderNote() {
  return (
    <section id="note" className="py-28 sm:py-36">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <Reveal>
          <p className={EYEBROW}>A note from the founder</p>
          <p className="mt-8 text-balance font-display text-3xl font-light leading-tight tracking-[-0.01em] text-foreground sm:text-5xl">
            &ldquo;I built TaleTwo because I know how much small things matter in a relationship.&rdquo;
          </p>
          <div className="mt-10 h-px w-16 bg-brand" aria-hidden="true" />
          <p className="mt-8 text-pretty text-lg leading-relaxed text-muted-foreground">
            A message that arrives at the right moment, a photo from a trip we almost forgot, a plan we both promised to
            keep. I wanted one calm place where those things could live, safe and just for two. If you have an idea that
            would make it better, write to me at{" "}
            <a href={`mailto:${SITE.supportEmail}`} className="font-medium text-foreground underline decoration-brand decoration-2 underline-offset-4">
              {SITE.supportEmail}
            </a>
            .
          </p>
          <p className="mt-6 font-medium text-foreground">&mdash; Rahul Raj, Muzaffarpur, Bihar, India</p>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- The name ---------------- */

export function NameBand() {
  return (
    <section id="name" className="relative overflow-hidden border-y border-white/10 bg-[#2a1017] py-24 text-white sm:py-32">
      <div aria-hidden="true" className="name-blueprint pointer-events-none absolute inset-0" />
      <div className="relative mx-auto grid max-w-6xl gap-14 px-4 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-16">
        <Reveal>
          <p className="font-mono text-sm uppercase tracking-widest text-tale-300">The name</p>
          {/* A dictionary entry, because the name is the idea. */}
          <p className="mt-6">
            <span className="font-display text-5xl sm:text-6xl">TaleTwo</span>
            <span className="ml-3 font-mono text-sm text-white/65">/tale·two/</span>
            <span className="mt-2 block text-lg text-white/85">
              <span className="font-mono text-xs uppercase tracking-widest text-sage-300">noun</span> &middot; one story, written by two people
            </span>
          </p>
          <h2 className="mt-10 text-balance font-display text-3xl font-light leading-[1.15] tracking-[-0.01em] text-tale-200 sm:text-4xl">
            A tale needs a place. Yours needs two keys.
          </h2>
          <p className="mt-5 text-pretty text-base leading-[1.75] text-white/75 sm:text-lg">
            Your space opens with a short code. You share it, your partner enters it, and from then on you both write in
            the same book. The space holds two people, so there is no third chair.
          </p>
          <p className="mt-5 text-pretty text-lg font-medium">Write it slowly. Keep it private. Keep it yours.</p>
        </Reveal>
        <Reveal delay={0.1}>
          <SpaceStages />
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- What we believe ---------------- */

const BELIEFS: Point[] = [
  { icon: Heart, title: "Two people come first", body: "A couple space holds exactly two partners. Everything else we build starts from there." },
  { icon: KeyRound, title: "You decide what is shared", body: "Draft letters and private confessions stay with you until you choose to share them." },
  { icon: Feather, title: "Small things count", body: "A one-line note matters as much as a holiday album, so both are easy to keep and easy to find." },
  { icon: Users, title: "Family can come later", body: "We are working on a family circle for the people you trust. It is coming soon, and your couple space will stay separate." },
];

export function Beliefs() {
  return (
    <section id="beliefs" className="bg-muted/60 py-28 sm:py-36">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading eyebrow="How we think" title="Gentle by design." description="A few beliefs that guide everything we add, and everything we leave out." />
        <ol className="mt-16 divide-y divide-border border-y border-border">
          {BELIEFS.map((point, index) => (
            <li key={point.title}>
              <Reveal delay={index * 0.05} className="grid gap-4 py-8 sm:py-10 md:grid-cols-[1fr_1.4fr] md:gap-16">
                <div className="flex items-start gap-4">
                  <span className="pt-1 font-mono text-sm tabular-nums text-muted-foreground">0{index + 1}</span>
                  <h3 className="text-xl font-semibold tracking-[-0.01em] text-foreground sm:text-2xl">{point.title}</h3>
                </div>
                <div className="flex items-start gap-4 md:pt-1">
                  <point.icon className="mt-1 size-5 shrink-0 text-brand" aria-hidden="true" />
                  <p className="text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">{point.body}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
