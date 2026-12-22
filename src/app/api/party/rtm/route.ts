import { RtmRole, RtmTokenBuilder } from "agora-access-token";
import { agoraAppId, channelFor } from "@/server/party/agora";
import { jsonOk, withApiUser } from "@/server/authorization/api";
import { AppError } from "@/server/errors";
import { getActiveWorkspaceForUser } from "@/server/services/workspaces";

const TOKEN_SECONDS = 60 * 60;

/**
 * GET /api/party/rtm: a messaging token for this person. Agora messages only carry a "new message" signal,
 * never the text, which is fetched from TaleTwo itself.
 */
export async function GET() {
  return withApiUser(
    async (user) => {
      const workspace = await getActiveWorkspaceForUser(user.id);
      if (!workspace) throw new AppError("NO_WORKSPACE", "Create a workspace or join your partner first.", 409);
      const appId = agoraAppId();
      const certificate = process.env.AGORA_APP_CERTIFICATE?.trim() ?? "";
      const now = Math.floor(Date.now() / 1000);
      const token = RtmTokenBuilder.buildToken(appId, certificate, user.id, RtmRole.Rtm_User, now + TOKEN_SECONDS);
      return jsonOk({ appId, userId: user.id, token, channel: `${channelFor(workspace.id)}-chat` });
    },
    { requireOnboarded: true }
  );
}
