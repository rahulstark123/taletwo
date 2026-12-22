import type { ReactNode } from "react";
import { MarketingFooter } from "@/components/marketing/footer";
import { MarketingNavbar } from "@/components/marketing/navbar";
import { PublicThemeScope } from "@/components/marketing/public-theme";

export default function MarketingLayout({ children }: { children: ReactNode }) {
  return (
    <PublicThemeScope className="site flex min-h-dvh flex-col bg-background text-foreground">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-card focus:px-5 focus:py-3 focus:text-sm focus:shadow-lg"
      >
        Skip to content
      </a>
      <MarketingNavbar />
      {/* The header overlaps the first section, so every page starts with its own top padding. */}
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <MarketingFooter />
    </PublicThemeScope>
  );
}
