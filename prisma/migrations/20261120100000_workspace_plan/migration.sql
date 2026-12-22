-- AlterTable
ALTER TABLE "workspaces" ADD COLUMN     "plan" VARCHAR(16) NOT NULL DEFAULT 'free',
ADD COLUMN     "planCycle" VARCHAR(8),
ADD COLUMN     "planEndsAt" TIMESTAMPTZ(3);


-- Copy the current paid plan of every space from its subscription, so the workspace row is correct from now on.
UPDATE "workspaces" w SET "plan" = s."plan", "planCycle" = s."cycle"::text, "planEndsAt" = s."currentPeriodEnd" FROM "subscriptions" s WHERE s."workspaceId" = w."id" AND s."currentPeriodEnd" > now();
