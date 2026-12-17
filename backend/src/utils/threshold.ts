import type { BackendLocale } from "./locale.js";

export type BudgetThresholdStatus =
  | "within_limit"
  | "approaching_limit"
  | "critical"
  | "exceeded"
  | "no_limit";

export type WarningLevel = "normal" | "warning" | "danger" | "none";

export interface ThresholdEvaluation {
  percentage: number | null;
  remaining: number | null;
  status: BudgetThresholdStatus;
  level: WarningLevel;
  color: "green" | "yellow" | "red" | "gray";
  isOverLimit: boolean;
  message?: string | undefined;
}

/**
 * Centralized financial threshold evaluation according to Masroofi rules:
 * - < 85%: Within limit (Green, no warning)
 * - 85% to < 95%: Approaching limit (Yellow, caution)
 * - 95% or more (and < 100%): Critical (Red, prominent warning)
 * - >= 100%: Exceeded (Red, over-limit threshold)
 *
 * Uses unrounded values for comparison; rounded values for display.
 */
export function evaluateThreshold(
  spent: number,
  limit: number | null | undefined,
  entityName?: string,
  currencySymbol = "₪",
  locale: BackendLocale = "en",
): ThresholdEvaluation {
  const targetName = entityName ?? (locale === "ar" ? "الميزانية" : "Budget");

  if (limit === null || limit === undefined || limit <= 0) {
    return {
      percentage: null,
      remaining: null,
      status: "no_limit",
      level: "none",
      color: "gray",
      isOverLimit: false,
    };
  }

  // Exact unrounded percentage for comparison
  const rawPercentage = (spent / limit) * 100;
  const percentage = Math.round(rawPercentage * 10) / 10;
  const remaining = Math.round((limit - spent) * 100) / 100;

  if (rawPercentage >= 100) {
    const exceededAmount = Math.abs(remaining);
    const formattedExceeded = exceededAmount.toLocaleString("en-US", {
      minimumFractionDigits: 2,
    });
    return {
      percentage,
      remaining,
      status: "exceeded",
      level: "danger",
      color: "red",
      isOverLimit: true,
      message:
        locale === "ar"
          ? `تم تجاوز ${targetName} بمقدار ${currencySymbol} ${formattedExceeded}`
          : `${targetName} exceeded by ${currencySymbol} ${formattedExceeded}`,
    };
  }

  if (rawPercentage >= 95) {
    const formattedRemaining = remaining.toLocaleString("en-US", {
      minimumFractionDigits: 2,
    });
    return {
      percentage,
      remaining,
      status: "critical",
      level: "danger",
      color: "red",
      isOverLimit: false,
      message:
        locale === "ar"
          ? `استهلكت ${percentage}% من ${targetName}، والمتبقي ${currencySymbol} ${formattedRemaining} فقط (وضع حرج).`
          : `Used ${percentage}% of ${targetName}, only ${currencySymbol} ${formattedRemaining} left (critical).`,
    };
  }

  if (rawPercentage >= 85) {
    const formattedRemaining = remaining.toLocaleString("en-US", {
      minimumFractionDigits: 2,
    });
    return {
      percentage,
      remaining,
      status: "approaching_limit",
      level: "warning",
      color: "yellow",
      isOverLimit: false,
      message:
        locale === "ar"
          ? `استهلكت ${percentage}% من ${targetName}، والمتبقي ${currencySymbol} ${formattedRemaining} (قريب من السقف).`
          : `Used ${percentage}% of ${targetName}, ${currencySymbol} ${formattedRemaining} remaining (approaching limit).`,
    };
  }

  return {
    percentage,
    remaining,
    status: "within_limit",
    level: "normal",
    color: "green",
    isOverLimit: false,
  };
}
