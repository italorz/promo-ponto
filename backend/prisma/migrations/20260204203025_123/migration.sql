/*
  Warnings:

  - Added the required column `userCreatedId` to the `Invite` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "UserInCompany" DROP CONSTRAINT "UserInCompany_companyId_fkey";

-- DropForeignKey
ALTER TABLE "UserInCompany" DROP CONSTRAINT "UserInCompany_userId_fkey";

-- AlterTable
ALTER TABLE "Invite" ADD COLUMN     "userCreatedId" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "UserInCompany" ADD COLUMN     "inviteId" TEXT;

-- AddForeignKey
ALTER TABLE "Invite" ADD CONSTRAINT "Invite_userCreatedId_fkey" FOREIGN KEY ("userCreatedId") REFERENCES "User"("id") ON DELETE NO ACTION ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "UserInCompany" ADD CONSTRAINT "UserInCompany_companyId_fkey" FOREIGN KEY ("companyId") REFERENCES "Company"("id") ON DELETE NO ACTION ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "UserInCompany" ADD CONSTRAINT "UserInCompany_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE NO ACTION ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "UserInCompany" ADD CONSTRAINT "UserInCompany_inviteId_fkey" FOREIGN KEY ("inviteId") REFERENCES "Invite"("id") ON DELETE NO ACTION ON UPDATE CASCADE;
