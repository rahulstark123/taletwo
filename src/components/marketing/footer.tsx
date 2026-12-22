import { cacheLife } from "next/cache";
import Link from "next/link";
import { Wordmark } from "@/components/brand/logo";
import RasimLabsCredit from "@/components/brand/rasim-labs-credit";
import { ROOMS } from "@/config/rooms";
import { SITE } from "@/config/site";
import { cn } from "@/lib/utils";

const linkClass =
  "relative inline-block rounded-sm py-1.5 text-white/80 decoration-tale-300 decoration-2 underline-offset-4 outline-none transition-colors hover:text-white hover:underline focus-visible:ring-[3px] focus-visible:ring-white/70";

const COLUMNS = [
  { title: "Inside TaleTwo", links: ROOMS.slice(0, 6).map((room) => ({ label: room.name, href: `/features#${room.id}` })) },
  {
    title: "Explore",
    links: [
      { label: "All features", href: "/features" },
      { label: "How it works", href: "/how-it-works" },
      { label: "Pricing", href: "/pricing" },
      { label: "Questions", href: "/#faq" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Contact", href: "/contact" },
      { label: "Log in", href: "/login" },
      { label: "Create your space", href: "/signup" },
    ],
  },
];

/** Deep rose in both light and dark mode, ending in the product name at full width. */
export async function MarketingFooter() {
  const year = await currentYear();

  return (
    <footer className="dark overflow-hidden bg-tale-950 text-white">
      <div className="mx-auto max-w-7xl px-4 pt-20 sm:px-6 sm:pt-24">
        <div className="grid gap-16 lg:grid-cols-[1fr_1.25fr] lg:gap-20">
          <div>
            <Wordmark />
            <p className="mt-8 max-w-md text-pretty font-display text-2xl font-light leading-snug sm:text-[1.75rem]">
              {SITE.tagline} A private place for shared memories, love letters, plans and play.
            </p>
            <div className="mt-8 flex flex-col items-start text-lg">
              <a href={`mailto:${SITE.supportEmail}`} className={cn(linkClass, "text-tale-200")}>
                {SITE.supportEmail}
              </a>
              <a href={`tel:${SITE.supportPhone}`} className={cn(linkClass, "text-tale-200")}>
                {SITE.supportPhone}
              </a>
            </div>
            <RasimLabsCredit className="-ml-2 mt-6 hover:bg-white/10" />
          </div>

          <div className="grid grid-cols-2 gap-x-6 gap-y-12 sm:grid-cols-3">
            {COLUMNS.map((column) => (
              <nav key={column.title} aria-label={column.title}>
                <h2 className="text-sm text-white/70">{column.title}</h2>
                <ul className="mt-3">
                  {column.links.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className={linkClass}>
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <div className="mt-20 flex flex-col gap-x-8 gap-y-2 border-t border-white/15 pt-6 text-sm text-white/75 md:flex-row md:items-center md:justify-between">
          <p>© {year} TaleTwo. All rights reserved.</p>
          <p>Gratitude to the universe for all the success and love.</p>
          <nav aria-label="Legal" className="flex gap-x-6">
            <Link href="/privacy" className={linkClass}>
              Privacy Policy
            </Link>
            <Link href="/terms" className={linkClass}>
              Terms of Service
            </Link>
          </nav>
        </div>
      </div>

      {/* The name at full width, its feet just below the page edge. Sized in vw so it always spans the screen. */}
      <p
        aria-hidden="true"
        className="pointer-events-none mt-10 h-[0.68em] select-none whitespace-nowrap text-center font-display text-[26vw] font-light leading-[0.9] tracking-[-0.03em] text-white"
      >
        {SITE.name}
      </p>
    </footer>
  );
}

/** Cached per day so the footer stays static-friendly under Cache Components. */
async function currentYear(): Promise<number> {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}
