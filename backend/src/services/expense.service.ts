import crypto from "crypto";
import { prisma } from "../lib/prisma.js";
import { AppError } from "../errors/app-error.js";
import { resolveBudgetCycle, toUTCDateOnly } from "./budget-cycle.service.js";
import type {
  CreateExpenseInput,
  UpdateExpenseInput,
  ExpenseFilters,
} from "../schemas/expense.schema.js";
import type { Prisma } from "../../generated/prisma/client.js";
import { type BackendLocale, localizeUncategorizedName } from "../utils/locale.js";

export interface FormattedExpense {
  id: string;
  amount: number;
  categoryId: string | null;
  categoryName: string;
  categoryIcon: string | null;
  categoryColor: string | null;
  description: string | null;
  date: Date;
  expenseDate: Date;
  budgetCycleId: string;
  createdAt: Date;
  updatedAt: Date;
}

function formatExpense(
  expense: {
    id: string;
    amount: Prisma.Decimal;
    categoryId: string | null;
    categoryNameSnapshot: string;
    description: string | null;
    expenseDate: Date;
    budgetCycleId: string;
    createdAt: Date;
    updatedAt: Date;
    category?: {
      id: string;
      name: string;
      icon: string | null;
      color: string | null;
    } | null;
  },
  locale?: BackendLocale,
): FormattedExpense {
  const rawCategoryName = expense.category?.name ?? expense.categoryNameSnapshot;
  return {
    id: expense.id,
    amount: Number(expense.amount),
    categoryId: expense.categoryId,
    categoryName: locale
      ? localizeUncategorizedName(rawCategoryName, locale)
      : rawCategoryName,
    categoryIcon: expense.category?.icon ?? null,
    categoryColor: expense.category?.color ?? null,
    description: expense.description,
    date: expense.expenseDate,
    expenseDate: expense.expenseDate,
    budgetCycleId: expense.budgetCycleId,
    createdAt: expense.createdAt,
    updatedAt: expense.updatedAt,
  };
}

export async function fetchExpenses(
  userId: string,
  filters: ExpenseFilters,
  locale?: BackendLocale,
) {
  let categoryCondition: Prisma.ExpenseWhereInput = {};
  if (filters.categoryId === "none" || filters.categoryId === "uncategorized") {
    categoryCondition = { categoryId: null };
  } else if (filters.categoryId) {
    categoryCondition = { categoryId: filters.categoryId };
  }

  const where: Prisma.ExpenseWhereInput = {
    userId,
    ...categoryCondition,
    ...(filters.budgetCycleId ? { budgetCycleId: filters.budgetCycleId } : {}),
    ...((filters.startDate || filters.endDate)
      ? {
          expenseDate: {
            ...(filters.startDate ? { gte: filters.startDate } : {}),
            ...(filters.endDate ? { lte: filters.endDate } : {}),
          },
        }
      : {}),
    ...((filters.minAmount !== undefined || filters.maxAmount !== undefined)
      ? {
          amount: {
            ...(filters.minAmount !== undefined ? { gte: filters.minAmount } : {}),
            ...(filters.maxAmount !== undefined ? { lte: filters.maxAmount } : {}),
          },
        }
      : {}),
  };

  const sortBy = filters.sortBy === "amount" ? "amount" : "expenseDate";
  const order = filters.order ?? "desc";

  const total = await prisma.expense.count({ where });

  const totalAmountAgg = await prisma.expense.aggregate({
    where,
    _sum: { amount: true },
  });
  const totalAmount = totalAmountAgg._sum.amount ? Number(totalAmountAgg._sum.amount) : 0;

  const page = filters.page;
  const limit = filters.limit;
  const skip = (page - 1) * limit;

  const rawExpenses = await prisma.expense.findMany({
    where,
    include: {
      category: {
        select: {
          id: true,
          name: true,
          icon: true,
          color: true,
        },
      },
    },
    orderBy: {
      [sortBy]: order,
    },
    skip,
    take: limit,
  });

  return {
    data: rawExpenses.map((e) => formatExpense(e, locale)),
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    },
    totalAmount,
  };
}

export async function fetchExpenseById(
  userId: string,
  id: string,
  locale?: BackendLocale,
): Promise<FormattedExpense | null> {
  const expense = await prisma.expense.findFirst({
    where: {
      id,
      userId,
    },
    include: {
      category: {
        select: {
          id: true,
          name: true,
          icon: true,
          color: true,
        },
      },
    },
  });

  return expense ? formatExpense(expense, locale) : null;
}

export async function addExpense(
  userId: string,
  input: CreateExpenseInput,
  idempotencyKey?: string,
  locale?: BackendLocale,
): Promise<FormattedExpense> {
  const normalizedKey = idempotencyKey?.trim() || input.idempotencyKey?.trim() || null;

  if (normalizedKey) {
    const existingKeyRecord = await prisma.idempotencyKey.findUnique({
      where: {
        userId_key: {
          userId,
          key: normalizedKey,
        },
      },
    });

    const canonicalDate =
      input.date instanceof Date
        ? input.date.toISOString().slice(0, 10)
        : String(input.date).slice(0, 10);

    const canonicalPayload = JSON.stringify({
      amount: Number(input.amount),
      categoryId: input.categoryId || null,
      description: input.description?.trim() || null,
      date: canonicalDate,
    });
    const payloadHash = crypto.createHash("sha256").update(canonicalPayload).digest("hex");

    if (existingKeyRecord) {
      if (existingKeyRecord.payloadHash === payloadHash) {
        return JSON.parse(existingKeyRecord.response) as FormattedExpense;
      }
      throw new AppError(409, "Idempotency key already used with different payload");
    }

    let categoryNameSnapshot = "غير مصنف";
    let validCategoryId: string | null = null;

    if (input.categoryId) {
      const category = await prisma.category.findFirst({
        where: {
          id: input.categoryId,
          userId,
        },
      });

      if (!category) {
        throw new AppError(400, "Category not found or does not belong to user");
      }

      categoryNameSnapshot = category.name;
      validCategoryId = category.id;
    }

    const expenseDate = toUTCDateOnly(input.date);
    const budgetCycle = await resolveBudgetCycle(userId, expenseDate);

    const expense = await prisma.$transaction(async (tx) => {
      const created = await tx.expense.create({
        data: {
          userId,
          budgetCycleId: budgetCycle.id,
          categoryId: validCategoryId,
          categoryNameSnapshot,
          description: input.description ?? null,
          amount: input.amount,
          expenseDate,
        },
        include: {
          category: {
            select: {
              id: true,
              name: true,
              icon: true,
              color: true,
            },
          },
        },
      });

      const formatted = formatExpense(created, locale);

      await tx.idempotencyKey.create({
        data: {
          userId,
          key: normalizedKey,
          resourceType: "expense",
          resourceId: created.id,
          payloadHash,
          response: JSON.stringify(formatted),
          statusCode: 201,
        },
      });

      return formatted;
    });

    return expense;
  }

  let categoryNameSnapshot = "غير مصنف";
  let validCategoryId: string | null = null;

  if (input.categoryId) {
    const category = await prisma.category.findFirst({
      where: {
        id: input.categoryId,
        userId,
      },
    });

    if (!category) {
      throw new AppError(400, "Category not found or does not belong to user");
    }

    categoryNameSnapshot = category.name;
    validCategoryId = category.id;
  }

  const expenseDate = toUTCDateOnly(input.date);
  const budgetCycle = await resolveBudgetCycle(userId, expenseDate);

  const expense = await prisma.expense.create({
    data: {
      userId,
      budgetCycleId: budgetCycle.id,
      categoryId: validCategoryId,
      categoryNameSnapshot,
      description: input.description ?? null,
      amount: input.amount,
      expenseDate,
    },
    include: {
      category: {
        select: {
          id: true,
          name: true,
          icon: true,
          color: true,
        },
      },
    },
  });

  return formatExpense(expense, locale);
}

export async function updateExpense(
  userId: string,
  id: string,
  input: UpdateExpenseInput,
  locale?: BackendLocale,
): Promise<FormattedExpense | null> {
  const existing = await prisma.expense.findFirst({
    where: {
      id,
      userId,
    },
    include: {
      category: {
        select: {
          id: true,
          name: true,
          icon: true,
          color: true,
        },
      },
    },
  });

  if (!existing) {
    return null;
  }

  if (input.expectedUpdatedAt) {
    const clientExpectedTime = new Date(input.expectedUpdatedAt).getTime();
    const serverCurrentTime = existing.updatedAt.getTime();
    if (serverCurrentTime > clientExpectedTime) {
      throw new AppError(409, "Conflict: Expense was modified by another session", [
        {
          currentServerExpense: formatExpense(existing),
        },
      ]);
    }
  }

  let updatedCategoryId: string | null | undefined = undefined;
  let updatedCategoryNameSnapshot: string | undefined = undefined;

  if (input.categoryId !== undefined) {
    if (input.categoryId === null) {
      updatedCategoryId = null;
      updatedCategoryNameSnapshot = "غير مصنف";
    } else {
      const category = await prisma.category.findFirst({
        where: {
          id: input.categoryId,
          userId,
        },
      });

      if (!category) {
        throw new AppError(400, "Category not found or does not belong to user");
      }

      updatedCategoryId = category.id;
      updatedCategoryNameSnapshot = category.name;
    }
  }

  let updatedExpenseDate: Date | undefined = undefined;
  let updatedBudgetCycleId: string | undefined = undefined;

  const newDate = input.expenseDate ?? input.date;
  if (newDate) {
    const dateOnly = toUTCDateOnly(newDate);
    updatedExpenseDate = dateOnly;
    const cycle = await resolveBudgetCycle(userId, dateOnly);
    updatedBudgetCycleId = cycle.id;
  }

  const updated = await prisma.expense.update({
    where: { id },
    data: {
      ...(input.amount !== undefined ? { amount: input.amount } : {}),
      ...(input.description !== undefined ? { description: input.description } : {}),
      ...(updatedCategoryId !== undefined ? { categoryId: updatedCategoryId } : {}),
      ...(updatedCategoryNameSnapshot !== undefined
        ? { categoryNameSnapshot: updatedCategoryNameSnapshot }
        : {}),
      ...(updatedExpenseDate ? { expenseDate: updatedExpenseDate } : {}),
      ...(updatedBudgetCycleId ? { budgetCycleId: updatedBudgetCycleId } : {}),
    },
    include: {
      category: {
        select: {
          id: true,
          name: true,
          icon: true,
          color: true,
        },
      },
    },
  });

  return formatExpense(updated, locale);
}

export async function removeExpense(
  userId: string,
  id: string,
): Promise<boolean> {
  const existing = await prisma.expense.findFirst({
    where: {
      id,
      userId,
    },
  });

  if (!existing) {
    return false;
  }

  await prisma.expense.delete({
    where: { id },
  });

  return true;
}