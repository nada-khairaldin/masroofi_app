"use client";

import * as React from "react";
import type { Expense } from "../types";
import { formatCurrency } from "@/lib/formatters/formatCurrency";
import { formatDate } from "@/lib/formatters/formatDate";
import { localizeCategoryName, useLocale } from "@/features/i18n/localeStore";
import { EXPENSES_COPY } from "@/features/i18n/translations/expenses";
import { CategoryIcon } from "@/features/categories/components/CategoryIcon";
import { Edit2, Trash2, Calendar } from "lucide-react";

export interface ExpenseCardProps {
  expense: Expense;
  onEdit: (expense: Expense) => void;
  onDelete: (expense: Expense) => void;
}

export function ExpenseCard({ expense, onEdit, onDelete }: ExpenseCardProps) {
  const { locale } = useLocale();
  const t = EXPENSES_COPY[locale].card;

  const localizedCategoryName = localizeCategoryName(expense.categoryName, locale);

  return (
    <div className="group relative flex items-center justify-between p-3 sm:p-4 rounded-2xl border border-border bg-surface hover:border-brand-teal/40 dark:hover:border-brand-teal/30 hover:shadow-xs transition-all gap-2.5 sm:gap-4">
      {/* Start: Category icon + details */}
      <div className="flex items-center gap-2.5 sm:gap-3.5 min-w-0 flex-1">
        <CategoryIcon
          iconName={expense.categoryIcon || "Receipt"}
          color={expense.categoryColor || "#16856B"}
          size="sm"
          className="sm:w-10 sm:h-10 shrink-0"
        />

        <div className="min-w-0 flex-1 space-y-0.5">
          <p className="text-xs sm:text-sm font-bold text-text-primary truncate">
            {expense.description || localizedCategoryName}
          </p>

          <div className="flex items-center gap-1.5 sm:gap-2 text-[10px] sm:text-[11px] text-text-muted flex-wrap">
            <span
              className="inline-flex items-center font-semibold px-1.5 py-0.2 rounded-md"
              style={{
                backgroundColor: `${expense.categoryColor || "#16856B"}15`,
                color: expense.categoryColor || "#16856B",
              }}
            >
              {localizedCategoryName}
            </span>

            <span>•</span>

            <span className="inline-flex items-center gap-1 text-text-muted">
              <Calendar className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-text-muted/70" />
              <span>{formatDate(expense.expenseDate || expense.date, undefined, locale)}</span>
            </span>
          </div>
        </div>
      </div>

      {/* End: Amount + Actions */}
      <div className="flex items-center gap-2 sm:gap-3 shrink-0">
        <div className="text-end">
          <span className="text-sm sm:text-lg font-black text-brand-primary dark:text-foreground tracking-tight">
            {formatCurrency(expense.amount)}
          </span>
        </div>

        <div className="flex items-center gap-0.5 sm:gap-1">
          <button
            type="button"
            onClick={() => onEdit(expense)}
            aria-label={t.editAria(localizedCategoryName)}
            className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl text-text-muted hover:text-brand-teal hover:bg-brand-teal/10 active:scale-95 transition-all flex items-center justify-center touch-manipulation focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal cursor-pointer"
            title={t.editTitle}
          >
            <Edit2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </button>

          <button
            type="button"
            onClick={() => onDelete(expense)}
            aria-label={t.deleteAria(localizedCategoryName)}
            className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl text-text-muted hover:text-status-danger hover:bg-status-danger-bg active:scale-95 transition-all flex items-center justify-center touch-manipulation focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-status-danger cursor-pointer"
            title={t.deleteTitle}
          >
            <Trash2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
