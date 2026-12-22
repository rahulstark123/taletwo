import type { WorkspaceSummary } from "@/lib/workspace-types";

/** Client-safe shape of the signed-in user's profile. */
export type ThemeValue = "LIGHT" | "DARK" | "SYSTEM";

/** The plan of the signed-in person's space. Free when nothing is active. Read from the workspace row on the server. */
export interface PlanStatus {
  id: "free" | "pro" | "max";
  name: string;
  cycle: "month" | "year" | null;
  endsAt: string | null;
  /** True during the free trial. */
  trial: boolean;
}

export interface MeResponse {
  id: string;
  email: string;
  displayName: string;
  avatarUrl: string | null;
  relationshipStartDate: string | null;
  timezone: string;
  country: string | null;
  currency: string | null;
  theme: ThemeValue;
  onboardingCompleted: boolean;
  workspace: WorkspaceSummary | null;
  plan: PlanStatus;
}
