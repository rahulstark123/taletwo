import { z } from "zod";
import { jsonOk, parseBody, withApiUser } from "@/server/authorization/api";
import { listPartyMessages, sendPartyMessage } from "@/server/services/party-messages";

const sendSchema = z.object({ body: z.string().max(1000, "Keep messages under 1000 characters.") });

/** GET /api/party/messages?after=ISO: the chat history, or only messages newer than `after`. */
export async function GET(request: Request) {
  const after = new URL(request.url).searchParams.get("after");
  return withApiUser(async (user) => jsonOk({ messages: await listPartyMessages(user.id, after) }), { requireOnboarded: true });
}

/** POST /api/party/messages: send a text message to your partner. */
export async function POST(request: Request) {
  return withApiUser(
    async (user) => {
      const input = await parseBody(request, sendSchema);
      return jsonOk({ message: await sendPartyMessage(user.id, input.body) }, 201);
    },
    { requireOnboarded: true }
  );
}
