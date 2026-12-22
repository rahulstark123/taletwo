-- AlterTable
ALTER TABLE "party_calls" ADD COLUMN     "joinedAt" TIMESTAMPTZ(3);

-- CreateTable
CREATE TABLE "party_rooms" (
    "workspaceId" INTEGER NOT NULL,
    "videoUrl" TEXT,
    "sharedById" UUID,
    "updatedAt" TIMESTAMPTZ(3) NOT NULL,

    CONSTRAINT "party_rooms_pkey" PRIMARY KEY ("workspaceId")
);

-- AddForeignKey
ALTER TABLE "party_rooms" ADD CONSTRAINT "party_rooms_workspaceId_fkey" FOREIGN KEY ("workspaceId") REFERENCES "workspaces"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "party_rooms" ADD CONSTRAINT "party_rooms_sharedById_fkey" FOREIGN KEY ("sharedById") REFERENCES "user_profiles"("id") ON DELETE SET NULL ON UPDATE CASCADE;



ALTER TABLE "party_rooms" ENABLE ROW LEVEL SECURITY;
