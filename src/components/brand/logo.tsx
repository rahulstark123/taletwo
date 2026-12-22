import Link from "next/link";
import { MARK_RECTS } from "@/lib/brand-mark";
import { cn } from "@/lib/utils";

/** The Rasim Labs blueprint mark. Uses currentColor, so it follows the theme. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" focusable="false" className={cn("size-7 shrink-0", className)} fill="currentColor">
      {MARK_RECTS.map(([x, y, width, height], index) => (
        <rect key={index} x={x} y={y} width={width} height={height} />
      ))}
    </svg>
  );
}

interface WordmarkProps {
  href?: string;
  className?: string;
  /** Hides the mark on very small headers. */
  compact?: boolean;
}

/** TaleTwo wordmark with the Rasim Labs mark, optionally linked. */
export function Wordmark({ href = "/", className, compact = false }: WordmarkProps) {
  const content = (
    <span className={cn("inline-flex items-center gap-2.5 text-foreground", className)}>
      {!compact && <LogoMark />}
      <span className="flex flex-col leading-none">
        <span className="font-sans text-[1.125rem] font-semibold tracking-[-0.01em]">TaleTwo</span>
        <span className="mt-1 whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">by Rasim Labs</span>
      </span>
    </span>
  );

  if (!href) return content;

  return (
    <Link href={href} aria-label="TaleTwo home, by Rasim Labs" className="rounded-md outline-none">
      {content}
    </Link>
  );
}
