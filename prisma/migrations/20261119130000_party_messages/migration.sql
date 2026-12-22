-- CreateTable
CREATE TABLE "party_messages" (
    "id" UUID NOT NULL,
    "workspaceId" INTEGER NOT NULL,
    "senderId" UUID NOT NULL,
    "body" VARCHAR(1000) NOT NULL,
    "createdAt" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "party_messages_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "party_messages_workspaceId_createdAt_idx" ON "party_messages"("workspaceId", "createdAt");

-- AddForeignKey
ALTER TABLE "party_messages" ADD CONSTRAINT "party_messages_workspaceId_fkey" FOREIGN KEY ("workspaceId") REFERENCES "workspaces"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "party_messages" ADD CONSTRAINT "party_messages_senderId_fkey" FOREIGN KEY ("senderId") REFERENCES "user_profiles"("id") ON DELETE CASCADE ON UPDATE CASCADE;



ALTER TABLE "party_messages" ENABLE ROW LEVEL SECURITY;
