import { prisma } from "../lib/prisma.js";
import app from "../app.js";
import type { Server } from "http";

function assert(condition: boolean, message: string) {
  if (!condition) {
    throw new Error(`Assertion failed: ${message}`);
  }
}

interface AuthResponse {
  user: {
    id: string;
    name: string;
    email: string;
  };
  token: string;
}

interface ExpenseResponse {
  id: string;
  amount: number;
  categoryId: string | null;
  categoryName: string;
  categoryIcon: string | null;
  categoryColor: string | null;
  description: string | null;
  date: string;
  expenseDate: string;
  budgetCycleId: string;
  createdAt: string;
  updatedAt: string;
}

async function runIdempotencyTests(baseUrl: string) {
  console.log("\n========================================================");
  console.log("Starting Real Idempotency & Conflict Verification");
  console.log("========================================================\n");

  const timestamp = Date.now();
  const testEmailA = `idemp-user-a-${timestamp}@example.com`;
  const testEmailB = `idemp-user-b-${timestamp}@example.com`;

  try {
    // 1. Register test users
    console.log("1. Registering test user A and user B...");
    const regResA = await fetch(`${baseUrl}/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: "Idempotency Test User A",
        email: testEmailA,
        password: "Password123!",
      }),
    });
    assert(regResA.status === 201, `User A registration failed: ${regResA.status}`);
    const authA = (await regResA.json()) as AuthResponse;
    const tokenA = authA.token;

    const regResB = await fetch(`${baseUrl}/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: "Idempotency Test User B",
        email: testEmailB,
        password: "Password123!",
      }),
    });
    assert(regResB.status === 201, `User B registration failed: ${regResB.status}`);
    const authB = (await regResB.json()) as AuthResponse;
    const tokenB = authB.token;

    // Set up budgets for both users
    for (const token of [tokenA, tokenB]) {
      await fetch(`${baseUrl}/settings/budget-setup`, {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          currency: "ILS",
          budgetRenewalDay: 1,
          defaultBudgetAmount: 10000,
        }),
      });
    }
    console.log("✓ User A and User B registered and configured.");

    // 2. Test create expense with Idempotency-Key
    console.log("\n2. Testing POST /expenses with Idempotency-Key header...");
    const idempotencyKey1 = `key-test-${timestamp}-1`;
    const expensePayload1 = {
      amount: 275.5,
      description: "Idempotent grocery shopping",
      date: "2026-10-24",
    };

    const firstPostRes = await fetch(`${baseUrl}/expenses`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${tokenA}`,
        "Content-Type": "application/json",
        "Idempotency-Key": idempotencyKey1,
      },
      body: JSON.stringify(expensePayload1),
    });

    assert(firstPostRes.status === 201, `Expected 201, got ${firstPostRes.status}`);
    const firstExpense = (await firstPostRes.json()) as ExpenseResponse;
    assert(Boolean(firstExpense.id), "Expense ID missing from response");
    assert(firstExpense.amount === 275.5, `Amount mismatch: ${firstExpense.amount}`);
    console.log(`✓ First create succeeded: Expense ID ${firstExpense.id}`);

    // Verify exactly 1 expense in database for User A
    const countAfterFirst = await prisma.expense.count({ where: { userId: authA.user.id } });
    assert(countAfterFirst === 1, `Expected 1 expense in DB, found ${countAfterFirst}`);

    // 3. Retry same operation with same Idempotency-Key and same payload (simulating client network retry)
    console.log("\n3. Testing retry with identical Idempotency-Key (simulating network timeout)...");
    const retryPostRes = await fetch(`${baseUrl}/expenses`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${tokenA}`,
        "Content-Type": "application/json",
        "Idempotency-Key": idempotencyKey1,
      },
      body: JSON.stringify(expensePayload1),
    });

    assert(retryPostRes.status === 201, `Expected 201 for idempotent retry, got ${retryPostRes.status}`);
    const retryExpense = (await retryPostRes.json()) as ExpenseResponse;
    assert(retryExpense.id === firstExpense.id, `ID mismatch on retry: ${retryExpense.id} vs ${firstExpense.id}`);
    assert(retryExpense.amount === firstExpense.amount, "Amount mismatch on idempotent retry");

    // Verify DB count is STILL 1 (no duplicate record was created)
    const countAfterRetry = await prisma.expense.count({ where: { userId: authA.user.id } });
    assert(countAfterRetry === 1, `Expected still 1 expense in DB, found ${countAfterRetry}`);
    console.log("✓ Idempotent retry returned canonical expense without creating duplicate in DB!");

    // 4. Test reuse of Idempotency-Key with DIFFERENT payload (must be rejected)
    console.log("\n4. Testing reuse of Idempotency-Key with conflicting/incompatible payload...");
    const mismatchPostRes = await fetch(`${baseUrl}/expenses`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${tokenA}`,
        "Content-Type": "application/json",
        "Idempotency-Key": idempotencyKey1,
      },
      body: JSON.stringify({
        amount: 999.0, // Different amount!
        description: "Altered payload with same key",
        date: "2026-10-24",
      }),
    });

    assert(
      mismatchPostRes.status === 409,
      `Expected 409 Conflict for modified payload, got ${mismatchPostRes.status}`
    );
    console.log("✓ Rejected conflicting payload with same idempotency key with 409 Conflict");

    // 5. Test user isolation for idempotency keys (User B with same key should not collide with User A)
    console.log("\n5. Testing user scoping: User B using same key generates their own record...");
    const userBPostRes = await fetch(`${baseUrl}/expenses`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${tokenB}`,
        "Content-Type": "application/json",
        "Idempotency-Key": idempotencyKey1, // Same key string, but User B
      },
      body: JSON.stringify({
        amount: 50.0,
        description: "User B expense",
        date: "2026-10-24",
      }),
    });

    assert(userBPostRes.status === 201, `User B post failed: ${userBPostRes.status}`);
    const userBExpense = (await userBPostRes.json()) as ExpenseResponse;
    assert(userBExpense.id !== firstExpense.id, "User B should get their own distinct expense");
    console.log("✓ Idempotency keys are strictly scoped per authenticated user.");

    // 6. Test Conflict Resolution on updates (Optimistic Concurrency Control)
    console.log("\n6. Testing Conflict Detection on PATCH /expenses/:id...");
    const staleTime = new Date(Date.now() - 60000).toISOString(); // 1 minute ago

    // Update the expense normally first
    const update1Res = await fetch(`${baseUrl}/expenses/${firstExpense.id}`, {
      method: "PATCH",
      headers: {
        Authorization: `Bearer ${tokenA}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        amount: 320.0,
        description: "First server update",
      }),
    });
    assert(update1Res.status === 200, `First update failed: ${update1Res.status}`);
    const updated1 = (await update1Res.json()) as ExpenseResponse;
    assert(updated1.amount === 320.0, "Updated amount mismatch");

    // Now attempt a concurrent update from another client that has a stale expectedUpdatedAt
    const conflictUpdateRes = await fetch(`${baseUrl}/expenses/${firstExpense.id}`, {
      method: "PATCH",
      headers: {
        Authorization: `Bearer ${tokenA}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        amount: 400.0,
        description: "Conflicting offline edit",
        expectedUpdatedAt: staleTime,
      }),
    });

    assert(
      conflictUpdateRes.status === 409,
      `Expected 409 Conflict for stale update, got ${conflictUpdateRes.status}`
    );
    const conflictData = (await conflictUpdateRes.json()) as {
      errors?: Array<{ currentServerExpense?: ExpenseResponse }>;
    };
    assert(
      Boolean(conflictData.errors?.[0]?.currentServerExpense),
      "Conflict error did not return currentServerExpense"
    );
    console.log("✓ Conflict detected and 409 returned with current server state for resolution!");

    console.log("\n========================================================");
    console.log("🎉 ALL IDEMPOTENCY & CONFLICT TESTS PASSED WITH 100% SUCCESS!");
    console.log("========================================================\n");
  } finally {
    // Cleanup
    console.log("Cleaning up test records...");
    await prisma.idempotencyKey.deleteMany({
      where: {
        user: { email: { in: [testEmailA, testEmailB] } },
      },
    });
    await prisma.expense.deleteMany({
      where: {
        user: { email: { in: [testEmailA, testEmailB] } },
      },
    });
    await prisma.budgetCycle.deleteMany({
      where: {
        user: { email: { in: [testEmailA, testEmailB] } },
      },
    });
    await prisma.userSettings.deleteMany({
      where: {
        user: { email: { in: [testEmailA, testEmailB] } },
      },
    });
    await prisma.user.deleteMany({
      where: {
        email: { in: [testEmailA, testEmailB] },
      },
    });
    console.log("✓ Cleanup finished successfully.");
  }
}

async function start() {
  const port = 5099;
  const server: Server = app.listen(port, () => {
    console.log(`Test server running on port ${port}`);
  });

  try {
    await runIdempotencyTests(`http://localhost:${port}`);
  } catch (error) {
    console.error("Test failed with error:", error);
    process.exit(1);
  } finally {
    server.close();
    await prisma.$disconnect();
  }
}

start();
