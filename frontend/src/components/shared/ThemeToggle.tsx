"use client";

import * as React from "react";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
import { useLocale } from "@/features/i18n/localeStore";
import { COMMON_COPY } from "@/features/i18n/translations/common";
import { cn } from "@/lib/utils";

interface ThemeToggleProps {
  className?: string;
}

export function ThemeToggle({ className }: ThemeToggleProps) {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const { locale } = useLocale();
  const t = COMMON_COPY[locale].theme;
  const mounted = React.useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );

  if (!mounted) {
    return (
      <div className={cn("w-9 h-9 rounded-lg border border-border bg-surface animate-pulse", className)} />
    );
  }

  const isDark = resolvedTheme === "dark" || theme === "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className={cn(
        "relative flex items-center justify-center w-9 h-9 rounded-lg border border-border bg-surface text-text-secondary hover:text-text-primary hover:bg-surface-hover focus:outline-none focus:ring-2 focus:ring-brand-teal transition-all cursor-pointer",
        className
      )}
      aria-label={isDark ? t.toLight : t.toDark}
      title={isDark ? t.toLight : t.toDark}
    >
      {isDark ? (
        <Sun className="w-4 h-4 text-brand-gold transition-transform duration-200" />
      ) : (
        <Moon className="w-4 h-4 text-brand-primary transition-transform duration-200" />
      )}
    </button>
  );
}
