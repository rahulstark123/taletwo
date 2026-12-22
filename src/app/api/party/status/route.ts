import { jsonOk, withApiUser } from "@/server/authorization/api";
import { partyStatus } from "@/server/services/party";

/** GET /api/party/status: whether the partner is calling. The Party Room checks this every few seconds. */
export async function GET() {
  return withApiUser(async (user) => jsonOk(await partyStatus(user.id)), { requireOnboarded: true });
}
