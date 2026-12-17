"use client";

import React from "react";
import { TrendingDown, Receipt, Calculator, ArrowUpRight } from "lucide-react";
import { StatCard } from "@/components/ui/StatCard";
import { Badge } from "@/components/ui/Badge";
import { formatCurrency } from "@/lib/formatters/formatCurrency";
import type { ReportSummary, ReportComparison } from "../types";
import { useLocale } from "@/features/i18n/localeStore";
import { REPORTS_COPY } from "@/features/i18n/translations/reports";

interface ReportSummaryCardsProps {
  summary: ReportSummary;
  comparison?: ReportComparison;
  currency?: string;
  isLoading?: boolean;
}

export function ReportSummaryCards({
  summary,
  comparison,
  currency,
}: ReportSummaryCardsProps) {
  const { locale } = useLocale();
  const copy = REPORTS_COPY[locale].summaryCards;

  // Determine trend text & variant for comparison badge
  let trendBadge: React.ReactNode = null;

  if (comparison) {
    const isDecreased = comparison.trend === "decrease";
    const isIncreased = comparison.trend === "increase";
    const prefix = comparison.spendingChange > 0 ? "+" : "";

    trendBadge = (
      <Badge
        variant={isDecreased ? "success" : isIncreased ? "danger" : "neutral"}
        size="sm"
        className="text-[10px] py-0 px-1.5"
      >
        {copy.comparedTo(`${prefix}${comparison.percentageChange}`, comparison.previousPeriodLabel)}
      </Badge>
    );
  }

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4">
      {/* Total Spending */}
      <StatCard
        title={copy.totalSpending}
        value={formatCurrency(summary.totalSpending, { currencyCode: currency })}
        icon={TrendingDown}
        badge={trendBadge}
        className="border-brand-primary/20 dark:border-brand-teal/20"
      />

      {/* Transaction Count */}
      <StatCard
        title={copy.transactionsCount}
        value={summary.expenseCount.toLocaleString("en-US")}
        hint={
          comparison
            ? copy.previousTransactionsHint(comparison.previousExpenseCount, comparison.previousPeriodLabel)
            : undefined
        }
        icon={Receipt}
      />

      {/* Average Transaction */}
      <StatCard
        title={copy.averageTransaction}
        value={formatCurrency(summary.averageExpense, { currencyCode: currency })}
        hint={copy.averageHint}
        icon={Calculator}
      />

      {/* Highest Expense */}
      <StatCard
        title={copy.highestExpense}
        value={formatCurrency(summary.maxExpense, { currencyCode: currency })}
        hint={
          summary.minExpense > 0
            ? copy.minExpenseHint(formatCurrency(summary.minExpense, { currencyCode: currency }))
            : copy.withinPeriodHint
        }
        icon={ArrowUpRight}
      />
    </div>
  );
}
