"use client";

import { Calendar, Check } from "lucide-react";
import { useLocale } from "@/features/i18n/localeStore";
import { DASHBOARD_COPY } from "@/features/i18n/translations/dashboard";
import { cn } from "@/lib/utils";

export interface PeriodSelectorProps {
  currentPeriodId: "current" | "previous";
  onSelectPeriod: (periodId: "current" | "previous") => void;
  currentLabel?: string;
  previousLabel?: string;
  hasPrevious?: boolean;
  className?: string;
}

export function PeriodSelector({
  currentPeriodId,
  onSelectPeriod,
  currentLabel,
  previousLabel,
  hasPrevious = true,
  className,
}: PeriodSelectorProps) {
  const { locale } = useLocale();
  const t = DASHBOARD_COPY[locale].periodSelector;
  const resolvedCurrent = currentLabel ?? t.currentDefault;
  const resolvedPrevious = previousLabel ?? t.previousDefault;

  return (
    <div
      className={cn(
        "flex w-full sm:w-auto items-center p-1 rounded-2xl border border-border bg-surface text-xs shadow-xs",
        className
      )}
      role="group"
      aria-label={t.ariaLabel}
    >
      <button
        type="button"
        onClick={() => onSelectPeriod("current")}
        className={cn(
          "flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-3 py-2 min-h-[44px] rounded-xl font-bold transition-all active:scale-95 touch-manipulation text-[11px] sm:text-xs cursor-pointer",
          currentPeriodId === "current"
            ? "bg-brand-primary text-white shadow-xs dark:bg-brand-teal dark:text-brand-dark"
            : "text-text-secondary hover:text-foreground hover:bg-surface-muted"
        )}
        aria-pressed={currentPeriodId === "current"}
      >
        <Calendar className="w-3.5 h-3.5 shrink-0" />
        <span className="truncate">{resolvedCurrent}</span>
        {currentPeriodId === "current" && <Check className="w-3 h-3 ms-1 shrink-0" />}
      </button>

      {hasPrevious && (
        <button
          type="button"
          onClick={() => onSelectPeriod("previous")}
          className={cn(
            "flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-3 py-2 min-h-[44px] rounded-xl font-bold transition-all active:scale-95 touch-manipulation text-[11px] sm:text-xs cursor-pointer",
            currentPeriodId === "previous"
              ? "bg-brand-primary text-white shadow-xs dark:bg-brand-teal dark:text-brand-dark"
              : "text-text-secondary hover:text-foreground hover:bg-surface-muted"
          )}
          aria-pressed={currentPeriodId === "previous"}
        >
          <Calendar className="w-3.5 h-3.5 shrink-0" />
          <span className="truncate">{resolvedPrevious}</span>
          {currentPeriodId === "previous" && <Check className="w-3 h-3 ms-1 shrink-0" />}
        </button>
      )}
    </div>
  );
}
