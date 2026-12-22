"use client";

import { useEffect, useRef, useState } from "react";
import { Send } from "lucide-react";
import { apiCall } from "@/components/onboarding/api-client";
import type { PartySignal } from "@/components/party/party-signal";
import { cn } from "@/lib/utils";

interface Message {
  id: string;
  body: string;
  isMine: boolean;
  senderName: string;
  createdAt: string;
}

const timeFmt = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit" });

/**
 * Text chat between the two partners. Messages are saved on TaleTwo. Agora only tells the other screen that
 * something new arrived, so the text itself never passes through Agora. If live signalling is unavailable,
 * new messages still appear when the window comes back into focus.
 */
export function PartyChat({
  partnerName,
  subscribe,
  sendSignal,
}: {
  partnerName: string;
  /** Registers a listener for live signals from the room. Returns a function that removes it. */
  subscribe: (listener: (signal: PartySignal) => void) => () => void;
  /** Sends a live signal to the partner. */
  sendSignal: (signal: PartySignal) => void;
}) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [draft, setDraft] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const listRef = useRef<HTMLDivElement>(null);
  const seenRef = useRef(new Set<string>());
  const lastAtRef = useRef<string | null>(null);

  function addMessages(incoming: Message[]) {
    const fresh = incoming.filter((m) => !seenRef.current.has(m.id));
    if (fresh.length === 0) return;
    for (const m of fresh) seenRef.current.add(m.id);
    for (const m of fresh) {
      if (!lastAtRef.current || m.createdAt > lastAtRef.current) lastAtRef.current = m.createdAt;
    }
    setMessages((prev) => [...prev, ...fresh].sort((a, b) => a.createdAt.localeCompare(b.createdAt)));
  }

  /** Fetches only messages that arrived after the newest one shown. */
  async function fetchNew() {
    const query = lastAtRef.current ? `?after=${encodeURIComponent(lastAtRef.current)}` : "";
    const res = await apiCall<{ messages: Message[] }>(`/api/party/messages${query}`);
    if (res.ok) addMessages(res.data.messages);
  }

  // Load the latest messages once.
  useEffect(() => {
    void fetchNew();
    // fetchNew reads refs only, so it is safe to run once.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // A live signal says the partner sent a message: fetch what is new.
  useEffect(() => {
    return subscribe((signal) => {
      if (signal.type === "chat") void fetchNew();
    });
    // fetchNew reads refs only, so this listener is set up once.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [subscribe]);

  // Catch anything missed while the tab was away.
  useEffect(() => {
    const refresh = () => {
      if (document.visibilityState === "visible") void fetchNew();
    };
    window.addEventListener("focus", refresh);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      window.removeEventListener("focus", refresh);
      document.removeEventListener("visibilitychange", refresh);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Keep the newest message in view.
  useEffect(() => {
    const el = listRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages]);

  async function send() {
    const body = draft.trim();
    if (!body || sending) return;
    setSending(true);
    setError(null);
    const res = await apiCall<{ message: Message }>("/api/party/messages", { method: "POST", body: { body } });
    setSending(false);
    if (!res.ok) {
      setError(res.error.message);
      return;
    }
    setDraft("");
    addMessages([res.data.message]);
    sendSignal({ type: "chat" });
  }

  return (
    <section aria-label={`Chat with ${partnerName}`} className="flex flex-col gap-3 border-t border-ld-outline-variant/40 pt-4">
      <p className="text-ld-label-md text-ld-on-surface">Chat with {partnerName}</p>
      <div ref={listRef} className="flex max-h-72 min-h-44 flex-col gap-2 overflow-y-auto rounded-2xl bg-ld-surface-container p-3">
        {messages.length === 0 && <p className="m-auto text-ld-caption text-ld-on-surface-variant">No messages yet. Say hello.</p>}
        {messages.map((m) => (
          <div key={m.id} className={cn("max-w-[85%] shrink-0 rounded-2xl px-3 py-2 text-ld-body-sm", m.isMine ? "ml-auto rounded-tr-sm bg-ld-primary text-ld-on-primary" : "rounded-tl-sm bg-ld-surface-container-lowest text-ld-on-surface")}>
            <p className="whitespace-pre-wrap break-words">{m.body}</p>
            <p className={cn("mt-1 text-[10px]", m.isMine ? "text-ld-on-primary/80" : "text-ld-on-surface-variant")}>
              {m.senderName} · {timeFmt.format(new Date(m.createdAt))}
            </p>
          </div>
        ))}
      </div>
      {error && <p role="alert" className="text-ld-caption text-ld-error">{error}</p>}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          void send();
        }}
        className="flex items-center gap-2"
      >
        <label htmlFor="party-chat-input" className="sr-only">Message {partnerName}</label>
        <input
          id="party-chat-input"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          maxLength={1000}
          placeholder={`Message ${partnerName}`}
          className="h-10 flex-1 rounded-full border border-ld-outline-variant bg-ld-surface-container-lowest px-4 text-ld-body-sm text-ld-on-surface placeholder:text-ld-outline focus:border-ld-primary focus:outline-none"
        />
        <button
          type="submit"
          disabled={sending || draft.trim() === ""}
          aria-label="Send message"
          className="inline-flex size-10 items-center justify-center rounded-full bg-ld-primary text-ld-on-primary disabled:opacity-50"
        >
          <Send className="size-4" aria-hidden="true" />
        </button>
      </form>
    </section>
  );
}
