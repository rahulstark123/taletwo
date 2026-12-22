import {
  CalendarDays,
  Camera,
  Gamepad2,
  Gem,
  ListChecks,
  Lock,
  Mail,
  MessageCircleHeart,
  NotebookPen,
  Route,
  Stars,
  Tv,
  type LucideIcon,
} from "lucide-react";
import { PLAN_LIMITS } from "@/config/plan-limits";

/** The parts of TaleTwo, as shown on the public site. The id is the anchor on /features and picks the sample screen. */
export interface Room {
  id: string;
  name: string;
  icon: LucideIcon;
  /** Two or three words, for menus and lists. */
  kind: string;
  /** One short line: what you get from it. */
  outcome: string;
  body: string;
  points: string[];
}

export const ROOMS: Room[] = [
  {
    id: "memories",
    name: "Memories",
    icon: Camera,
    kind: "Photo journal",
    outcome: "Photos kept. Moments found again.",
    body: "A private photo journal. Add a title, caption, place and date, then find any moment by search, tag or timeline.",
    points: ["Several photos per memory", "Tags, categories and places", "Grid and timeline views", "Favourites"],
  },
  {
    id: "letters",
    name: "Letters",
    icon: Mail,
    kind: "Love letters",
    outcome: "Written today. Opened when it matters.",
    body: "Write a letter and send it now, or keep it as a draft. Pro and Max can seal one until a day you choose.",
    points: ["Drafts stay private to you", "“Open when” letters on Pro and Max", "Read and unread status", "Templates and paper styles"],
  },
  {
    id: "party-room",
    name: "Party Room",
    icon: Tv,
    kind: "Video calls",
    outcome: "Far apart. Same screen.",
    body: "Call each other on video, put a video on the shared screen and chat beside it, all inside your own space.",
    points: [
      "Video calls for two",
      "Watch a shared video while you talk",
      "Text chat beside the screen",
      `${PLAN_LIMITS.pro.partyMinutesPerWeek} minutes a week on Pro, ${PLAN_LIMITS.max.partyMinutesPerWeek} on Max`,
    ],
  },
  {
    id: "confession-room",
    name: "Confessions",
    icon: Lock,
    kind: "Locked words",
    outcome: "Said safely. Opened with a password.",
    body: "Write or record what you want to say and lock it with a password. Keep it to yourself, or share it for your partner to open.",
    points: ["Written words and voice notes", "Private or shared", "A password only you choose", "Sealed on your device, so we cannot read it"],
  },
  {
    id: "notes",
    name: "Our Notes",
    icon: NotebookPen,
    kind: "Shared notes",
    outcome: "One notebook. Two pens.",
    body: "Shared notes for ideas, lists and everyday thoughts. Pin the ones that matter and see who wrote each one.",
    points: ["Pin and search", "Soft colours", "Created by, last updated", "Restore a recent delete"],
  },
  {
    id: "plans",
    name: "Our Plans",
    icon: Route,
    kind: "Trips and dates",
    outcome: "From “someday” to a date.",
    body: "Date nights, trips and weekends, each with a time, a place, an optional budget and a checklist.",
    points: ["Planned and completed status", "Checklists", "Optional budget", "Shown on the shared calendar"],
  },
  {
    id: "bucket-list",
    name: "Bucket List",
    icon: ListChecks,
    kind: "Shared dreams",
    outcome: "Dream it. Do it. Tick it off.",
    body: "Shared dreams with categories, priorities and target dates. Complete one and add a memory of how it went.",
    points: ["Travel, food, adventures and more", "Progress at a glance", "Completion memories", "Filter pending or done"],
  },
  {
    id: "special-days",
    name: "Special Days",
    icon: Gem,
    kind: "Countdowns",
    outcome: "Every date, counted down.",
    body: "Anniversaries, birthdays, first meetings and your own dates, each with a countdown to the next one.",
    points: ["Countdown to the next date", "Repeats every year", "Time-zone aware", "Shown on the calendar"],
  },
  {
    id: "daily-questions",
    name: "Daily Questions",
    icon: MessageCircleHeart,
    kind: "One a day",
    outcome: "Answer alone. Reveal together.",
    body: "One question each day. You both answer privately, and the answers open when you are both ready.",
    points: ["Fun, deep, future and romance", "Private until revealed", "Answer history", "More reveal modes on Pro and Max"],
  },
  {
    id: "calendar",
    name: "Calendar",
    icon: CalendarDays,
    kind: "Shared dates",
    outcome: "Both your weeks, in one view.",
    body: "Special days, plans and date nights on one calendar, in consistent colours for each kind of event.",
    points: ["Month and week views", "Event descriptions", "A colour for each kind", "Your own custom events"],
  },
  {
    id: "games",
    name: "Games",
    icon: Gamepad2,
    kind: "Game night",
    outcome: "A slow evening, sorted.",
    body: "Playful games for two, from Indian and Western traditions, for a quiet night in or a long-distance call.",
    points: ["21 couple games in total", "Two games on Free", "Every game on Pro and Max", "Something for every mood"],
  },
  {
    id: "astro-ai",
    name: "Astro AI",
    icon: Stars,
    kind: "In preview",
    outcome: "Ask the stars, gently.",
    body: "Reflective guidance from Vedic astrology and Western numerology. Each reading shows its credit cost before you ask.",
    points: ["Chat with Astro AI", "Numerology readings", "A daily note for the two of you", "For reflection and fun, not professional advice"],
  },
];

export function roomById(id: string): Room {
  const room = ROOMS.find((item) => item.id === id);
  if (!room) throw new Error(`Unknown room: ${id}`);
  return room;
}

/** Full-colour panels, ordered so neighbours always contrast. The same in light and dark mode. */
export const TONES = [
  { bg: "bg-tale-700", text: "text-white", button: "bg-white text-tale-900 hover:bg-tale-50" },
  { bg: "bg-tale-300", text: "text-tale-950", button: "bg-tale-950 text-white hover:bg-tale-900" },
  { bg: "bg-tale-900", text: "text-white", button: "bg-white text-tale-900 hover:bg-tale-50" },
  { bg: "bg-sage-200", text: "text-tale-950", button: "bg-tale-950 text-white hover:bg-tale-900" },
  { bg: "bg-tale-950", text: "text-white", button: "bg-white text-tale-900 hover:bg-tale-50" },
  { bg: "bg-tale-200", text: "text-tale-950", button: "bg-tale-950 text-white hover:bg-tale-900" },
] as const;
