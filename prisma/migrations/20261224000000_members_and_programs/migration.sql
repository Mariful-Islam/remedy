-- CreateEnum
CREATE TYPE "MemberRole" AS ENUM ('PARTICIPANT', 'AUTHOR');

-- AlterTable
ALTER TABLE "Category" ADD COLUMN     "descriptionBn" TEXT NOT NULL DEFAULT '',
ADD COLUMN     "nameBn" TEXT NOT NULL DEFAULT '';

-- AlterTable
ALTER TABLE "Post" ADD COLUMN     "bodyBn" TEXT NOT NULL DEFAULT '',
ADD COLUMN     "excerptBn" TEXT NOT NULL DEFAULT '',
ADD COLUMN     "memberId" TEXT,
ADD COLUMN     "titleBn" TEXT NOT NULL DEFAULT '';

-- CreateTable
CREATE TABLE "Member" (
    "id" TEXT NOT NULL,
    "username" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "passwordHash" TEXT NOT NULL,
    "role" "MemberRole" NOT NULL,

    CONSTRAINT "Member_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "MemberSession" (
    "tokenHash" TEXT NOT NULL,
    "memberId" TEXT NOT NULL,
    "expiresAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "MemberSession_pkey" PRIMARY KEY ("tokenHash")
);

-- CreateTable
CREATE TABLE "Program" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "titleBn" TEXT NOT NULL DEFAULT '',
    "description" TEXT NOT NULL,
    "descriptionBn" TEXT NOT NULL DEFAULT '',
    "kind" TEXT NOT NULL,
    "published" BOOLEAN NOT NULL DEFAULT false,
    "steps" JSONB NOT NULL,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Program_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "StepCompletion" (
    "memberId" TEXT NOT NULL,
    "programId" TEXT NOT NULL,
    "stepId" TEXT NOT NULL,

    CONSTRAINT "StepCompletion_pkey" PRIMARY KEY ("memberId","programId","stepId")
);

-- CreateIndex
CREATE UNIQUE INDEX "Member_username_key" ON "Member"("username");

-- CreateIndex
CREATE INDEX "MemberSession_expiresAt_idx" ON "MemberSession"("expiresAt");

-- CreateIndex
CREATE INDEX "StepCompletion_programId_idx" ON "StepCompletion"("programId");

-- AddForeignKey
ALTER TABLE "Post" ADD CONSTRAINT "Post_memberId_fkey" FOREIGN KEY ("memberId") REFERENCES "Member"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "MemberSession" ADD CONSTRAINT "MemberSession_memberId_fkey" FOREIGN KEY ("memberId") REFERENCES "Member"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "StepCompletion" ADD CONSTRAINT "StepCompletion_memberId_fkey" FOREIGN KEY ("memberId") REFERENCES "Member"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "StepCompletion" ADD CONSTRAINT "StepCompletion_programId_fkey" FOREIGN KEY ("programId") REFERENCES "Program"("id") ON DELETE CASCADE ON UPDATE CASCADE;

