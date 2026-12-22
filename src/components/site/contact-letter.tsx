"use client";

import { useState, type FormEvent } from "react";
import { AlertCircle, ArrowRight } from "lucide-react";
import { Reveal } from "@/components/site/reveal";
import { SITE } from "@/config/site";
import { cn } from "@/lib/utils";

const TOPICS = ["an idea", "a question", "a problem", "a payment query"];

const focusRing = "outline-none focus-visible:ring-[3px] focus-visible:ring-tale-700/60";
/** One line of the letter: the words are the field's label, and the blank is the field. */
const lineClass = "flex flex-col gap-x-4 gap-y-1 sm:flex-row sm:items-baseline";
const wordsClass = "shrink-0 font-display text-2xl font-light leading-snug sm:text-[2rem]";
const blankClass =
  "w-full min-w-0 flex-1 rounded-none border-0 border-b-2 border-tale-950/35 bg-transparent px-0 py-2 font-display text-2xl leading-snug text-tale-700 outline-none transition-colors placeholder:font-light placeholder:text-tale-950/60 hover:border-tale-950/60 focus:border-tale-700 focus:shadow-[0_2px_0_0_var(--color-tale-700)] aria-invalid:border-red-800 sm:text-[2rem]";

/**
 * The contact form, written as a short letter with blanks to fill in. It opens the visitor's own email app
 * with the letter ready to send, so nothing is stored or sent by this page.
 */
export function ContactLetter({ heading = "Write to us." }: { heading?: string }) {
  const [topic, setTopic] = useState(TOPICS[0]);
  const [missing, setMissing] = useState(false);
  const [opened, setOpened] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    if (!message) {
      setMissing(true);
      event.currentTarget.querySelector("textarea")?.focus();
      return;
    }
    setMissing(false);
    setOpened(true);
    const subject = encodeURIComponent(`TaleTwo: ${topic}`);
    const body = encodeURIComponent(name ? `${message}\n\n${name}` : message);
    window.location.href = `mailto:${SITE.supportEmail}?subject=${subject}&body=${body}`;
  }

  return (
    <section id="write" className="bg-sage-200 py-24 text-tale-950 sm:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16">
        <Reveal className="flex flex-col lg:col-span-4">
          <h2 className="text-balance font-display text-5xl font-light leading-[1.05] tracking-[-0.02em] sm:text-6xl">{heading}</h2>
          <p className="mt-6 max-w-sm text-pretty text-lg leading-relaxed text-tale-950/80">
            Tell us what you love, what feels missing, or what went wrong. Every message is read by the team.
          </p>
          <div className="mt-8 flex flex-col items-start lg:mt-auto lg:pt-12">
            <p className="text-sm text-tale-950/80">Prefer to reach us directly?</p>
            {[
              { href: `tel:${SITE.supportPhone}`, label: SITE.supportPhone },
              { href: `mailto:${SITE.supportEmail}`, label: SITE.supportEmail },
            ].map((item) => (
              <a key={item.href} href={item.href} className={cn("flex min-h-11 items-center rounded-md text-lg font-medium underline-offset-4 hover:underline", focusRing)}>
                {item.label}
              </a>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-8">
          <form noValidate onSubmit={onSubmit} className="flex flex-col gap-8">
            <div className={lineClass}>
              <label htmlFor="letter-name" className={wordsClass}>
                Hi, my name is
              </label>
              <input id="letter-name" name="name" autoComplete="name" placeholder="your name" maxLength={80} className={blankClass} />
            </div>

            <fieldset>
              <legend className={wordsClass}>and I am writing about</legend>
              <div className="mt-4 flex flex-wrap gap-2">
                {TOPICS.map((value) => (
                  <label
                    key={value}
                    className="relative flex min-h-11 cursor-pointer items-center rounded-full border-2 border-tale-950/35 px-5 font-medium transition-colors hover:border-tale-950 has-checked:border-tale-700 has-checked:bg-tale-700 has-checked:text-white has-focus-visible:ring-[3px] has-focus-visible:ring-tale-700/60 has-focus-visible:ring-offset-2 has-focus-visible:ring-offset-sage-200"
                  >
                    <input
                      type="radio"
                      name="topic"
                      value={value}
                      checked={topic === value}
                      onChange={() => setTopic(value)}
                      className="absolute inset-0 cursor-pointer appearance-none rounded-full outline-none"
                    />
                    {value}
                  </label>
                ))}
              </div>
            </fieldset>

            <div>
              <div className={lineClass}>
                <label htmlFor="letter-message" className={wordsClass}>
                  I wanted to say
                </label>
                {/* Grows with the text where the browser supports it. */}
                <textarea
                  id="letter-message"
                  name="message"
                  rows={1}
                  maxLength={1500}
                  placeholder="your message…"
                  aria-required="true"
                  aria-invalid={missing}
                  aria-describedby={missing ? "letter-message-error" : undefined}
                  onChange={() => missing && setMissing(false)}
                  className={cn(blankClass, "field-sizing-content max-h-72 min-h-14 resize-none")}
                />
              </div>
              {missing && (
                <p id="letter-message-error" role="alert" className="mt-2 flex items-center gap-2 text-sm font-medium text-red-800">
                  <AlertCircle className="size-4 shrink-0" aria-hidden="true" />
                  Please write a few words first.
                </p>
              )}
            </div>

            <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center">
              <button
                type="submit"
                className={cn(
                  "group flex min-h-14 cursor-pointer items-center justify-center gap-3 rounded-full bg-tale-700 px-8 text-lg font-medium text-white transition-colors hover:bg-tale-900 focus-visible:ring-offset-2 focus-visible:ring-offset-sage-200",
                  focusRing,
                )}
              >
                Open in my email app
                <ArrowRight className="size-5 transition-transform group-hover:translate-x-1 motion-reduce:transition-none" aria-hidden="true" />
              </button>
              <p role="status" className="max-w-xs text-sm leading-relaxed text-tale-950/80">
                {opened
                  ? `Your email app should be open. If it is not, write to ${SITE.supportEmail}.`
                  : "Your letter opens there, ready for you to send."}
              </p>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
