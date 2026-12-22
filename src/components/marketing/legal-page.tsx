import { PageHero } from "@/components/site/page-hero";

export interface LegalSection {
  heading: string;
  body: string[];
}

/** Shared layout for legal pages. Content is passed in so it can be replaced by reviewed copy later. */
export function LegalPage({
  title,
  updated,
  notice,
  sections,
}: {
  title: string;
  updated: string;
  notice?: string;
  sections: LegalSection[];
}) {
  return (
    <>
      <PageHero eyebrow="Legal" title={title} description={updated} />
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-24">
        {notice && (
          <p role="note" className="mb-10 rounded-2xl border border-border bg-accent px-5 py-4 text-sm text-foreground">
            {notice}
          </p>
        )}
        <div className="space-y-12">
          {sections.map((section) => (
            <section key={section.heading} aria-labelledby={`legal-${slug(section.heading)}`}>
              <h2 id={`legal-${slug(section.heading)}`} className="text-xl font-semibold text-foreground">
                {section.heading}
              </h2>
              <div className="mt-3 space-y-3 leading-relaxed text-muted-foreground">
                {section.body.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </>
  );
}

function slug(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}
