-- CreateTable
CREATE TABLE "party_calls" (
    "id" UUID NOT NULL,
    "workspaceId" INTEGER NOT NULL,
    "callerId" UUID NOT NULL,
    "createdAt" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "endedAt" TIMESTAMPTZ(3),

    CONSTRAINT "party_calls_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "party_calls_workspaceId_createdAt_idx" ON "party_calls"("workspaceId", "createdAt");

-- AddForeignKey
ALTER TABLE "party_calls" ADD CONSTRAINT "party_calls_workspaceId_fkey" FOREIGN KEY ("workspaceId") REFERENCES "workspaces"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "party_calls" ADD CONSTRAINT "party_calls_callerId_fkey" FOREIGN KEY ("callerId") REFERENCES "user_profiles"("id") ON DELETE CASCADE ON UPDATE CASCADE;



ALTER TABLE "party_calls" ENABLE ROW LEVEL SECURITY;
