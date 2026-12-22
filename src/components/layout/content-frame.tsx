"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { getPageTitle } from "@/components/layout/app-routes";

/** Pages that need the whole width of the screen. Every other page stays in the centred column. */
const FULL_WIDTH_PATHS = ["/app/party-room"];

/** Wraps a page's content, with the page title on top. Pages that write their own heading get no title here. */
export function ContentFrame({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const fullWidth = FULL_WIDTH_PATHS.some((path) => pathname === path || pathname.startsWith(`${path}/`));
  const title = getPageTitle(pathname);
  return (
    <div className={fullWidth ? "w-full" : "mx-auto w-full max-w-6xl"}>
      {title && (
        <h1 className="mb-5 font-display text-[2.75rem] font-light leading-[1.05] tracking-[-0.02em] text-foreground sm:text-6xl">{title}</h1>
      )}
      {children}
    </div>
  );
}
