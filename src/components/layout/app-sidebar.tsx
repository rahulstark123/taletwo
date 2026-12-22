import RasimLabsCredit from "@/components/brand/rasim-labs-credit";
import { Wordmark } from "@/components/brand/logo";
import { AppNavList } from "@/components/layout/app-nav";

const LINES = [
  "Love is the best feeling in the world.",
  "Beauty lies inside you, and it shows.",
  "Two hearts, one little world.",
  "Small moments make the biggest stories.",
  "Home is wherever you are together.",
  "Be kind to each other, every day.",
  "Your favourite person is right here.",
];

/** One line per day, the same for everyone that day. Picked from the UTC date, so server and browser agree. */
function dailyLine() {
  const day = Math.floor(Date.now() / 86_400_000);
  return LINES[day % LINES.length];
}

/** Floating desktop sidebar (1024px and up). */
export function AppSidebar() {
  return (
    <aside className="fixed inset-y-3 left-3 z-30 hidden w-64 flex-col overflow-hidden rounded-3xl border border-border bg-card lg:flex">
      <div className="flex h-[4.5rem] shrink-0 items-center px-5">
        <Wordmark />
      </div>
      <div className="flex-1 overflow-y-auto px-3 pb-6 pt-1">
        <AppNavList />
      </div>
      <div className="shrink-0 border-t border-border px-5 py-4">
        <p className="mb-3 font-display text-[1.0625rem] font-light leading-snug text-foreground">&ldquo;{dailyLine()}&rdquo;</p>
        <RasimLabsCredit />
      </div>
    </aside>
  );
}
