import { jsonOk, withApiUser } from "@/server/authorization/api";
import { endParty } from "@/server/services/party";

/** POST /api/party/end: stops the caller's call request so the partner no longer sees it as incoming. */
export async function POST() {
  return withApiUser(
    async (user) => {
      await endParty(user.id);
      return jsonOk({ ended: true });
    },
    { requireOnboarded: true }
  );
}
