/*
  Warnings:

  - A unique constraint covering the columns `[short_url]` on the table `urls` will be added. If there are existing duplicate values, this will fail.
  - Made the column `short_url` on table `urls` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "urls" ALTER COLUMN "short_url" SET NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "urls_short_url_key" ON "urls"("short_url");
