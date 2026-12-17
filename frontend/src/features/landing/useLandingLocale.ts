"use client";

import { useLocale } from "@/features/i18n/localeStore";
import { LANDING_COPY, type LandingLocale } from "./landingContent";

export type { LandingLocale };

/**
 * Landing page locale wrapper backed by the global `useLocale()` store
 * so language selections on `/` persist seamlessly across the entire app.
 */
export function useLandingLocale() {
  const { locale, dir, isRtl, setLocale, toggleLocale } = useLocale();

  return {
    locale,
    dir,
    isRtl,
    copy: LANDING_COPY[locale],
    setLocale,
    toggleLocale,
  };
}
