import { Plane, Sparkles, Tent, Ticket, Users, Wine, type LucideIcon } from "lucide-react";
import type { PlanKindValue, PlanAudienceValue, PlanStatusValue } from "@/lib/validations/plans";

export const KIND_STYLES: Record<PlanKindValue, { label: string; short: string; icon: LucideIcon; cover: string; hint: string }> = {
  DATE_NIGHT: { label: "Date night", short: "Date night", icon: Wine, cover: "from-tale-300 to-tale-200", hint: "An evening just for the two of you" },
  TRIP: { label: "Trip", short: "Trip", icon: Plane, cover: "from-sage-200 to-sage-200", hint: "Somewhere new, together" },
  WEEKEND: { label: "Weekend", short: "Weekend", icon: Tent, cover: "from-tale-200 to-tale-50", hint: "Two days to slow down" },
  EXPERIENCE: { label: "Experience", short: "Experience", icon: Ticket, cover: "from-sage-300 to-sage-200", hint: "A class, a show, something to remember" },
  FAMILY_GATHERING: { label: "Family gathering", short: "Family", icon: Users, cover: "from-tale-50 to-tale-200", hint: "Dinner, a birthday, a celebration with everyone" },
  OTHER: { label: "Something else", short: "Other", icon: Sparkles, cover: "from-tale-200 to-tale-300", hint: "Anything you dream up" },
};

export const KIND_ORDER: PlanKindValue[] = ["DATE_NIGHT", "TRIP", "WEEKEND", "EXPERIENCE", "FAMILY_GATHERING", "OTHER"];

export const AUDIENCE_LABEL: Record<PlanAudienceValue, string> = {
  COUPLE: "Just us",
  FAMILY: "Family circle",
};

export const STATUS_LABEL: Record<PlanStatusValue, string> = {
  IDEA: "Idea",
  PLANNED: "Planned",
  DONE: "Done",
};

