-- CreateSchema
CREATE SCHEMA IF NOT EXISTS "public";

-- CreateEnum
CREATE TYPE "MenuCategory" AS ENUM ('brownies', 'cakes');

-- CreateTable
CREATE TABLE "MenuItem" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "cat" "MenuCategory" NOT NULL,
    "isBlondie" BOOLEAN NOT NULL DEFAULT false,
    "popular" BOOLEAN NOT NULL DEFAULT false,
    "half" DECIMAL(10,2) NOT NULL,
    "full" DECIMAL(10,2) NOT NULL,
    "badge" TEXT,
    "shortDesc" TEXT NOT NULL,
    "about" TEXT NOT NULL,
    "halfLabel" TEXT NOT NULL,
    "fullLabel" TEXT NOT NULL,
    "photo" TEXT,
    "active" BOOLEAN NOT NULL DEFAULT true,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "MenuItem_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "MenuItem_active_sortOrder_idx" ON "MenuItem"("active", "sortOrder");
