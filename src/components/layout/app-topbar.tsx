"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { setThemeOverride } from "@/components/layout/theme-store";
import { useEffect, useState } from "react";
import { Check, ChevronRight, Coins, Copy, Crown, LogOut, Moon, Settings, Sun, UserRound } from "lucide-react";
import { apiCall } from "@/components/onboarding/api-client";
import { useIsDark, type ThemeChoice } from "@/components/layout/theme-root";
import { usePlan } from "@/components/layout/plan-context";
import { Wordmark } from "@/components/brand/logo";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { getTrail } from "@/components/layout/app-routes";
import { logOutAction } from "@/server/actions/auth";
import { LOGOUT_MESSAGES, LoadingModal } from "@/components/shared/loading-modal";

export function AppTopbar({
  userName,
  userEmail,
  userInitial,
  planName,
  creditBalance,
  spaceCode,
  theme,
}: {
  userName: string;
  userEmail: string;
  userInitial: string;
  planName: string;
  creditBalance: number;
  spaceCode: string;
  theme: ThemeChoice;
}) {
  const isDark = useIsDark(theme);

  // Flips between light and dark, saves the choice to the account, and refreshes so every screen follows.
  // The new theme shows immediately; the save runs in the background and is undone if it fails.
  async function toggleTheme() {
    const previous = isDark ? "DARK" : "LIGHT";
    const next: ThemeChoice = isDark ? "LIGHT" : "DARK";
    setThemeOverride(next);
    const res = await apiCall<{ theme: ThemeChoice }>("/api/me/preferences", { method: "PATCH", body: { theme: next } });
    if (!res.ok) setThemeOverride(previous);
  }
  const [codeCopied, setCodeCopied] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  function startLogout() {
    setLoggingOut(true);
    logOutAction();
  }

  async function copySpaceCode() {
    try {
      await navigator.clipboard.writeText(spaceCode);
      setCodeCopied(true);
      setTimeout(() => setCodeCopied(false), 1600);
    } catch {
      // Clipboard can be blocked. The code is also visible in Settings.
    }
  }
  const pathname = usePathname();
  const trail = getTrail(pathname);

  return (
    <>
    <header className="sticky top-0 z-20 px-3 pt-3 sm:px-4 lg:px-6">
      <div className="flex h-16 items-center gap-1.5 rounded-full border border-border bg-background/85 pl-5 pr-2.5 shadow-lg shadow-tale-950/5 backdrop-blur-lg sm:gap-2.5 sm:pl-6">
        <div className="lg:hidden">
          <Wordmark compact />
        </div>

        <div className="min-w-0 flex-1">
          <nav aria-label="Breadcrumb" className="hidden items-center gap-1 font-mono text-xs uppercase tracking-[0.08em] text-muted-foreground lg:flex">
            {trail.map((crumb, i) => (
              <span key={`${crumb.label}-${i}`} className="inline-flex items-center gap-1">
                {i > 0 && <ChevronRight className="size-3" aria-hidden="true" />}
                {crumb.href ? (
                  <Link href={crumb.href} className="hover:text-foreground">
                    {crumb.label}
                  </Link>
                ) : (
                  <span aria-current="page" className="text-foreground">{crumb.label}</span>
                )}
              </span>
            ))}
          </nav>
        </div>

        <Link
          href="/app/astro-ai"
          title="AI credits. Astro AI uses them."
          aria-label={`${creditBalance} AI credits`}
          className="inline-flex h-10 items-center gap-1.5 whitespace-nowrap rounded-full border border-border px-3 text-[0.8125rem] font-medium text-foreground transition-colors hover:bg-accent"
        >
          <Coins className="size-3.5 text-brand" aria-hidden="true" />
          <span>{creditBalance}</span>
          <span className="hidden sm:inline">credits</span>
        </Link>

        <button
          type="button"
          onClick={copySpaceCode}
          title="Your space code. Your partner enters it to join you."
          aria-label={`Your space code ${spaceCode.split("").join(" ")}. Click to copy`}
          className="hidden h-10 items-center gap-1.5 rounded-full border border-border px-3 font-mono text-xs font-medium tracking-[0.12em] text-foreground transition-colors hover:bg-accent md:inline-flex"
        >
          <span>{spaceCode}</span>
          {codeCopied ? (
            <Check className="size-3.5 text-brand" aria-hidden="true" />
          ) : (
            <Copy className="size-3.5 text-muted-foreground" aria-hidden="true" />
          )}
        </button>

        <PlanPill fallbackName={planName} />

        <button
          type="button"
          onClick={toggleTheme}
          aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
          title={isDark ? "Light mode" : "Dark mode"}
          className="hidden size-10 shrink-0 items-center justify-center rounded-full text-foreground transition-colors hover:bg-accent sm:inline-flex disabled:opacity-60"
        >
          {isDark ? <Sun className="size-4" aria-hidden="true" /> : <Moon className="size-4" aria-hidden="true" />}
        </button>

        <Link
          href="/app/settings"
          aria-label="Settings"
          title="Settings"
          className="hidden size-10 shrink-0 items-center justify-center rounded-full text-foreground transition-colors hover:bg-accent sm:inline-flex"
        >
          <Settings className="size-4" aria-hidden="true" />
        </Link>

        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <Button variant="ghost" size="icon" className="shrink-0 rounded-full" aria-label="Account menu" />
            }
          >
            <Avatar className="size-10">
              <AvatarFallback className="bg-brand text-sm font-semibold text-brand-foreground">
                {userInitial}
              </AvatarFallback>
            </Avatar>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuGroup>
              <DropdownMenuLabel className="font-normal">
                <span className="block text-sm font-medium text-foreground">{userName}</span>
                <span className="block truncate text-xs text-muted-foreground">{userEmail}</span>
              </DropdownMenuLabel>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuItem render={<Link href="/app/profile" />}>
              <UserRound className="size-4" aria-hidden="true" />
              Profile
            </DropdownMenuItem>
            <DropdownMenuItem render={<Link href="/app/settings" />}>
              <Settings className="size-4" aria-hidden="true" />
              Settings
            </DropdownMenuItem>
            {/* Phones have no room for the theme button in the bar. */}
            <DropdownMenuItem onClick={toggleTheme} className="sm:hidden">
              {isDark ? <Sun className="size-4" aria-hidden="true" /> : <Moon className="size-4" aria-hidden="true" />}
              {isDark ? "Light mode" : "Dark mode"}
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={startLogout} className="text-ld-error focus:text-ld-error">
              <LogOut className="size-4" aria-hidden="true" />
              Log out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
    <LoadingModal open={loggingOut} label="Logging you out" messages={LOGOUT_MESSAGES} />
    </>
  );
}

/** The plan pill. During a trial it counts the days left. Reads the plan from the page context. */
function PlanPill({ fallbackName }: { fallbackName: string }) {
  const plan = usePlan();
  // The clock is read after mounting, so server and browser render the same text first.
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    const first = setTimeout(() => setNow(Date.now()), 0);
    const timer = setInterval(() => setNow(Date.now()), 60_000);
    return () => {
      clearTimeout(first);
      clearInterval(timer);
    };
  }, []);
  const daysLeft = plan.trial && plan.endsAt && now !== null ? Math.max(0, Math.ceil((Date.parse(plan.endsAt) - now) / 86_400_000)) : null;
  const label = plan.trial && daysLeft === null ? "Pro trial" : daysLeft !== null ? `Pro trial · ${daysLeft} ${daysLeft === 1 ? "day" : "days"} left` : fallbackName;
  const shortLabel = daysLeft !== null ? `Trial · ${daysLeft}d` : plan.trial ? "Trial" : fallbackName;
  return (
    <Link
      href="/app/subscriptions"
      aria-label={`Your plan: ${label}. Manage subscriptions`}
      title="Your plan"
      className="inline-flex h-10 items-center gap-1.5 whitespace-nowrap rounded-full border border-border px-3 text-[0.8125rem] font-medium text-foreground transition-colors hover:bg-accent"
    >
      {fallbackName !== "Free" && <Crown className="size-3.5 text-brand" aria-hidden="true" />}
      <span className="sm:hidden">{shortLabel}</span>
      <span className="hidden sm:inline">{label}</span>
    </Link>
  );
}
