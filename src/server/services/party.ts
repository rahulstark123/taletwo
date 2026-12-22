import "server-only";
import { prisma } from "@/lib/prisma";
import { buildCallToken, agoraAppId, channelFor, newAgoraUid } from "@/server/party/agora";
import { AppError } from "@/server/errors";
import { limitsForWorkspace } from "@/server/services/plan-limits";
import { getActiveWorkspaceForUser } from "@/server/services/workspaces";

const WEEK_MS = 7 * 24 * 60 * 60 * 1000;

/** A call request older than this is no longer shown as incoming. */
const RING_WINDOW_MS = 45_000;
/** A call left open longer than this is treated as finished, so a forgotten call never stays "active". */
const MAX_CALL_MS = 6 * 60 * 60 * 1000;

export interface JoinResult {
  appId: string;
  channel: string;
  uid: number;
  token: string;
  /** When the call started. Both partners count the call time from this moment. */
  startedAt: string;
}

export interface Playback {
  state: "playing" | "paused";
  /** Position in seconds when the change was made. */
  position: number;
  /** When the change was made, ISO. Partners move forward from here while it is playing. */
  at: string;
}

export interface PartyStatus {
  /** A call request still ringing for this person. `startedAt` identifies it, so it rings only once. */
  incoming: { callerName: string; startedAt: string } | null;
  /** The call in progress, if any, with the time it started. */
  /** `partnerJoined` is false while the caller's request is still ringing on the other side. */
  activeCall: { startedAt: string; partnerJoined: boolean } | null;
  /** Party Room minutes used in the last seven days, and the plan's weekly allowance. */
  minutes: { used: number; limit: number };
  /** The video shared in the room, with the last play or pause on it, if any. */
  video: { url: string; sharedByName: string | null; playback: Playback | null } | null;
}

async function requireWorkspace(userId: string) {
  const workspace = await getActiveWorkspaceForUser(userId);
  if (!workspace) throw new AppError("NO_WORKSPACE", "Create a workspace or join your partner first.", 409);
  return workspace;
}

/** Minutes of connected calls that ended in the last seven days. Calls nobody answered do not count. */
async function minutesUsedThisWeek(workspaceId: number): Promise<number> {
  const calls = await prisma.partyCall.findMany({
    where: { workspaceId, endedAt: { gte: new Date(Date.now() - WEEK_MS) }, joinedAt: { not: null } },
    select: { joinedAt: true, endedAt: true },
  });
  let ms = 0;
  for (const c of calls) {
    if (c.joinedAt && c.endedAt) ms += Math.max(0, c.endedAt.getTime() - c.joinedAt.getTime());
  }
  return Math.ceil(ms / 60_000);
}

async function partyMinutes(workspaceId: number): Promise<{ used: number; limit: number }> {
  const [{ limits }, used] = await Promise.all([limitsForWorkspace(workspaceId), minutesUsedThisWeek(workspaceId)]);
  return { used, limit: limits.partyMinutesPerWeek };
}

/** Refuses to start a new call when the plan has no Party Room time left. */
async function assertPartyMinutes(workspaceId: number): Promise<void> {
  const { limit, used } = await partyMinutes(workspaceId);
  if (limit <= 0) {
    throw new AppError("PLAN_LIMIT", "The Party Room is part of Pro and Max. Upgrade to start a call.", 403);
  }
  if (used >= limit) {
    throw new AppError("PLAN_LIMIT", `You have used your ${limit} Party Room minutes for this week. They come back as older calls pass seven days.`, 403);
  }
}

/** The call that is still open in the space, if any. */
async function openCall(workspaceId: number) {
  return prisma.partyCall.findFirst({
    where: { workspaceId, endedAt: null, createdAt: { gte: new Date(Date.now() - MAX_CALL_MS) } },
    orderBy: { createdAt: "desc" },
  });
}

/**
 * Gives the caller a token for the space's call. With `ring` true, a new call starts and the partner is sent
 * a request. Without it, the caller joins the call already in progress (or starts one if none is open).
 */
export async function joinParty(userId: string, ring: boolean): Promise<JoinResult> {
  const workspace = await requireWorkspace(userId);
  const channel = channelFor(workspace.id);
  const uid = newAgoraUid();
  const token = buildCallToken(channel, uid);

  let call = ring ? null : await openCall(workspace.id);
  if (!call) {
    await assertPartyMinutes(workspace.id);
    call = await prisma.partyCall.create({ data: { workspaceId: workspace.id, callerId: userId } });
  } else if (call.callerId !== userId && !call.joinedAt) {
    call = await prisma.partyCall.update({ where: { id: call.id }, data: { joinedAt: new Date() } });
  }
  return { appId: agoraAppId(), channel, uid, token, startedAt: call.createdAt.toISOString() };
}

/** What the caller needs to know right now: an incoming call, the call in progress, and the shared video. */
export async function partyStatus(userId: string): Promise<PartyStatus> {
  const workspace = await requireWorkspace(userId);
  const [call, room] = await Promise.all([
    openCall(workspace.id),
    prisma.partyRoom.findUnique({ where: { workspaceId: workspace.id }, include: { sharedBy: { select: { displayName: true } } } }),
  ]);

  let incoming: PartyStatus["incoming"] = null;
  let activeCall: PartyStatus["activeCall"] = null;
  if (call) {
    const isMine = call.callerId === userId;
    if (!isMine && !call.joinedAt && Date.now() - call.createdAt.getTime() < RING_WINDOW_MS) {
      const caller = await prisma.userProfile.findUnique({ where: { id: call.callerId }, select: { displayName: true } });
      incoming = { callerName: caller?.displayName ?? "Your partner", startedAt: call.createdAt.toISOString() };
    }
    if (isMine || call.joinedAt) {
      activeCall = { startedAt: call.createdAt.toISOString(), partnerJoined: isMine ? call.joinedAt !== null : true };
    }
  }

  const video = room?.videoUrl
    ? {
        url: room.videoUrl,
        sharedByName: room.sharedBy?.displayName ?? null,
        playback:
          room.playbackState && room.playbackAt && room.playbackPosition !== null
            ? { state: room.playbackState as Playback["state"], position: room.playbackPosition, at: room.playbackAt.toISOString() }
            : null,
      }
    : null;
  const minutes = await partyMinutes(workspace.id);
  return { incoming, activeCall, video, minutes };
}

/** Ends the call in the space for both partners. */
export async function endParty(userId: string): Promise<void> {
  const workspace = await requireWorkspace(userId);
  await prisma.partyCall.updateMany({ where: { workspaceId: workspace.id, endedAt: null }, data: { endedAt: new Date() } });
}

/** Shares a video link with the room, or stops sharing when `url` is null. Both partners see the change. */
export async function setSharedVideo(userId: string, url: string | null): Promise<void> {
  const workspace = await requireWorkspace(userId);
  await prisma.partyRoom.upsert({
    where: { workspaceId: workspace.id },
    create: { workspaceId: workspace.id, videoUrl: url, sharedById: url ? userId : null },
    update: { videoUrl: url, sharedById: url ? userId : null, playbackState: null, playbackPosition: null, playbackAt: null },
  });
}

/** Records a play or pause on the shared video, so the partner's screen follows it. */
export async function setPlayback(userId: string, state: Playback["state"], position: number): Promise<void> {
  const workspace = await requireWorkspace(userId);
  const room = await prisma.partyRoom.findUnique({ where: { workspaceId: workspace.id }, select: { videoUrl: true } });
  if (!room?.videoUrl) throw new AppError("NOT_FOUND", "No video is shared right now.", 404);
  await prisma.partyRoom.update({
    where: { workspaceId: workspace.id },
    data: { playbackState: state, playbackPosition: position, playbackAt: new Date() },
  });
}
