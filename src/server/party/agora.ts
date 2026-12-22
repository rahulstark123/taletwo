import "server-only";
import { RtcRole, RtcTokenBuilder } from "agora-access-token";
import { AppError } from "@/server/errors";

/**
 * Agora settings for the Party Room. The App Certificate signs call tokens, so it stays on the server.
 * Each couple space gets one channel, so both partners join the same call.
 */

const TOKEN_SECONDS = 60 * 60;

export function agoraAppId(): string {
  const appId = process.env.AGORA_APP_ID?.trim();
  if (!appId) throw new AppError("INTERNAL", "Video calls are not set up yet. Please try again later.", 503);
  return appId;
}

function appCertificate(): string {
  const cert = process.env.AGORA_APP_CERTIFICATE?.trim();
  if (!cert) throw new AppError("INTERNAL", "Video calls are not set up yet. Please try again later.", 503);
  return cert;
}

/** One channel per couple space. Only members can get a token for it. */
export function channelFor(workspaceId: number): string {
  return `tt-space-${workspaceId}`;
}

/** Random numeric user id for this call. Agora accepts any 32-bit positive integer. */
export function newAgoraUid(): number {
  return Math.floor(Math.random() * 2_000_000_000) + 1;
}

export function buildCallToken(channel: string, uid: number): string {
  const now = Math.floor(Date.now() / 1000);
  return RtcTokenBuilder.buildTokenWithUid(agoraAppId(), appCertificate(), channel, uid, RtcRole.PUBLISHER, now + TOKEN_SECONDS);
}
