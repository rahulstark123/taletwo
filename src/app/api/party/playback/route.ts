import { z } from "zod";
import { jsonOk, parseBody, withApiUser } from "@/server/authorization/api";
import { setPlayback } from "@/server/services/party";

const playbackSchema = z.object({
  state: z.enum(["playing", "paused"]),
  position: z.number().min(0).max(60 * 60 * 24),
});

/** PUT /api/party/playback: records a play or pause on the shared video so the partner follows it. */
export async function PUT(request: Request) {
  return withApiUser(
    async (user) => {
      const input = await parseBody(request, playbackSchema);
      await setPlayback(user.id, input.state, input.position);
      return jsonOk({ saved: true });
    },
    { requireOnboarded: true }
  );
}
