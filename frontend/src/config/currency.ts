import type { AppLocale } from "@/features/i18n/types";

export interface CurrencyConfig {
  code: string;
  symbol: string;
  symbolAr: string;
  symbolEn: string;
  nameAr: string;
  nameEn: string;
  locale: string;
  symbolPosition: "start" | "end";
  fractionDigits: number;
}

export const SUPPORTED_CURRENCIES: Record<string, CurrencyConfig> = {
  ILS: {
    code: "ILS",
    symbol: "₪",
    symbolAr: "₪",
    symbolEn: "₪",
    nameAr: "شيكل إسرائيلي جديد",
    nameEn: "Israeli New Shekel",
    locale: "ar-IL",
    symbolPosition: "start",
    fractionDigits: 2,
  },
  USD: {
    code: "USD",
    symbol: "$",
    symbolAr: "$",
    symbolEn: "$",
    nameAr: "دولار أمريكي",
    nameEn: "US Dollar",
    locale: "en-US",
    symbolPosition: "start",
    fractionDigits: 2,
  },
  JOD: {
    code: "JOD",
    symbol: "JD",
    symbolAr: "د.أ",
    symbolEn: "JD",
    nameAr: "دينار أردني",
    nameEn: "Jordanian Dinar",
    locale: "ar-JO",
    symbolPosition: "end",
    fractionDigits: 3,
  },
  EUR: {
    code: "EUR",
    symbol: "€",
    symbolAr: "€",
    symbolEn: "€",
    nameAr: "يورو",
    nameEn: "Euro",
    locale: "de-DE",
    symbolPosition: "start",
    fractionDigits: 2,
  },
};

export const defaultCurrency: CurrencyConfig = {
  code: "ILS",
  symbol: "₪",
  symbolAr: "₪",
  symbolEn: "₪",
  nameAr: "شيكل إسرائيلي جديد",
  nameEn: "Israeli New Shekel",
  locale: "ar-IL",
  symbolPosition: "start",
  fractionDigits: 2,
};

export function getCurrencyConfig(code?: string | null, locale: AppLocale = "en"): CurrencyConfig {
  if (!code) {
    return {
      ...defaultCurrency,
      symbol: locale === "ar" ? defaultCurrency.symbolAr : defaultCurrency.symbolEn,
    };
  }
  const upper = String(code).toUpperCase().trim();
  const base = SUPPORTED_CURRENCIES[upper] || defaultCurrency;
  return {
    ...base,
    symbol: locale === "ar" ? base.symbolAr : base.symbolEn,
  };
}

export function getCurrencySymbol(code?: string | null, locale: AppLocale = "en"): string {
  return getCurrencyConfig(code, locale).symbol;
}

const currencyModule = {
  defaultCurrency,
  SUPPORTED_CURRENCIES,
  getCurrencyConfig,
};

export default currencyModule;
