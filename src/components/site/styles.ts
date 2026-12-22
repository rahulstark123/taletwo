import { cn } from "@/lib/utils";

const FOCUS = "outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50";

/** Pill links used as buttons across the public site. */
export function pill(variant: "primary" | "outline" = "primary", className?: string) {
  return cn(
    "group inline-flex h-14 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full px-8 text-base font-medium transition-colors duration-200",
    FOCUS,
    variant === "primary"
      ? "bg-brand text-brand-foreground shadow-xl shadow-tale-950/20 hover:bg-brand/90"
      : "border border-border bg-background/70 text-foreground backdrop-blur hover:bg-accent",
    className,
  );
}

export const EYEBROW = "font-mono text-sm uppercase tracking-widest text-brand";
export const H2 = "text-balance font-display text-4xl font-light leading-[1.1] tracking-[-0.01em] text-foreground sm:text-5xl";
