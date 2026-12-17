"use client";

import * as React from "react";
import { formatCurrency } from "@/lib/formatters/formatCurrency";
import { useLocale } from "@/features/i18n/localeStore";
import { EXPENSES_COPY } from "@/features/i18n/translations/expenses";
import { Receipt, Hash, Calculator } from "lucide-react";

export interface ExpensesSummaryCardsProps {
  totalAmount: number;
  totalTransactions: number;
}

export function ExpensesSummaryCards({
  totalAmount,
  totalTransactions,
}: ExpensesSummaryCardsProps) {
  const { locale } = useLocale();
  const t = EXPENSES_COPY[locale].summary;

  const averageTransaction =
    totalTransactions > 0 ? totalAmount / totalTransactions : 0;

  return (
    <div className="grid grid-cols-3 gap-2 sm:gap-3.5">
      <div className="p-2.5 sm:p-4 rounded-2xl border border-border bg-surface flex flex-col min-[480px]:flex-row min-[480px]:items-center gap-2 sm:gap-3.5 shadow-xs overflow-hidden">
        <div className="w-7 h-7 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl bg-brand-teal/10 text-brand-teal flex items-center justify-center shrink-0">
          <Receipt className="w-3.5 h-3.5 sm:w-5 sm:h-5" />
        </div>
        <div className="min-w-0">
          <p className="text-[10px] sm:text-[11px] font-semibold text-text-muted truncate">
            {t.totalSpending}
          </p>
          <p className="text-xs sm:text-base md:text-lg font-black text-brand-primary dark:text-foreground truncate">
            {formatCurrency(totalAmount)}
          </p>
        </div>
      </div>

      <div className="p-2.5 sm:p-4 rounded-2xl border border-border bg-surface flex flex-col min-[480px]:flex-row min-[480px]:items-center gap-2 sm:gap-3.5 shadow-xs overflow-hidden">
        <div className="w-7 h-7 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl bg-brand-gold/10 text-brand-gold flex items-center justify-center shrink-0">
          <Hash className="w-3.5 h-3.5 sm:w-5 sm:h-5" />
        </div>
        <div className="min-w-0">
          <p className="text-[10px] sm:text-[11px] font-semibold text-text-muted truncate">
            {t.transactionsCount}
          </p>
          <p className="text-xs sm:text-base md:text-lg font-black text-brand-primary dark:text-foreground truncate">
            {totalTransactions}{" "}
            <span className="text-[9px] sm:text-xs font-normal text-text-muted">
              {t.transactionsUnit}
            </span>
          </p>
        </div>
      </div>

      <div className="p-2.5 sm:p-4 rounded-2xl border border-border bg-surface flex flex-col min-[480px]:flex-row min-[480px]:items-center gap-2 sm:gap-3.5 shadow-xs overflow-hidden">
        <div className="w-7 h-7 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl bg-blue-500/10 text-blue-500 flex items-center justify-center shrink-0">
          <Calculator className="w-3.5 h-3.5 sm:w-5 sm:h-5" />
        </div>
        <div className="min-w-0">
          <p className="text-[10px] sm:text-[11px] font-semibold text-text-muted truncate">
            {t.averageExpense}
          </p>
          <p className="text-xs sm:text-base md:text-lg font-black text-brand-primary dark:text-foreground truncate">
            {formatCurrency(averageTransaction)}
          </p>
        </div>
      </div>
    </div>
  );
}
