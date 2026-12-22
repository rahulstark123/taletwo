import { Check, Heart, Lock, Mic, Pin, Play, Video } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

function Screen({ title, meta, children }: { title: string; meta: string; children: ReactNode }) {
  return (
    <div className="flex h-full flex-col p-5">
      <div className="flex items-baseline justify-between gap-3 border-b border-tale-950/10 pb-3">
        <span className="text-sm font-semibold">{title}</span>
        <span className="font-mono text-[0.65rem] uppercase tracking-wider text-tale-950/65">{meta}</span>
      </div>
      <div className="flex-1 pt-4">{children}</div>
    </div>
  );
}

/** A quiet list row: a name on the left, a state on the right. */
function Row({ label, state, strong }: { label: string; state: string; strong?: boolean }) {
  return (
    <li className="flex items-center justify-between gap-3 py-2.5">
      <span className="font-medium">{label}</span>
      <span className={cn("text-xs", strong ? "rounded-full bg-sage-200 px-2 py-0.5 font-medium text-sage-700" : "text-tale-950/65")}>{state}</span>
    </li>
  );
}

const LIST = "divide-y divide-tale-950/10 text-sm";

function Memories() {
  const tiles = ["bg-tale-300", "bg-sage-300", "bg-tale-700", "bg-tale-200", "bg-tale-400", "bg-sage-200"];
  return (
    <Screen title="Memories" meta="This year">
      <div className="grid grid-cols-3 gap-2">
        {tiles.map((tile, index) => (
          <span key={tile} className={cn("flex aspect-square items-end justify-end rounded-lg p-1.5", tile)}>
            {index === 2 && <Heart className="size-4 fill-white text-white" />}
          </span>
        ))}
      </div>
      <p className="mt-5 font-display text-2xl leading-tight">The rain at the lake</p>
      <p className="mt-1 text-sm text-tale-950/70">We forgot the umbrella again.</p>
      <ul className={cn("mt-4 border-t border-tale-950/10", LIST)}>
        <Row label="Photos" state="6" />
        <Row label="Place" state="By the lake" />
      </ul>
    </Screen>
  );
}

function Letters() {
  return (
    <Screen title="Letters" meta="Sealed">
      <div className="rounded-xl bg-tale-50 p-4">
        <p className="font-mono text-[0.65rem] uppercase tracking-wider text-tale-700">Open when</p>
        <p className="mt-2 font-display text-[1.75rem] leading-tight text-tale-700">you need a smile</p>
        <p className="mt-3 text-sm leading-relaxed text-tale-950/75">Remember the terrible pancakes? I would eat them every Sunday.</p>
      </div>
      <ul className={cn("mt-3", LIST)}>
        <Row label="For our anniversary" state="Opens in 12 days" strong />
        <Row label="Good morning" state="Read" />
        <Row label="After the long day" state="Draft" />
      </ul>
    </Screen>
  );
}

function PartyRoom() {
  return (
    <Screen title="Party Room" meta="On a call">
      <div className="flex h-28 items-center justify-center rounded-xl bg-tale-950 text-white">
        <span className="flex size-11 items-center justify-center rounded-full bg-white/15">
          <Play className="size-5 fill-current" />
        </span>
      </div>
      <div className="mt-2 grid grid-cols-2 gap-2">
        <span className="flex aspect-[4/3] items-end rounded-xl bg-tale-300 p-2 text-xs font-medium">You</span>
        <span className="flex aspect-[4/3] items-end rounded-xl bg-sage-200 p-2 text-xs font-medium">Your partner</span>
      </div>
      <p className="ml-auto mt-3 w-fit rounded-2xl rounded-br-md bg-tale-700 px-3 py-2 text-xs text-white">This part is my favourite</p>
      <div className="mt-4 flex justify-center gap-2">
        {[Mic, Video].map((Icon, index) => (
          <span key={index} className="flex size-9 items-center justify-center rounded-full bg-tale-50 text-tale-700">
            <Icon className="size-4" />
          </span>
        ))}
      </div>
    </Screen>
  );
}

function ConfessionRoom() {
  return (
    <Screen title="Confession" meta="Locked">
      <div className="flex flex-col items-center pt-3 text-center">
        <span className="flex size-16 items-center justify-center rounded-full bg-tale-700 text-white">
          <Lock className="size-6" />
        </span>
        <p className="mt-5 font-display text-2xl leading-tight">Enter the password to open</p>
        <p className="mt-4 w-full rounded-lg border border-tale-950/20 py-2.5 font-mono text-lg tracking-[0.35em]">••••••</p>
      </div>
      <ul className={cn("mt-4", LIST)}>
        <Row label="Voice note" state="1:24" />
        <Row label="Shared with" state="Your partner" strong />
      </ul>
    </Screen>
  );
}

function Notes() {
  return (
    <Screen title="Our Notes" meta="Pinned">
      <div className="space-y-2.5">
        {[
          { title: "This weekend", lines: ["Good coffee beans", "The blue candles"], tone: "bg-tale-200" },
          { title: "Ideas for dinner", lines: ["Somewhere with a view", "No rush"], tone: "bg-sage-200" },
          { title: "Films to watch", lines: ["The one you keep quoting"], tone: "bg-tale-50" },
        ].map((note) => (
          <div key={note.title} className={cn("rounded-xl p-3.5", note.tone)}>
            <p className="flex items-center justify-between text-sm font-semibold">
              {note.title}
              <Pin className="size-3.5" />
            </p>
            {note.lines.map((line) => (
              <p key={line} className="mt-1 text-xs text-tale-950/75">{line}</p>
            ))}
          </div>
        ))}
      </div>
    </Screen>
  );
}

function Plans() {
  return (
    <Screen title="Our Plans" meta="Trip">
      <p className="font-display text-[1.75rem] leading-tight text-tale-700">Weekend in the hills</p>
      <p className="mt-1 text-sm text-tale-950/70">Two nights, one small bag each</p>
      <ul className="mt-5 space-y-3 text-sm">
        {[
          ["Book the stay", true],
          ["Train tickets", true],
          ["Make the playlist", false],
          ["Pack the camera", false],
        ].map(([task, done]) => (
          <li key={String(task)} className="flex items-center gap-3">
            <span className={cn("flex size-5 items-center justify-center rounded-full", done ? "bg-tale-700 text-white" : "border border-tale-950/35")}>
              {done && <Check className="size-3" />}
            </span>
            <span className={cn(done && "text-tale-950/65 line-through")}>{task}</span>
          </li>
        ))}
      </ul>
      <div className="mt-6 h-2 overflow-hidden rounded-full bg-tale-200">
        <div className="h-full w-1/2 rounded-full bg-tale-700" />
      </div>
    </Screen>
  );
}

function BucketList() {
  return (
    <Screen title="Bucket List" meta="4 of 12">
      <p className="font-display text-7xl leading-none text-tale-700">33%</p>
      <div className="mt-4 h-2 overflow-hidden rounded-full bg-tale-200">
        <div className="h-full w-1/3 rounded-full bg-tale-700" />
      </div>
      <ul className={cn("mt-4", LIST)}>
        <Row label="See the northern lights" state="Someday" />
        <Row label="Learn to make pasta" state="Done" strong />
        <Row label="A road trip, no map" state="Next" />
        <Row label="Plant a small garden" state="Done" strong />
      </ul>
    </Screen>
  );
}

function Month({ title }: { title: string }) {
  return (
    <Screen title={title} meta="Just us two">
      <div className="grid grid-cols-7 gap-y-2.5 text-center font-mono text-[0.7rem]">
        {Array.from({ length: 28 }, (_, index) => {
          const day = index + 1;
          if (day === 19) {
            return (
              <span key={day} className="flex items-center justify-center">
                <Heart className="size-6 fill-tale-700 text-tale-700" />
              </span>
            );
          }
          return (
            <span key={day} className={cn("flex items-center justify-center", day === 7 && "rounded-full bg-sage-200 font-semibold text-sage-700")}>
              <span className="py-1">{day}</span>
            </span>
          );
        })}
      </div>
      <div className="mt-5 rounded-lg bg-tale-50 p-4">
        <p className="font-display text-2xl leading-tight">Our anniversary</p>
        <p className="mt-1 text-sm text-tale-950/70">In 12 days</p>
      </div>
    </Screen>
  );
}

function DailyQuestions() {
  return (
    <Screen title="Today" meta="Question">
      <p className="font-display text-[1.7rem] leading-[1.15] text-tale-700">What is one little thing I do that makes you happy?</p>
      <div className="mt-6 rounded-xl bg-tale-50 p-4 text-sm">
        <p className="text-xs text-tale-950/65">Your answer</p>
        <p className="mt-1.5">You always save me the last bite.</p>
      </div>
      <div className="mt-2.5 flex items-center gap-3 rounded-xl border border-dashed border-tale-950/30 p-4 text-sm">
        <Lock className="size-4 shrink-0 text-tale-700" />
        Hidden until you reveal together
      </div>
    </Screen>
  );
}

function Games() {
  return (
    <Screen title="Truth or Dare" meta="Round 3">
      <div className="flex h-52 flex-col justify-between rounded-2xl bg-tale-700 p-5 text-white">
        <span className="font-mono text-[0.65rem] uppercase tracking-wider">Truth</span>
        <p className="font-display text-2xl leading-tight">What is a dream you have never told anyone?</p>
      </div>
      <div className="mt-3 grid grid-cols-2 gap-2 text-center text-sm font-medium">
        <span className="rounded-full bg-tale-200 py-2.5">Skip</span>
        <span className="rounded-full bg-sage-200 py-2.5 text-sage-700">Answered</span>
      </div>
    </Screen>
  );
}

function AstroAi() {
  return (
    <Screen title="Astro AI" meta="Preview">
      <p className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-md bg-tale-700 px-4 py-3 text-sm text-white">Is this a good week for us to plan a trip?</p>
      <p className="mt-3 max-w-[92%] rounded-2xl rounded-bl-md bg-tale-50 px-4 py-3 text-sm leading-relaxed">
        A calm week for small decisions together. Start with one date you both like.
      </p>
      <p className="mt-6 text-xs text-tale-950/65">Life path</p>
      <p className="font-display text-7xl leading-none text-tale-700">7</p>
    </Screen>
  );
}

const SCREENS: Record<string, () => ReactNode> = {
  memories: Memories,
  letters: Letters,
  "party-room": PartyRoom,
  "confession-room": ConfessionRoom,
  notes: Notes,
  plans: Plans,
  "bucket-list": BucketList,
  "special-days": () => <Month title="Our month" />,
  calendar: () => <Month title="Calendar" />,
  "daily-questions": DailyQuestions,
  games: Games,
  "astro-ai": AstroAi,
};

/** A small drawn app screen for one room. It is an illustration with sample content, not a product screenshot. */
export function SampleScreen({ id, className }: { id: string; className?: string }) {
  const Visual = SCREENS[id];
  if (!Visual) return null;
  return (
    <div aria-hidden="true" className={cn("overflow-hidden bg-white text-tale-950", className)}>
      {Visual()}
    </div>
  );
}
