import { LogoMark } from "@/components/brand/logo";

/** "An initiative by Rasim Labs". Shown in the app sidebar and the site footer. Links to the parent company. */
export default function RasimLabsCredit({ className = "" }: { className?: string }) {
  return (
    <a
      href="https://www.rasimlabs.store"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="An initiative by Rasim Labs, opens rasimlabs.store in a new tab"
      className={`inline-flex items-center gap-2.5 rounded-md px-2 py-1.5 text-muted-foreground outline-none transition-colors hover:bg-accent hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50 ${className}`}
    >
      <LogoMark className="size-4" />
      <span className="font-sans text-sm">
        An initiative by <span className="font-medium text-foreground">Rasim Labs</span>
      </span>
    </a>
  );
}
