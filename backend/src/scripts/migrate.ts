import { prisma } from "../lib/prisma.js";

async function applyMigration() {
  console.log("Applying IdempotencyKey table migration if not exists...");
  await prisma.$executeRawUnsafe(`
    CREATE TABLE IF NOT EXISTS "IdempotencyKey" (
      "id" TEXT NOT NULL,
      "userId" TEXT NOT NULL,
      "key" TEXT NOT NULL,
      "resourceType" TEXT NOT NULL DEFAULT 'expense',
      "resourceId" TEXT NOT NULL,
      "payloadHash" TEXT NOT NULL,
      "response" TEXT NOT NULL,
      "statusCode" INTEGER NOT NULL DEFAULT 201,
      "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
      CONSTRAINT "IdempotencyKey_pkey" PRIMARY KEY ("id")
    );
  `);

  await prisma.$executeRawUnsafe(`
    CREATE UNIQUE INDEX IF NOT EXISTS "IdempotencyKey_userId_key_key" ON "IdempotencyKey"("userId", "key");
  `);

  await prisma.$executeRawUnsafe(`
    CREATE INDEX IF NOT EXISTS "IdempotencyKey_userId_createdAt_idx" ON "IdempotencyKey"("userId", "createdAt");
  `);

  await prisma.$executeRawUnsafe(`
    DO $$
    BEGIN
      IF NOT EXISTS (
        SELECT 1 FROM pg_constraint WHERE conname = 'IdempotencyKey_userId_fkey'
      ) THEN
        ALTER TABLE "IdempotencyKey" ADD CONSTRAINT "IdempotencyKey_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
      END IF;
    END $$;
  `);

  console.log("✓ IdempotencyKey table and indexes verified successfully.");
}

applyMigration()
  .catch((err) => {
    console.error("Migration error:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
