import { Suspense, type ReactNode } from "react";
import { connection } from "next/server";
import { redirect } from "next/navigation";
import { IncomingCallWatcher } from "@/components/party/incoming-call-watcher";
import { ContentFrame } from "@/components/layout/content-frame";
import { PlanProvider } from "@/components/layout/plan-context";
import { AppSidebar } from "@/components/layout/app-sidebar";
import { AppTopbar } from "@/components/layout/app-topbar";
import { ThemeRoot } from "@/components/layout/theme-root";
import { MobileNav } from "@/components/layout/mobile-nav";
import { APP_PLANS } from "@/config/subscriptions";
import { requireVerifiedUser } from "@/server/authorization/session";
import { getActivePlan } from "@/server/services/billing";
import { getBalance } from "@/server/services/ai-credits";
import { ensureSpaceCode } from "@/server/services/space-code";
import { getMe } from "@/server/services/users";

/**
 * Private app shell. Every /app route passes through requireVerifiedUser() (server-side check
 * against Supabase Auth) and then the onboarding gate, so no one reaches the app without a workspace.
 */
export default function AppLayout({ children }: { children: ReactNode }) {
  return (
    <Suspense fallback={<div className="min-h-dvh bg-background" aria-busy="true" />}>
      <AppShell>{children}</AppShell>
    </Suspense>
  );
}

async function AppShell({ children }: { children: ReactNode }) {
  // Private content is rendered per request; it is never prerendered or cached.
  await connection();
  const user = await requireVerifiedUser();
  const me = await getMe(user.id);
  if (!me.onboardingCompleted) redirect("/onboarding/profile");

  const displayName = me.displayName;
  const userInitial = displayName.charAt(0).toUpperCase();
  // These three read different tables, so they run together rather than one after another.
  const [activePlan, creditBalance, spaceCode] = await Promise.all([
    me.workspace ? getActivePlan(me.workspace.id) : Promise.resolve(null),
    getBalance(user.id),
    ensureSpaceCode(user.id),
  ]);
  const planName = APP_PLANS.find((p) => p.id === (activePlan?.plan ?? "free"))?.name ?? "Free";

  return (
    <ThemeRoot theme={me.theme}>
    <PlanProvider plan={me.plan}>
    <div className="min-h-dvh bg-background text-foreground">
      <AppSidebar />
      <div className="flex min-h-dvh flex-col lg:pl-[17.25rem]">
        <AppTopbar
          userName={displayName}
          userEmail={me.email}
          userInitial={userInitial}
          planName={planName}
          creditBalance={creditBalance}
          spaceCode={spaceCode}
          theme={me.theme}
        />
        <main id="main" className="flex-1 px-4 pb-32 pt-8 sm:px-6 lg:px-10 lg:pb-20 lg:pt-12">
          <ContentFrame>{children}</ContentFrame>
        </main>
      </div>
      <MobileNav />
      <IncomingCallWatcher enabled={Boolean(process.env.AGORA_APP_ID && process.env.AGORA_APP_CERTIFICATE)} />
    </div>
    </PlanProvider>
    </ThemeRoot>
  );
}
