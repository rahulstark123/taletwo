import { z } from "zod";
import { jsonOk, parseBody, withApiUser } from "@/server/authorization/api";
import { setSharedVideo } from "@/server/services/party";

const videoSchema = z.object({
  url: z.string().trim().max(2000, "That link is too long.").nullable(),
});

/** PUT /api/party/video: share a video link with the room, or stop sharing it with url null. */
export async function PUT(request: Request) {
  return withApiUser(
    async (user) => {
      const input = await parseBody(request, videoSchema);
      await setSharedVideo(user.id, input.url || null);
      return jsonOk({ saved: true });
    },
    { requireOnboarded: true }
  );
}
