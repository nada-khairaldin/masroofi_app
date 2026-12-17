import { getLocaleSnapshot } from "@/features/i18n/localeStore";
import { COMMON_COPY } from "@/features/i18n/translations/common";
import type { AppLocale } from "@/features/i18n/types";

/**
 * Centralized bilingual date formatter (`en-US` official default, `ar-PS` when Arabic is active).
 */
export function formatDate(
  date: Date | string | number,
  options?: Intl.DateTimeFormatOptions,
  localeOverride?: AppLocale
): string {
  const activeLocale = localeOverride ?? getLocaleSnapshot();
  const dateObj =
    typeof date === "string" || typeof date === "number"
      ? new Date(date)
      : date;

  if (Number.isNaN(dateObj.getTime())) {
    return COMMON_COPY[activeLocale].actions.invalidDate;
  }

  const defaultOptions: Intl.DateTimeFormatOptions = {
    year: "numeric",
    month: "short",
    day: "numeric",
  };

  const intlLocale = activeLocale === "ar" ? "ar-PS" : "en-US";

  return new Intl.DateTimeFormat(intlLocale, {
    ...defaultOptions,
    ...options,
  }).format(dateObj);
}

/**
 * Formats a date as YYYY-MM-DD for date inputs.
 */
export function formatDateToISO(date: Date | string): string {
  const d = typeof date === "string" ? new Date(date) : date;

  if (Number.isNaN(d.getTime())) {
    return "";
  }

  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}
