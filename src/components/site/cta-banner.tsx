import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/site/reveal";
import { pill } from "@/components/site/styles";

/** Closing band in deep rose. The same in light and dark mode, so it always reads as the page's last word. */
export function CtaBanner({
  title = "Every love story has little moments worth keeping.",
  description = "Create your private space and start your story together today. It is free to begin.",
}: {
  title?: string;
  description?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-tale-900 text-white">
      <div aria-hidden="true" className="cta-glow pointer-events-none absolute inset-0" />
      <Reveal className="relative mx-auto flex max-w-6xl flex-col items-center gap-7 px-4 py-24 text-center sm:px-6 sm:py-32">
        <h2 className="max-w-4xl text-balance font-display text-4xl font-light tracking-[-0.02em] sm:text-6xl">{title}</h2>
        <p className="max-w-xl text-pretty text-base leading-relaxed text-tale-50/85 sm:text-lg">{description}</p>
        <Link href="/signup" className={pill("primary", "h-12 bg-white px-7 text-tale-900 shadow-black/20 hover:bg-tale-50 focus-visible:ring-white/70")}>
          Create your space
          <ArrowRight aria-hidden="true" className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
        </Link>
      </Reveal>
    </section>
  );
}
