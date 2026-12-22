"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import { Wordmark } from "@/components/brand/logo";
import { PublicThemeToggle } from "@/components/marketing/public-theme";
import { FeaturesMenu } from "@/components/site/features-menu";
import { pill } from "@/components/site/styles";
import { MARKETING_NAV } from "@/config/navigation";
import { ROOMS, TONES } from "@/config/rooms";
import { SITE } from "@/config/site";
import { cn } from "@/lib/utils";

/** Features opens a panel on wide screens, so the bar lists the rest as plain links. */
const BAR_LINKS = MARKETING_NAV.filter((link) => link.href !== "/features");

const barLinkClass =
  "relative flex min-h-10 items-center whitespace-nowrap rounded-full px-3 text-[0.9rem] font-medium text-foreground/75 outline-none transition-colors hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50 xl:px-4";

const menuFocus = "outline-none focus-visible:ring-[3px] focus-visible:ring-white/70";

export function MarketingNavbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  /** Position of the soft highlight that slides between links under the pointer. */
  const [highlight, setHighlight] = useState<{ left: number; width: number } | null>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    const frame = requestAnimationFrame(onScroll);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // While the full-screen menu is open: no page scroll, no focus behind it, Escape closes it.
  useEffect(() => {
    if (!menuOpen) return;
    const behind = [document.getElementById("main-content"), document.querySelector("footer")];
    const wide = window.matchMedia("(min-width: 64rem)");
    const close = () => setMenuOpen(false);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      close();
      menuButtonRef.current?.focus();
    };
    document.body.style.overflow = "hidden";
    behind.forEach((node) => node?.setAttribute("inert", ""));
    document.addEventListener("keydown", onKeyDown);
    wide.addEventListener("change", close);
    return () => {
      document.body.style.overflow = "";
      behind.forEach((node) => node?.removeAttribute("inert"));
      document.removeEventListener("keydown", onKeyDown);
      wide.removeEventListener("change", close);
    };
  }, [menuOpen]);

  /** Measured against the bar, which is the highlight's positioned parent. */
  function moveHighlight(event: PointerEvent<HTMLLIElement>) {
    const bar = event.currentTarget.closest("nav");
    if (!bar) return;
    const item = event.currentTarget.getBoundingClientRect();
    setHighlight({ left: item.left - bar.getBoundingClientRect().left - bar.clientLeft, width: item.width });
  }

  const closeMenu = () => setMenuOpen(false);

  return (
    // The negative margin lets each page's first section run underneath, so its colour reaches the top edge.
    // The open mobile menu is always dark, so the header takes the dark theme with it.
    <header className={cn("sticky top-0 z-50 -mb-20 h-20 px-3 sm:px-4", menuOpen && "dark")}>
      <nav
        aria-label="Main"
        className={cn(
          "relative z-10 mx-auto flex h-16 translate-y-2 items-center justify-between gap-4 rounded-full border pl-4 pr-2.5 transition-[max-width,background-color,border-color,box-shadow] duration-500 ease-out motion-reduce:transition-none",
          scrolled && !menuOpen
            ? "max-w-5xl border-border bg-background/85 shadow-lg shadow-tale-950/10 backdrop-blur-xl"
            : "max-w-7xl border-transparent",
        )}
      >
        <span className="shrink-0" onClick={closeMenu}>
          <Wordmark />
        </span>

        {/* Mounted only while a link is hovered, so it appears in place and then slides from link to link. */}
        {highlight && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-0 top-1/2 -z-10 h-10 rounded-full bg-foreground/[0.07] transition-[translate,width] duration-300 ease-out motion-reduce:transition-none"
            style={{ width: highlight.width, translate: `${highlight.left}px -50%` }}
          />
        )}

        <ul className="hidden items-center lg:flex" onPointerLeave={() => setHighlight(null)}>
          <li onPointerEnter={moveHighlight}>
            <FeaturesMenu className={barLinkClass} current={pathname === "/features"} />
          </li>
          {BAR_LINKS.map((link) => {
            const current = pathname === link.href;
            return (
              <li key={link.href} onPointerEnter={moveHighlight}>
                <Link href={link.href} aria-current={current ? "page" : undefined} className={cn(barLinkClass, current && "text-foreground")}>
                  {link.label}
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute inset-x-3 bottom-1 h-0.5 origin-left rounded-full bg-brand transition-transform duration-500 ease-out motion-reduce:transition-none xl:inset-x-4",
                      current ? "scale-x-100" : "scale-x-0",
                    )}
                  />
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-1.5">
          {!menuOpen && <PublicThemeToggle className="size-11 border-transparent bg-transparent hover:bg-foreground/[0.07]" />}
          <Link href="/login" className={cn(barLinkClass, "hidden lg:flex")}>
            Log in
          </Link>
          <Link href="/signup" onClick={closeMenu} className={pill("primary", "hidden h-11 px-5 text-sm shadow-sm sm:inline-flex")}>
            Get started
          </Link>
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="relative flex size-11 cursor-pointer items-center justify-center rounded-full text-foreground outline-none hover:bg-foreground/[0.07] focus-visible:ring-[3px] focus-visible:ring-ring/50 lg:hidden"
          >
            {/* Two lines that cross into an X. */}
            {[menuOpen ? "rotate-45" : "-translate-y-1", menuOpen ? "-rotate-45" : "translate-y-1"].map((move, index) => (
              <span
                key={index}
                aria-hidden="true"
                className={cn("absolute h-0.5 w-5 rounded-full bg-current transition-transform duration-300 motion-reduce:transition-none", move)}
              />
            ))}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div
          id="mobile-menu"
          className="animate-menu-in fixed inset-0 flex flex-col gap-10 overflow-y-auto bg-tale-900 px-5 pb-8 pt-28 text-white sm:px-8 lg:hidden"
        >
          <ul className="flex flex-col">
            {[...MARKETING_NAV, { label: "Contact", href: "/contact" }].map((link) => (
              <li key={link.href} className="border-b border-white/15">
                <Link
                  href={link.href}
                  onClick={closeMenu}
                  className={cn("block rounded-md py-3 font-display text-[2.5rem] font-light leading-tight tracking-[-0.02em]", menuFocus)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <div>
            <p className="text-sm text-white/80">Inside TaleTwo</p>
            <ul className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
              {ROOMS.slice(0, 4).map((room, index) => {
                // The third tone matches this menu's own background, so it is swapped for a lighter one.
                const tone = index === 2 ? TONES[5] : TONES[index];
                return (
                  <li key={room.id}>
                    <Link
                      href={`/features#${room.id}`}
                      onClick={closeMenu}
                      className={cn("flex min-h-20 items-end rounded-2xl p-4 font-display text-2xl leading-none", menuFocus, tone.bg, tone.text)}
                    >
                      {room.name}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="mt-auto flex flex-col gap-3">
            <Link
              href="/signup"
              onClick={closeMenu}
              className={cn("flex min-h-13 items-center justify-center rounded-full bg-white font-semibold text-tale-900 sm:hidden", menuFocus)}
            >
              Get started
            </Link>
            <Link
              href="/login"
              onClick={closeMenu}
              className={cn("flex min-h-13 items-center justify-center rounded-full border border-white/40 font-semibold", menuFocus)}
            >
              Log in
            </Link>
            <a href={`tel:${SITE.supportPhone}`} className={cn("flex min-h-11 w-fit items-center rounded-md text-white/85", menuFocus)}>
              {SITE.supportPhone}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
