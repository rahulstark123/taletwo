import Link from "next/link";
import type { ReactNode } from "react";
import { Wordmark } from "@/components/brand/logo";
import { AuthDoodles, CoupleOnBench } from "@/components/auth/auth-doodles";

/** Centred, calm card layout shared by all account pages. */
export function AuthShell({
  title,
  description,
  children,
  footer,
}: {
  title: string;
  description: string;
  children: ReactNode;
  footer?: ReactNode;
}) {
  return (
    <div className="site relative flex min-h-dvh flex-col items-center justify-center overflow-hidden bg-background px-5 py-14 text-foreground">
      <div aria-hidden="true" className="hero-aurora pointer-events-none absolute inset-0" />
      <div aria-hidden="true" className="bg-grid pointer-events-none absolute inset-0 opacity-60" />
      <AuthDoodles />
      <CoupleOnBench />

      <div className="relative w-full max-w-md">
        <div className="mb-8 flex justify-center">
          <Link href="/" aria-label="TaleTwo home" className="rounded-md">
            <Wordmark href="" />
          </Link>
        </div>

        <main className="rounded-3xl border border-border bg-card p-7 shadow-2xl shadow-tale-950/10 sm:p-9">
          <div className="mb-7 space-y-2 text-center">
            <h1 className="font-display text-[2.25rem] font-light leading-[1.1] tracking-[-0.02em] text-foreground sm:text-[2.75rem]">{title}</h1>
            <p className="text-ld-body-sm text-ld-on-surface-variant">{description}</p>
          </div>
          {children}
        </main>

        {footer && <div className="mt-6 text-center text-ld-body-sm text-ld-on-surface-variant">{footer}</div>}
      </div>
    </div>
  );
}
