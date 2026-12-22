import "server-only";
import { prisma } from "@/lib/prisma";
import { AppError } from "@/server/errors";
import { getActiveWorkspaceForUser } from "@/server/services/workspaces";

export const PARTY_MESSAGE_MAX = 1000;
const HISTORY_LIMIT = 50;

export interface PartyMessageDTO {
  id: string;
  body: string;
  isMine: boolean;
  senderName: string;
  createdAt: string;
}

async function requireWorkspace(userId: string) {
  const workspace = await getActiveWorkspaceForUser(userId);
  if (!workspace) throw new AppError("NO_WORKSPACE", "Create a workspace or join your partner first.", 409);
  return workspace;
}

type Row = { id: string; body: string; senderId: string; createdAt: Date; sender: { displayName: string } };

function toDTO(row: Row, userId: string): PartyMessageDTO {
  return {
    id: row.id,
    body: row.body,
    isMine: row.senderId === userId,
    senderName: row.senderId === userId ? "You" : row.sender.displayName,
    createdAt: row.createdAt.toISOString(),
  };
}

/** The latest messages, oldest first. With `after`, only messages newer than that time. */
export async function listPartyMessages(userId: string, after: string | null): Promise<PartyMessageDTO[]> {
  const workspace = await requireWorkspace(userId);
  const afterDate = after ? new Date(after) : null;
  if (afterDate && Number.isNaN(afterDate.getTime())) throw new AppError("VALIDATION_FAILED", "Invalid time.", 400);

  if (afterDate) {
    const rows = (await prisma.partyMessage.findMany({
      where: { workspaceId: workspace.id, createdAt: { gt: afterDate } },
      include: { sender: { select: { displayName: true } } },
      orderBy: { createdAt: "asc" },
      take: HISTORY_LIMIT,
    })) as Row[];
    return rows.map((r) => toDTO(r, userId));
  }

  const rows = (await prisma.partyMessage.findMany({
    where: { workspaceId: workspace.id },
    include: { sender: { select: { displayName: true } } },
    orderBy: { createdAt: "desc" },
    take: HISTORY_LIMIT,
  })) as Row[];
  return rows.reverse().map((r) => toDTO(r, userId));
}

export async function sendPartyMessage(userId: string, body: string): Promise<PartyMessageDTO> {
  const workspace = await requireWorkspace(userId);
  const clean = body.trim();
  if (!clean) throw new AppError("VALIDATION_FAILED", "Write a message first.", 400);
  if (clean.length > PARTY_MESSAGE_MAX) throw new AppError("VALIDATION_FAILED", `Keep messages under ${PARTY_MESSAGE_MAX} characters.`, 400);
  const row = (await prisma.partyMessage.create({
    data: { workspaceId: workspace.id, senderId: userId, body: clean },
    include: { sender: { select: { displayName: true } } },
  })) as Row;
  return toDTO(row, userId);
}
