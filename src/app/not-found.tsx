import Link from "next/link";
import { Wordmark } from "@/components/brand/logo";
import { EYEBROW, pill } from "@/components/site/styles";

export default function NotFound() {
  return (
    <div className="site relative isolate flex min-h-dvh flex-col items-center justify-center gap-8 overflow-hidden bg-background px-4 text-center text-foreground">
      <div aria-hidden="true" className="hero-aurora pointer-events-none absolute inset-0 -z-10" />
      <div aria-hidden="true" className="bg-grid pointer-events-none absolute inset-0 -z-10 opacity-60" />
      <Wordmark />
      <div className="space-y-5">
        <p className={EYEBROW}>Page not found</p>
        <h1 className="font-display text-5xl font-light leading-[1.05] tracking-[-0.02em] sm:text-7xl">This moment isn&apos;t here.</h1>
        <p className="text-lg text-muted-foreground">The page you are looking for may have moved.</p>
      </div>
      <Link href="/" className={pill()}>Back to home</Link>
    </div>
  );
}
