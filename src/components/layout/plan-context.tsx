"use client";

import { createContext, useContext, type ReactNode } from "react";
import type { PlanStatus } from "@/lib/me-types";

const FREE_PLAN: PlanStatus = { id: "free", name: "Free", cycle: null, endsAt: null, trial: false };
const PlanContext = createContext<PlanStatus>(FREE_PLAN);

/** Gives every page in the app the plan of the space, loaded once by the app layout. */
export function PlanProvider({ plan, children }: { plan: PlanStatus; children: ReactNode }) {
  return <PlanContext.Provider value={plan}>{children}</PlanContext.Provider>;
}

/** The current plan (id, name, billing cycle and end date). No request is made. */
export function usePlan(): PlanStatus {
  return useContext(PlanContext);
}
