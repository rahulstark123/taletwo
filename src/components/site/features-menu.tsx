"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from "react";
import Link from "next/link";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { ROOMS, TONES } from "@/config/rooms";
import { cn } from "@/lib/utils";

const FEATURED = ROOMS.slice(0, 4);
const OTHERS = ROOMS.slice(4);

/** Every link inside the open menu, in reading order. */
function menuLinks(container: HTMLElement | null): HTMLAnchorElement[] {
  return Array.from(container?.querySelectorAll<HTMLAnchorElement>("a[href]") ?? []);
}

/** The Features menu in the header: four large coloured tiles and a row of the other rooms. */
export function FeaturesMenu({ className, current }: { className?: string; current?: boolean }) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const focusFirstOnOpen = useRef(false);
  const closeTimer = useRef<number | undefined>(undefined);
  const menuId = useId();

  useEffect(() => () => window.clearTimeout(closeTimer.current), []);

  useEffect(() => {
    if (open && focusFirstOnOpen.current) {
      focusFirstOnOpen.current = false;
      menuLinks(menuRef.current)[0]?.focus();
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: MouseEvent) => {
      if (!wrapRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  function handleKeyDown(event: ReactKeyboardEvent<HTMLDivElement>) {
    if (event.key === "Escape" && open) {
      event.preventDefault();
      setOpen(false);
      buttonRef.current?.focus();
      return;
    }
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
    event.preventDefault();
    if (!open) {
      focusFirstOnOpen.current = true;
      setOpen(true);
      return;
    }
    const items = menuLinks(menuRef.current);
    if (items.length === 0) return;
    const index = items.indexOf(document.activeElement as HTMLAnchorElement);
    const step = event.key === "ArrowDown" ? 1 : -1;
    items[(index + step + items.length) % items.length]?.focus();
  }

  const close = () => setOpen(false);

  return (
    <div
      ref={wrapRef}
      onMouseEnter={() => {
        window.clearTimeout(closeTimer.current);
        setOpen(true);
      }}
      // A short delay, so the pointer can cross the gap between the button and the panel.
      onMouseLeave={() => {
        closeTimer.current = window.setTimeout(close, 160);
      }}
      onKeyDown={handleKeyDown}
      onBlur={(event) => {
        if (!wrapRef.current?.contains(event.relatedTarget as Node | null)) close();
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen(true)}
        className={cn("inline-flex cursor-pointer items-center gap-1", className, current && "text-foreground")}
      >
        Features
        <ChevronDown aria-hidden="true" className={cn("size-4 transition-transform duration-300 motion-reduce:transition-none", open && "rotate-180")} />
      </button>

      {/* The panel is as wide as the header bar, which is its nearest positioned parent. */}
      {open && (
        <div id={menuId} ref={menuRef} className="animate-menu-in absolute inset-x-0 top-full z-50 pt-2">
          <div className="rounded-3xl border border-border bg-background p-3 shadow-2xl shadow-tale-950/15">
            <ul className="grid grid-cols-4 gap-2">
              {FEATURED.map((room, index) => (
                <li key={room.id}>
                  <Link
                    href={`/features#${room.id}`}
                    onClick={close}
                    className={cn(
                      "group flex h-full min-h-48 flex-col rounded-2xl p-5 outline-none focus-visible:ring-[3px] focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                      TONES[index].bg,
                      TONES[index].text,
                    )}
                  >
                    <span className="flex items-start justify-between gap-2">
                      <span className="text-xs font-medium text-current/85">{room.kind}</span>
                      <ArrowUpRight
                        aria-hidden="true"
                        className="size-5 shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none"
                      />
                    </span>
                    <span className="mt-auto font-display text-3xl font-light leading-none tracking-[-0.02em] xl:text-4xl">{room.name}</span>
                    <span className="mt-2 text-sm leading-snug text-current/85">{room.outcome}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <ul aria-label="More features" className="mt-2 flex flex-wrap justify-between gap-x-1">
              {OTHERS.map((room) => (
                <li key={room.id}>
                  <Link
                    href={`/features#${room.id}`}
                    onClick={close}
                    className="flex min-h-11 items-center gap-2 rounded-full px-3 text-sm font-medium text-muted-foreground outline-none transition-colors hover:bg-accent hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50"
                  >
                    <room.icon className="size-4 text-brand" aria-hidden="true" />
                    {room.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/features"
                  onClick={close}
                  className="flex min-h-11 items-center rounded-full px-3 text-sm font-semibold text-brand outline-none transition-colors hover:bg-accent focus-visible:ring-[3px] focus-visible:ring-ring/50"
                >
                  See everything
                </Link>
              </li>
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}
