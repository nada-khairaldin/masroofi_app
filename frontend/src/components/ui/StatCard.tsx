import * as React from "react";
import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";

export interface StatCardProps {
  title: string;
  value: string;
  secondaryValue?: string;
  icon: LucideIcon;
  iconColorClass?: string;
  iconBgClass?: string;
  badge?: React.ReactNode;
  hint?: string;
  progressPercentage?: number | null;
  progressColorClass?: string;
  className?: string;
}

export function StatCard({
  title,
  value,
  secondaryValue,
  icon: Icon,
  iconColorClass = "text-brand-primary dark:text-foreground",
  iconBgClass = "bg-brand-primary/10 dark:bg-brand-primary/30",
  badge,
  hint,
  progressPercentage,
  progressColorClass = "bg-brand-teal",
  className,
}: StatCardProps) {
  return (
    <div
      className={cn(
        "relative flex flex-col justify-between p-3 sm:p-5 rounded-2xl border border-border bg-surface text-foreground shadow-xs transition-all hover:border-brand-teal/40 overflow-hidden",
        className
      )}
    >
      {/* Top row: Title and Icon */}
      <div className="flex items-center justify-between gap-1.5 sm:gap-3 mb-1.5 sm:mb-3">
        <span className="text-[11px] sm:text-xs font-semibold text-text-secondary truncate">
          {title}
        </span>
        <div
          className={cn(
            "w-7 h-7 sm:w-9 sm:h-9 rounded-lg sm:rounded-xl flex items-center justify-center shrink-0",
            iconBgClass
          )}
        >
          <Icon className={cn("w-3.5 h-3.5 sm:w-4 sm:h-4", iconColorClass)} aria-hidden="true" />
        </div>
      </div>

      {/* Main Value */}
      <div className="space-y-0.5 my-0.5 sm:my-1">
        <div className="flex items-baseline gap-1 sm:gap-2 flex-wrap">
          <span className="text-base sm:text-2xl font-bold tracking-tight text-brand-primary dark:text-foreground truncate max-w-full">
            {value}
          </span>
          {secondaryValue && (
            <span className="text-[10px] sm:text-xs text-text-muted shrink-0 font-medium">
              {secondaryValue}
            </span>
          )}
        </div>
      </div>

      {/* Optional Progress Bar */}
      {typeof progressPercentage === "number" && (
        <div className="my-1.5 sm:my-2.5 space-y-1">
          <div className="w-full bg-surface-muted rounded-full h-1 sm:h-1.5 overflow-hidden">
            <div
              className={cn("h-full rounded-full transition-all duration-500", progressColorClass)}
              style={{ width: `${Math.min(100, Math.max(0, progressPercentage))}%` }}
              role="progressbar"
              aria-valuenow={progressPercentage}
              aria-valuemin={0}
              aria-valuemax={100}
            />
          </div>
        </div>
      )}

      {/* Bottom row: Badge or Contextual Hint */}
      {(badge || hint) && (
        <div className="flex items-center justify-between gap-1.5 pt-1.5 sm:pt-2 text-xs border-t border-border-subtle/80 mt-1">
          {hint && (
            <span className="text-text-muted text-[10px] sm:text-[11px] leading-tight truncate max-w-[130px] sm:max-w-none">
              {hint}
            </span>
          )}
          {badge && <div className="shrink-0 ms-auto scale-90 sm:scale-100 origin-end">{badge}</div>}
        </div>
      )}
    </div>
  );
}
