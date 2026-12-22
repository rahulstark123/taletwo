import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { TONES } from "@/config/rooms";
import { cn } from "@/lib/utils";

const TILES = [
  { href: "/app/memories", kind: "Photo journal", name: "Memories" },
  { href: "/app/letters", kind: "Love letters", name: "Letters" },
  { href: "/app/party-room", kind: "Video calls", name: "Party Room" },
  { href: "/app/confession-room", kind: "Locked words", name: "Confessions" },
];

/** Four colour tiles to the main rooms, like the Features menu on the public site. */
export function QuickTiles() {
  return (
    <nav aria-label="Main rooms">
      <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {TILES.map((tile, index) => (
          <li key={tile.href}>
            <Link
              href={tile.href}
              className={cn(
                "group flex h-full min-h-36 flex-col rounded-2xl p-4 outline-none focus-visible:ring-[3px] focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:p-5",
                TONES[index].bg,
                TONES[index].text,
              )}
            >
              <span className="flex items-start justify-between gap-2">
                <span className="text-xs font-medium text-current/85">{tile.kind}</span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="size-5 shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none"
                />
              </span>
              <span className="mt-auto font-display text-[1.625rem] font-light leading-none tracking-[-0.02em] sm:text-3xl xl:text-4xl">{tile.name}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
