/** Top banner for the inner public pages. */
export function PageHero({ eyebrow, title, description }: { eyebrow: string; title: string; description?: string }) {
  return (
    <section className="relative isolate overflow-hidden border-b border-border">
      <div aria-hidden="true" className="hero-aurora pointer-events-none absolute inset-0 -z-10" />
      <div aria-hidden="true" className="bg-grid pointer-events-none absolute inset-0 -z-10 opacity-60" />
      <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-4 pb-16 pt-36 sm:px-6 md:pb-24 md:pt-44">
        <span className="rounded-full border border-border bg-background/60 px-3 py-1 text-[0.8125rem] font-medium text-muted-foreground backdrop-blur">
          {eyebrow}
        </span>
        <h1 className="max-w-4xl text-balance font-display text-[2.75rem] font-light leading-[1.05] tracking-[-0.02em] text-foreground sm:text-6xl lg:text-7xl">
          {title}
        </h1>
        {description && <p className="max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground sm:text-xl">{description}</p>}
      </div>
    </section>
  );
}
