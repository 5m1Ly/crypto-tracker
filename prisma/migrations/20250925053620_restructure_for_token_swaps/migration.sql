/*
  Warnings:

  - You are about to drop the column `amount` on the `trades` table. All the data in the column will be lost.
  - You are about to drop the column `price` on the `trades` table. All the data in the column will be lost.
  - You are about to drop the column `symbol` on the `trades` table. All the data in the column will be lost.
  - You are about to drop the column `total` on the `trades` table. All the data in the column will be lost.
  - You are about to drop the column `type` on the `trades` table. All the data in the column will be lost.
  - Added the required column `inputTokenAbbr` to the `trades` table without a default value. This is not possible if the table is not empty.
  - Added the required column `inputTokenBTC` to the `trades` table without a default value. This is not possible if the table is not empty.
  - Added the required column `inputTokenChain` to the `trades` table without a default value. This is not possible if the table is not empty.
  - Added the required column `inputTokenEUR` to the `trades` table without a default value. This is not possible if the table is not empty.
  - Added the required column `inputTokenShares` to the `trades` table without a default value. This is not possible if the table is not empty.
  - Added the required column `inputTokenUSD` to the `trades` table without a default value. This is not possible if the table is not empty.
  - Added the required column `outputTokenAbbr` to the `trades` table without a default value. This is not possible if the table is not empty.
  - Added the required column `outputTokenBTC` to the `trades` table without a default value. This is not possible if the table is not empty.
  - Added the required column `outputTokenChain` to the `trades` table without a default value. This is not possible if the table is not empty.
  - Added the required column `outputTokenEUR` to the `trades` table without a default value. This is not possible if the table is not empty.
  - Added the required column `outputTokenShares` to the `trades` table without a default value. This is not possible if the table is not empty.
  - Added the required column `outputTokenUSD` to the `trades` table without a default value. This is not possible if the table is not empty.
  - Added the required column `timestamp` to the `trades` table without a default value. This is not possible if the table is not empty.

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
    "exchange" TEXT,
    "fee" REAL,
    "notes" TEXT,
    "timestamp" DATETIME NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);
INSERT INTO "new_trades" ("createdAt", "exchange", "fee", "id", "notes", "updatedAt") SELECT "createdAt", "exchange", "fee", "id", "notes", "updatedAt" FROM "trades";
DROP TABLE "trades";
ALTER TABLE "new_trades" RENAME TO "trades";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
