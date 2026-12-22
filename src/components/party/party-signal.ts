"use client";

import type { RTMClient } from "agora-rtm";
import { apiCall } from "@/components/onboarding/api-client";

/**
 * Live signals between the two partners over Agora. They carry only small control messages: "new chat
 * message" and "play, pause or seek here". The chat text itself is stored on TaleTwo, not sent through Agora.
 */
export type PartySignal =
  | { type: "chat" }
  | { type: "playback"; state: "playing" | "paused"; position: number; at: string };

export interface PartySignalHandle {
  send: (signal: PartySignal) => void;
  close: () => void;
}

interface SignalInfo {
  appId: string;
  userId: string;
  token: string;
  channel: string;
}

/** Connects this person to the couple's live channel. Messages from yourself are ignored. */
export async function connectPartySignal(onSignal: (signal: PartySignal) => void): Promise<PartySignalHandle | null> {
  const res = await apiCall<SignalInfo>("/api/party/rtm");
  if (!res.ok) return null;
  const { channel, userId, appId, token } = res.data;

  const { default: AgoraRTM } = await import("agora-rtm");
  const client: RTMClient = new AgoraRTM.RTM(appId, userId);
  client.addEventListener("message", (event) => {
    if (event.channelName !== channel || event.publisher === userId) return;
    if (typeof event.message !== "string") return;
    try {
      const parsed = JSON.parse(event.message) as PartySignal;
      if (parsed.type === "chat" || parsed.type === "playback") onSignal(parsed);
    } catch {
      // Not one of ours. Ignore it.
    }
  });
  await client.login({ token });
  await client.subscribe(channel, { withMessage: true });

  return {
    send: (signal) => {
      void client.publish(channel, JSON.stringify(signal)).catch(() => undefined);
    },
    close: () => {
      void client.logout().catch(() => undefined);
    },
  };
}
