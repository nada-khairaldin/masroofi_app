"use client";

import * as React from "react";
import type { AppDirection, AppLocale } from "./types";

export const DEFAULT_LOCALE: AppLocale = "en";
const STORAGE_KEY = "masroofi_locale";
const LEGACY_LANDING_KEY = "masroofi_landing_locale";
const LOCALE_CHANGE_EVENT = "masroofi:locale-change";

function subscribeLocale(callback: () => void) {
  function handleStorage(e: StorageEvent) {
    if (e.key === STORAGE_KEY || e.key === LEGACY_LANDING_KEY) {
      callback();
    }
  }

  window.addEventListener("storage", handleStorage);
  window.addEventListener(LOCALE_CHANGE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", handleStorage);
    window.removeEventListener(LOCALE_CHANGE_EVENT, callback);
  };
}

export function getLocaleSnapshot(): AppLocale {
  if (typeof window === "undefined") {
    return DEFAULT_LOCALE;
  }
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "ar" || saved === "en") {
      return saved;
    }
    const legacy = window.localStorage.getItem(LEGACY_LANDING_KEY);
    if (legacy === "ar" || legacy === "en") {
      return legacy;
    }
    return DEFAULT_LOCALE;
  } catch {
    return DEFAULT_LOCALE;
  }
}

function getLocaleServerSnapshot(): AppLocale {
  return DEFAULT_LOCALE;
}

export function setAppLocale(nextLocale: AppLocale) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, nextLocale);
    window.localStorage.setItem(LEGACY_LANDING_KEY, nextLocale);
  } catch {
    // Ignore storage failures in restricted browsing contexts
  }
  window.dispatchEvent(new Event(LOCALE_CHANGE_EVENT));
}

/**
 * Shared reactive bilingual locale hook (`en` official default, `ar` RTL)
 * synchronized across landing and all authenticated/auth app routes without hydration mismatches.
 */
export function useLocale() {
  const locale = React.useSyncExternalStore<AppLocale>(
    subscribeLocale,
    getLocaleSnapshot,
    getLocaleServerSnapshot
  );

  const dir: AppDirection = locale === "ar" ? "rtl" : "ltr";
  const isRtl = locale === "ar";
  const dateLocale = locale === "ar" ? "ar-PS" : "en-US";

  const setLocale = React.useCallback((nextLocale: AppLocale) => {
    setAppLocale(nextLocale);
  }, []);

  const toggleLocale = React.useCallback(() => {
    setAppLocale(locale === "ar" ? "en" : "ar");
  }, [locale]);

  return {
    locale,
    dir,
    isRtl,
    dateLocale,
    setLocale,
    toggleLocale,
  };
}

/**
 * Translates system uncategorized category labels when historical snapshots or
 * cached payloads contain Arabic defaults while English is active (and vice versa).
 */
export function localizeCategoryName(
  name: string | null | undefined,
  locale: AppLocale,
  extended = false
): string {
  const trimmed = (name ?? "").trim();
  const isUncategorized =
    !trimmed ||
    trimmed === "غير مصنف" ||
    trimmed === "بدون تصنيف" ||
    trimmed === "بدون تصنيف / أخرى" ||
    trimmed === "Uncategorized" ||
    trimmed === "Uncategorized / Other";

  if (!isUncategorized) {
    return trimmed;
  }

  if (extended) {
    return locale === "ar" ? "بدون تصنيف / أخرى" : "Uncategorized / Other";
  }

  return locale === "ar" ? "غير مصنف" : "Uncategorized";
}

/**
 * Keeps `<html lang>` and `<html dir>` synchronized globally on every route.
 */
export function AppLocaleSync() {
  const { locale, dir } = useLocale();

  React.useEffect(() => {
    const htmlEl = document.documentElement;
    htmlEl.lang = locale;
    htmlEl.dir = dir;
  }, [locale, dir]);

  return null;
}
