import { z } from "zod";
import { jsonOk, parseBody, withApiUser } from "@/server/authorization/api";
import { joinParty } from "@/server/services/party";

const joinSchema = z.object({ ring: z.boolean() });

/** POST /api/party/join: a call token for this space. With ring true, the partner is sent a call request. */
export async function POST(request: Request) {
  return withApiUser(
    async (user) => {
      const input = await parseBody(request, joinSchema);
      return jsonOk(await joinParty(user.id, input.ring));
    },
    { requireOnboarded: true }
  );
}
