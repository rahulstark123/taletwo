"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { PhoneCall, X } from "lucide-react";
import { apiCall } from "@/components/onboarding/api-client";
import { startRingtone, unlockRingtone } from "@/lib/ringtone";

interface Incoming {
  callerName: string;
  startedAt: string;
}

/** Idle app pages check every 20 seconds, so the server is not hit constantly. */
const IDLE_CHECK_MS = 20_000;
/** Only while a call is ringing do we check quickly, until it is answered, dismissed or expires. */
const RINGING_CHECK_MS = 3_000;
/** A hidden tab checks rarely. */
const HIDDEN_CHECK_MS = 60_000;
const PARTY_PATH = "/app/party-room";

/**
 * Checks for a partner's call on every app page, so the call rings wherever you are. On the Party Room page
 * the room shows the call itself, so this stays quiet there.
 */
export function IncomingCallWatcher({ enabled }: { enabled: boolean }) {
  const pathname = usePathname();
  const onPartyPage = pathname === PARTY_PATH || pathname.startsWith(`${PARTY_PATH}/`);
  const [incoming, setIncoming] = useState<Incoming | null>(null);
  // The call the person dismissed, so it does not ring again.
  const dismissedRef = useRef<string | null>(null);
  // Whether a call is ringing right now, which decides how often we check.
  const ringingRef = useRef(false);

  useEffect(() => {
    if (!enabled) return;
    const unlock = () => unlockRingtone();
    window.addEventListener("pointerdown", unlock, { once: true });
    window.addEventListener("keydown", unlock, { once: true });
    return () => {
      window.removeEventListener("pointerdown", unlock);
      window.removeEventListener("keydown", unlock);
    };
  }, [enabled]);

  useEffect(() => {
    if (!enabled) return;
    let cancelled = false;
    let timer: ReturnType<typeof setTimeout> | undefined;
    let failures = 0;
    const schedule = (ms: number) => {
      timer = setTimeout(check, ms);
    };
    const check = async () => {
      const res = await apiCall<{ incoming: Incoming | null }>("/api/party/status");
      if (cancelled) return;
      if (!res.ok) {
        // Back off when the server keeps failing, so it is not hit every few seconds.
        failures += 1;
        schedule(Math.min(IDLE_CHECK_MS * 2 ** failures, 300_000));
        return;
      }
      failures = 0;
      const call = res.data.incoming;
      const ringing = call && call.startedAt !== dismissedRef.current ? call : null;
      ringingRef.current = ringing !== null;
      setIncoming(ringing);
      schedule(document.hidden ? HIDDEN_CHECK_MS : ringingRef.current ? RINGING_CHECK_MS : IDLE_CHECK_MS);
    };
    void check();
    return () => {
      cancelled = true;
      if (timer) clearTimeout(timer);
    };
  }, [enabled]);

  const ringing = Boolean(incoming) && !onPartyPage;

  useEffect(() => {
    if (!ringing || !incoming) return;
    const stop = startRingtone("incoming");
    const previousTitle = document.title;
    document.title = `Calling you · ${incoming.callerName}`;
    if ("Notification" in window && Notification.permission === "granted") {
      new Notification(`${incoming.callerName} is calling you`, { body: "Open the Party Room to answer." });
    }
    return () => {
      stop();
      document.title = previousTitle;
    };
  }, [ringing, incoming]);

  if (!ringing || !incoming) return null;

  function dismiss() {
    dismissedRef.current = incoming?.startedAt ?? null;
    setIncoming(null);
  }

  return (
    <div role="alert" className="fixed inset-x-4 top-4 z-[70] mx-auto flex max-w-md items-center gap-3 rounded-2xl bg-ld-surface-container-lowest p-4 shadow-xl ring-1 ring-ld-primary/30 sm:inset-x-auto sm:left-1/2 sm:-translate-x-1/2">
      <span className="flex size-10 shrink-0 animate-pulse items-center justify-center rounded-full bg-ld-primary text-ld-on-primary">
        <PhoneCall className="size-5" aria-hidden="true" />
      </span>
      <p className="min-w-0 flex-1 text-ld-body-sm text-ld-on-surface">
        <span className="font-semibold">{incoming.callerName}</span> is calling you.
      </p>
      <Link href={PARTY_PATH} onClick={dismiss} className="inline-flex h-10 items-center rounded-full bg-ld-primary px-4 text-ld-label-sm text-ld-on-primary">
        Answer
      </Link>
      <button type="button" onClick={dismiss} aria-label="Dismiss call" className="inline-flex size-9 items-center justify-center rounded-full text-ld-on-surface-variant hover:bg-ld-surface-container">
        <X className="size-4" aria-hidden="true" />
      </button>
    </div>
  );
}
