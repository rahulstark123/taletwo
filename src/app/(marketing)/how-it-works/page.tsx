import type { Metadata } from "next";
import Link from "next/link";
import { BookHeart, Check, Feather, Lock, UserPlus, type LucideIcon } from "lucide-react";
import { FaqSection } from "@/components/landing/faq";
import { NameBand } from "@/components/landing/story";
import { CtaBanner } from "@/components/site/cta-banner";
import { PageHero } from "@/components/site/page-hero";
import { Reveal } from "@/components/site/reveal";
import { SectionHeading } from "@/components/site/section-heading";

export const metadata: Metadata = {
  title: "How TaleTwo works: a private app for couples in 3 steps",
  description:
    "Create your private space, invite your partner with a six-character code and start your shared story in three simple steps. Free to start.",
  alternates: { canonical: "/how-it-works" },
  openGraph: { title: "How TaleTwo works", url: "/how-it-works" },
};

interface Step {
  icon: LucideIcon;
  title: string;
  summary: string;
  points: string[];
}

const STEPS: Step[] = [
  {
    icon: Feather,
    title: "Create your private space",
    summary: "Sign up, verify your email and set up your profile. It takes a few minutes.",
    points: [
      "Sign up with your email and verify it.",
      "Add your display name, an optional photo, your relationship start date and your preferred theme.",
      "Choose your country. It sets the currency your space uses for money shown in the app.",
      "Your couple space is created for you, with a six-character code ready to share.",
    ],
  },
  {
    icon: UserPlus,
    title: "Invite your partner",
    summary: "Share your space code. When your partner joins, you are both in one private space.",
    points: [
      "Share your six-character space code by message, email or any app you already use.",
      "The code belongs to your couple space. Only someone with the code can join, and a space holds two people.",
      "When your partner joins, you will both see each other's name and photo.",
    ],
  },
  {
    icon: BookHeart,
    title: "Start building your story together",
    summary: "Add a first memory, write a note or plan a date. Your little world grows one moment at a time.",
    points: [
      "Save a memory with photos, a place and a date.",
      "Write a shared note, add a date that matters or start your bucket list.",
      "Answer the daily question whenever you like. Your answers stay hidden until you reveal them together.",
      "Send a love letter now. Scheduling letters for a future day is included in Pro and Max.",
    ],
  },
];

const FIRST_WEEK = [
  { title: "Add a memory", body: "Start with one photo from your favourite day together." },
  { title: "Answer today's question", body: "Answer on your own, then reveal together when you are both ready." },
  { title: "Add the dates that matter", body: "Anniversaries and birthdays appear with a countdown." },
  { title: "Start your bucket list", body: "Write down three trips or dreams you want to share." },
];

const QUESTIONS = [
  {
    q: "Do we both need an account?",
    a: "Yes. Each of you signs up with your own email. Your space is shared once you are both in it.",
  },
  {
    q: "Can we live in different countries?",
    a: "Yes. Each space uses one currency. Indian couples pay in rupees, and everyone else pays in US dollars.",
  },
  {
    q: "Will we be charged automatically?",
    a: "No. Pro and Max are one-time payments for a month or a year. They do not renew automatically.",
  },
];

export default function HowItWorksPage() {
  return (
    <>
      <PageHero
        eyebrow="How it works"
        title="From first sign-up to a shared story."
        description="Three simple steps. The setup takes a few minutes, and everything after that is yours to build at your own pace."
      />

      <section aria-label="Setup steps" className="py-20 sm:py-28">
        <ol className="mx-auto max-w-6xl divide-y divide-border border-y border-border px-4 sm:px-6">
          {STEPS.map((step, index) => (
            <li key={step.title}>
              <Reveal className="grid gap-8 py-14 md:grid-cols-[1fr_1.2fr] md:gap-16 sm:py-20">
                <div>
                  <div className="flex items-center gap-4">
                    <span className="flex size-12 items-center justify-center rounded-full bg-brand text-sm font-semibold text-brand-foreground shadow-md">0{index + 1}</span>
                    <step.icon className="size-6 text-brand" aria-hidden="true" />
                  </div>
                  <h2 className="mt-6 text-balance font-display text-4xl font-light leading-[1.1] tracking-[-0.02em] text-foreground sm:text-5xl">{step.title}</h2>
                </div>
                <div>
                  <p className="text-pretty text-xl leading-relaxed text-foreground">{step.summary}</p>
                  <ul className="mt-6">
                    {step.points.map((point) => (
                      <li key={point} className="flex items-start gap-3 border-t border-border py-3.5 leading-relaxed text-muted-foreground">
                        <Check className="mt-1 size-4 shrink-0 text-brand" aria-hidden="true" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>

      <NameBand />

      <section id="first-week" className="bg-muted/60 py-28 sm:py-36">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeading eyebrow="Getting started" title="Your first week, simply." description="Small steps that make the space feel like yours from day one." />
          <ul className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {FIRST_WEEK.map((item, index) => (
              <li key={item.title} className="rounded-2xl border border-border bg-card p-7 shadow-sm">
                <span className="font-display text-4xl font-light text-brand">{index + 1}</span>
                <h3 className="mt-5 font-semibold text-foreground">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
              </li>
            ))}
          </ul>
          <p className="mx-auto mt-12 flex max-w-2xl items-start gap-3 text-base leading-relaxed text-muted-foreground">
            <Lock className="mt-1 size-5 shrink-0 text-brand" aria-hidden="true" />
            <span>
              Only the two of you can see it. Your photos, notes and letters are shared only inside your couple space. Read
              how we protect them in our{" "}
              <Link href="/privacy" className="font-medium text-foreground underline decoration-brand decoration-2 underline-offset-4">
                Privacy Policy
              </Link>
              .
            </span>
          </p>
        </div>
      </section>

      <FaqSection faqs={QUESTIONS} title="Quick answers." id="questions" />
      <CtaBanner title="Ready when you are." />
    </>
  );
}
