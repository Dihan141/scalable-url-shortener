/*
  Warnings:

  - You are about to drop the column `createdAt` on the `urls` table. All the data in the column will be lost.
  - You are about to drop the column `originalUrl` on the `urls` table. All the data in the column will be lost.
  - You are about to drop the column `shortCode` on the `urls` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[short_code]` on the table `urls` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `original_url` to the `urls` table without a default value. This is not possible if the table is not empty.
  - Added the required column `short_code` to the `urls` table without a default value. This is not possible if the table is not empty.

*/
-- DropIndex
DROP INDEX "urls_shortCode_key";

-- AlterTable
ALTER TABLE "urls" DROP COLUMN "createdAt",
DROP COLUMN "originalUrl",
DROP COLUMN "shortCode",
ADD COLUMN     "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "original_url" TEXT NOT NULL,
ADD COLUMN     "short_code" TEXT NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "urls_short_code_key" ON "urls"("short_code");
