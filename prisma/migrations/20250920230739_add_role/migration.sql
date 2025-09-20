/*
  Warnings:

  - You are about to drop the column `token` on the `Guest` table. All the data in the column will be lost.

*/
-- CreateEnum
CREATE TYPE "public"."Role" AS ENUM ('USER', 'ADMIN');

-- DropIndex
DROP INDEX "public"."Event_ownerId_idx";

-- AlterTable
ALTER TABLE "public"."Guest" DROP COLUMN "token";

-- AlterTable
ALTER TABLE "public"."User" ADD COLUMN     "role" "public"."Role" NOT NULL DEFAULT 'USER';
