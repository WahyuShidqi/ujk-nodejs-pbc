/*
  Warnings:

  - You are about to drop the column `createdAt` on the `datasiswa` table. All the data in the column will be lost.
  - Added the required column `tanggal_lahir` to the `datasiswa` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `datasiswa` DROP COLUMN `createdAt`,
    ADD COLUMN `tanggal_lahir` VARCHAR(191) NOT NULL;
