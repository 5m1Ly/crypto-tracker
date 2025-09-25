/*
  Warnings:

  - You are about to drop the column `exchange` on the `trades` table. All the data in the column will be lost.
  - You are about to drop the column `fee` on the `trades` table. All the data in the column will be lost.
  - You are about to drop the column `notes` on the `trades` table. All the data in the column will be lost.

*/
-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_trades" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "inputTokenAbbr" TEXT NOT NULL,
    "inputTokenChain" TEXT NOT NULL,
    "inputTokenShares" REAL NOT NULL,
    "inputTokenUSD" REAL NOT NULL,
    "inputTokenEUR" REAL NOT NULL,
    "inputTokenBTC" REAL NOT NULL,
    "outputTokenAbbr" TEXT NOT NULL,
    "outputTokenChain" TEXT NOT NULL,
    "outputTokenShares" REAL NOT NULL,
    "outputTokenUSD" REAL NOT NULL,
    "outputTokenEUR" REAL NOT NULL,
    "outputTokenBTC" REAL NOT NULL,
    "wallet" TEXT,
    "timestamp" DATETIME NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);
INSERT INTO "new_trades" ("createdAt", "id", "inputTokenAbbr", "inputTokenBTC", "inputTokenChain", "inputTokenEUR", "inputTokenShares", "inputTokenUSD", "outputTokenAbbr", "outputTokenBTC", "outputTokenChain", "outputTokenEUR", "outputTokenShares", "outputTokenUSD", "timestamp", "updatedAt") SELECT "createdAt", "id", "inputTokenAbbr", "inputTokenBTC", "inputTokenChain", "inputTokenEUR", "inputTokenShares", "inputTokenUSD", "outputTokenAbbr", "outputTokenBTC", "outputTokenChain", "outputTokenEUR", "outputTokenShares", "outputTokenUSD", "timestamp", "updatedAt" FROM "trades";
DROP TABLE "trades";
ALTER TABLE "new_trades" RENAME TO "trades";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
