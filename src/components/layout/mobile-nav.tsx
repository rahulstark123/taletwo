"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { EllipsisIcon, Images, Mail, CalendarDays, Home, X } from "lucide-react";
import { Wordmark } from "@/components/brand/logo";
import { isActivePath } from "@/components/layout/app-nav";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { APP_NAV_ACCOUNT, APP_NAV_SPACE, APP_NAV_TOP_LINKS } from "@/config/navigation";
import { cn } from "@/lib/utils";

const PRIMARY = [
  { label: "Home", href: "/app", icon: Home },
  { label: "Memories", href: "/app/memories", icon: Images },
  { label: "Letters", href: "/app/letters", icon: Mail },
  { label: "Calendar", href: "/app/calendar", icon: CalendarDays },
];

/** Floating bottom bar for phones, and a full-screen menu with every section. Hidden from 1024px up. */
export function MobileNav() {
  const pathname = usePathname();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const moreActive = !PRIMARY.some((item) => isActivePath(pathname, item.href));

  return (
    <>
      <nav
        aria-label="Quick navigation"
        className="fixed inset-x-3 bottom-[calc(0.75rem+env(safe-area-inset-bottom))] z-40 mx-auto max-w-md rounded-full border border-border bg-background/90 px-2 shadow-xl shadow-tale-950/15 backdrop-blur-lg lg:hidden"
      >
        <ul className="grid grid-cols-5">
          {PRIMARY.map((item) => {
            const active = isActivePath(pathname, item.href);
            const Icon = item.icon;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "flex min-h-16 flex-col items-center justify-center gap-1 text-[11px] font-medium text-muted-foreground",
                    active && "text-foreground"
                  )}
                >
                  <Icon className={cn("size-5", active && "text-brand")} aria-hidden="true" />
                  {item.label}
                </Link>
              </li>
            );
          })}
          <li>
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-haspopup="dialog"
              aria-expanded={drawerOpen}
              className={cn(
                "flex h-full min-h-16 w-full flex-col items-center justify-center gap-1 text-[11px] font-medium text-muted-foreground",
                moreActive && "text-foreground"
              )}
            >
              <EllipsisIcon className={cn("size-5", moreActive && "text-brand")} aria-hidden="true" />
              More
            </button>
          </li>
        </ul>
      </nav>

      <Sheet open={drawerOpen} onOpenChange={setDrawerOpen}>
        <SheetContent
          side="left"
          className="gap-0 border-0 bg-tale-900 p-0 text-white data-[side=left]:w-full data-[side=left]:sm:max-w-none"
          showCloseButton={false}
        >
          <SheetHeader className="flex-row items-center justify-between px-5 pb-2 pt-5">
            <SheetTitle className="sr-only">Navigation</SheetTitle>
            <Wordmark className="text-white [&_.text-muted-foreground]:text-white/70" />
            <button
              type="button"
              onClick={() => setDrawerOpen(false)}
              aria-label="Close navigation"
              className="inline-flex size-11 items-center justify-center rounded-full text-white hover:bg-white/10"
            >
              <X className="size-6" aria-hidden="true" />
            </button>
          </SheetHeader>
          <nav aria-label="Private app" className="flex-1 overflow-y-auto px-5 pb-10">
            <ul>
              {APP_NAV_SPACE.map((item) => {
                const active = isActivePath(pathname, item.href);
                return (
                  <li key={item.href} className="border-b border-white/15">
                    <Link
                      href={item.href}
                      onClick={() => setDrawerOpen(false)}
                      aria-current={active ? "page" : undefined}
                      className={cn("flex min-h-14 items-center gap-4 font-display text-[1.75rem] font-light leading-tight tracking-[-0.01em]", active && "text-tale-300")}
                    >
                      <span className="flex-1">{item.label}</span>
                      {item.soon && <span className="rounded-full bg-sage-200 px-2.5 py-1 font-sans text-xs font-medium tracking-normal text-tale-950">Soon</span>}
                      <item.icon className="size-5 shrink-0 text-tale-300" aria-hidden="true" />
                    </Link>
                  </li>
                );
              })}
            </ul>
            <ul className="mt-6 grid grid-cols-2 gap-2">
              {[...APP_NAV_ACCOUNT, ...APP_NAV_TOP_LINKS].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setDrawerOpen(false)}
                    aria-current={isActivePath(pathname, item.href) ? "page" : undefined}
                    className="flex min-h-12 items-center gap-2.5 rounded-full border border-white/25 px-4 text-sm font-medium"
                  >
                    <item.icon className="size-4" aria-hidden="true" />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </SheetContent>
      </Sheet>
    </>
  );
}
