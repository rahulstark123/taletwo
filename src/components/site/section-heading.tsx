import { Reveal } from "@/components/site/reveal";
import { H2 } from "@/components/site/styles";

/** Centred section heading: small mono badge, light serif title, one line of text. */
export function SectionHeading({ eyebrow, title, description }: { eyebrow: string; title: string; description?: string }) {
  return (
    <Reveal className="mx-auto flex max-w-3xl flex-col items-center gap-5 text-center">
      <span className="rounded-full bg-accent px-3 py-1 font-mono text-[0.75rem] font-medium uppercase tracking-[0.14em] text-accent-foreground">
        {eyebrow}
      </span>
      <h2 className={H2}>{title}</h2>
      {description && <p className="text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">{description}</p>}
    </Reveal>
  );
}
