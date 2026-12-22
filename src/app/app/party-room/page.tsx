import type { Metadata } from "next";
import { connection } from "next/server";
import { redirect } from "next/navigation";
import { PartyRoom } from "@/components/party/party-room";
import { getCurrentUser } from "@/server/authorization/session";
import { prisma } from "@/lib/prisma";
import { getActiveWorkspaceForUser } from "@/server/services/workspaces";

export const metadata: Metadata = {
  title: "Party Room",
  robots: { index: false, follow: false },
};

/** Party Room: watch a YouTube video on the big screen and call your partner from the side panel. */
export default async function PartyRoomPage() {
  await connection();
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  const [space, me] = await Promise.all([
    getActiveWorkspaceForUser(user.id),
    prisma.userProfile.findUnique({ where: { id: user.id }, select: { displayName: true } }),
  ]);
  const partner = space?.members.find((m) => m.userId !== user.id);
  const callsReady = Boolean(process.env.AGORA_APP_ID && process.env.AGORA_APP_CERTIFICATE);

  return (
    <div className="space-y-8">
      <header className="max-w-2xl space-y-2">
        <p className="text-ld-body-md text-ld-on-surface-variant">
          A room for the two of you. Watch a video on the big screen and talk with each other on the side.
        </p>
      </header>
      <PartyRoom selfName={me?.displayName ?? "You"} partnerName={partner?.displayName ?? "your partner"} callsReady={callsReady} />
    </div>
  );
}
