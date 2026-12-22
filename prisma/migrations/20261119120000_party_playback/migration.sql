-- AlterTable
ALTER TABLE "party_rooms" ADD COLUMN     "playbackAt" TIMESTAMPTZ(3),
ADD COLUMN     "playbackPosition" DOUBLE PRECISION,
ADD COLUMN     "playbackState" VARCHAR(10);

