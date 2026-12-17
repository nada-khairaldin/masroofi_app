"use client";

import * as React from "react";
import { Globe } from "lucide-react";
import { useLocale } from "@/features/i18n/localeStore";
import { cn } from "@/lib/utils";

interface LocaleToggleProps {
  className?: string;
}

export function LocaleToggle({ className }: LocaleToggleProps) {
  const { locale, toggleLocale } = useLocale();
  const isAr = locale === "ar";

  return (
    <button
      type="button"
      onClick={toggleLocale}
      aria-label={isAr ? "Switch to English" : "التحويل إلى العربية"}
      title={isAr ? "Switch to English" : "التحويل إلى العربية"}
      className={cn(
        "inline-flex items-center justify-center gap-1.5 h-9 px-2.5 sm:px-3 rounded-xl border border-border bg-surface text-xs font-bold text-text-secondary hover:text-brand-primary dark:hover:text-foreground hover:bg-surface-hover active:scale-95 transition-all cursor-pointer shrink-0",
        className
      )}
    >
      <Globe className="w-3.5 h-3.5 text-brand-teal shrink-0" aria-hidden="true" />
      <span>{isAr ? "EN" : "العربية"}</span>
    </button>
  );
}
