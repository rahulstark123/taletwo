import { Compass, Map as MapIcon, Mountain, PartyPopper, Sparkles, Utensils, type LucideIcon } from "lucide-react";
import type { BucketCategoryValue, BucketPriorityValue } from "@/lib/validations/bucket";

export const CATEGORY_STYLES: Record<BucketCategoryValue, { label: string; icon: LucideIcon; cover: string; hint: string }> = {
  TRAVEL: { label: "Travel", icon: MapIcon, cover: "from-tale-300 to-tale-200", hint: "Places to see together" },
  FOOD: { label: "Food", icon: Utensils, cover: "from-sage-200 to-sage-200", hint: "Meals to cook or taste" },
  ADVENTURES: { label: "Adventures", icon: Mountain, cover: "from-tale-200 to-tale-50", hint: "Stretch a little, side by side" },
  EXPERIENCES: { label: "Experiences", icon: Sparkles, cover: "from-sage-300 to-sage-200", hint: "Things worth remembering" },
  LIFE_GOALS: { label: "Life goals", icon: Compass, cover: "from-tale-50 to-tale-200", hint: "The bigger plans for your life" },
  FUN_ACTIVITIES: { label: "Fun", icon: PartyPopper, cover: "from-tale-200 to-tale-300", hint: "Silly, joyful, low-effort wins" },
};

export const CATEGORY_ORDER: BucketCategoryValue[] = ["TRAVEL", "FOOD", "ADVENTURES", "EXPERIENCES", "LIFE_GOALS", "FUN_ACTIVITIES"];

export const PRIORITY_STYLES: Record<BucketPriorityValue, { label: string; className: string }> = {
  MUST: { label: "Must do", className: "bg-ld-primary text-ld-on-primary" },
  SOON: { label: "Soon", className: "bg-ld-secondary-container text-ld-on-secondary-container" },
  SOMEDAY: { label: "Someday", className: "bg-ld-surface-container text-ld-on-surface-variant" },
};

