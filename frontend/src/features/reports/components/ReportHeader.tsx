"use client";

import React from "react";
import { BarChart3, RefreshCw, Calendar, Wallet } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { formatDate } from "@/lib/formatters/formatDate";
import { getCurrencyConfig, defaultCurrency, type CurrencyConfig } from "@/config/currency";
import { useLocale } from "@/features/i18n/localeStore";
import { REPORTS_COPY } from "@/features/i18n/translations/reports";
import type { AppLocale } from "@/features/i18n/types";

function resolveCurrencyConfig(currency?: string, locale: AppLocale = "en"): CurrencyConfig {
  try {
    if (typeof getCurrencyConfig === "function") {
      return getCurrencyConfig(currency, locale);
    }
  } catch {
    // fallback
  }
  return defaultCurrency;
}

interface ReportHeaderProps {
  periodLabel: string;
  startDate?: string;
  endDate?: string;
  currency?: string;
  isLoading?: boolean;
  onRefresh: () => void;
}

export function ReportHeader({
  startDate,
  endDate,
  currency,
  isLoading,
  onRefresh,
}: ReportHeaderProps) {
  const { locale, isRtl } = useLocale();
  const copy = REPORTS_COPY[locale].header;
  const currencyCfg = resolveCurrencyConfig(currency, locale);

  const formattedDateRange =
    startDate && endDate
      ? `${formatDate(startDate)} - ${formatDate(endDate)}`
      : "";

  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-border/60">
      <div className="space-y-1">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-brand-primary/10 dark:bg-brand-teal/20 text-brand-primary dark:text-brand-teal flex items-center justify-center shadow-xs">
            <BarChart3 className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-text-primary tracking-tight">
              {copy.title}
            </h1>
            <p className="text-xs text-text-secondary mt-0.5">
              {copy.subtitle}
            </p>
          </div>
        </div>
      </div>

      <div className="flex items-center flex-wrap gap-2">
        {formattedDateRange && (
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface-muted/60 border border-border text-xs text-text-secondary">
            <Calendar className="w-3.5 h-3.5 text-brand-teal" />
            <span className="font-medium text-text-primary">{formattedDateRange}</span>
          </div>
        )}

        <Badge variant="neutral" size="md" className="gap-1.5">
          <Wallet className="w-3.5 h-3.5 text-brand-primary dark:text-brand-teal" />
          <span>{copy.currencyPrefix} {isRtl ? currencyCfg.nameAr : currencyCfg.nameEn} ({currencyCfg.symbol})</span>
        </Badge>

        <button
          type="button"
          onClick={onRefresh}
          disabled={isLoading}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border bg-surface hover:bg-surface-muted text-xs font-medium text-text-secondary hover:text-text-primary transition-colors disabled:opacity-50 min-h-[36px]"
          title={copy.refreshTitle}
        >
          <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? "animate-spin text-brand-teal" : ""}`} />
          <span>{copy.refresh}</span>
        </button>
      </div>
    </div>
  );
}
