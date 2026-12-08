"use client";

import * as React from "react";
import { LANDING_COPY, type LandingLocale } from "./landingContent";

const STORAGE_KEY = "masroofi_landing_locale";
const LOCALE_CHANGE_EVENT = "masroofi:locale-change";

function subscribeLocale(callback: () => void) {
  function handleStorage(e: StorageEvent) {
    if (e.key === STORAGE_KEY) {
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

function getLocaleSnapshot(): LandingLocale {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return saved === "en" ? "en" : "ar";
  } catch {
    return "ar";
  }
}

function getLocaleServerSnapshot(): LandingLocale {
  return "ar";
}

/**
 * Manages bilingual Arabic (RTL) / English (LTR) state for the landing page
 * without SSR hydration mismatches, syncing `<html lang/dir>` while mounted
 * on `/` and restoring Arabic RTL when navigating to internal app routes.
 */
export function useLandingLocale() {
  const locale = React.useSyncExternalStore<LandingLocale>(
    subscribeLocale,
    getLocaleSnapshot,
    getLocaleServerSnapshot
  );

  const dir: "rtl" | "ltr" = locale === "ar" ? "rtl" : "ltr";

  React.useEffect(() => {
    const htmlEl = document.documentElement;
    htmlEl.lang = locale;
    htmlEl.dir = dir;

    return () => {
      // Restore app-wide Arabic RTL default when navigating into internal routes
      htmlEl.lang = "ar";
      htmlEl.dir = "rtl";
    };
  }, [locale, dir]);

  const setLocale = React.useCallback((nextLocale: LandingLocale) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, nextLocale);
    } catch {
      // Ignore storage failures in restricted browsing contexts
    }
    window.dispatchEvent(new Event(LOCALE_CHANGE_EVENT));
  }, []);

  const toggleLocale = React.useCallback(() => {
    setLocale(locale === "ar" ? "en" : "ar");
  }, [locale, setLocale]);

  return {
    locale,
    dir,
    isRtl: locale === "ar",
    copy: LANDING_COPY[locale],
    setLocale,
    toggleLocale,
  };
}
