"use client";

import { usePathname } from "next/navigation";
import { ThemeToggle } from "@/components/shared/ThemeToggle";
import { LocaleToggle } from "@/components/shared/LocaleToggle";
import { Logo } from "@/components/shared/Logo";
import { PlusCircle, LogOut } from "lucide-react";
import Link from "next/link";
import { useAuth } from "@/features/auth/AuthContext";
import { useLocale } from "@/features/i18n/localeStore";
import { COMMON_COPY } from "@/features/i18n/translations/common";

export interface DashboardHeaderProps {
  onOpenAddExpense: () => void;
}

export function DashboardHeader({ onOpenAddExpense }: DashboardHeaderProps) {
  const pathname = usePathname();
  const { user, logout } = useAuth();
  const { locale } = useLocale();
  const t = COMMON_COPY[locale];

  // Find active item
  const activeItem = t.navItems.find((item) => item.href === pathname) ?? t.navItems[0];

  return (
    <header className="sticky top-0 z-20 h-14 sm:h-16 border-b border-border bg-surface/90 backdrop-blur-md px-3 sm:px-6 flex items-center justify-between transition-colors pt-safe">
      {/* Mobile Brand indicator */}
      <div className="flex items-center gap-2 lg:hidden">
        <Link href="/dashboard" className="flex items-center active:scale-95 transition-all">
          <Logo variant="horizontal" size="sm" />
        </Link>
      </div>

      {/* Desktop Page Title & Context */}
      <div className="hidden lg:flex flex-col">
        <h1 className="text-base font-bold text-brand-primary dark:text-foreground leading-tight">
          {activeItem.title}
        </h1>
        {activeItem.description && (
          <p className="text-[11px] text-text-secondary leading-tight mt-0.5">
            {activeItem.description}
          </p>
        )}
      </div>

      {/* Actions: Add Expense, User, Language Quick Toggle, Theme Toggle & Logout */}
      <div className="flex items-center gap-2 sm:gap-2.5 ms-auto">
        <button
          type="button"
          onClick={onOpenAddExpense}
          className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-3.5 h-10 rounded-xl bg-brand-teal text-white text-xs font-bold hover:opacity-95 shadow-xs transition-all active:scale-95 touch-manipulation focus:outline-none focus:ring-2 focus:ring-brand-teal cursor-pointer"
        >
          <PlusCircle className="w-4 h-4" />
          <span className="hidden sm:inline">{t.header.addExpenseDesktop}</span>
          <span className="sm:hidden">{t.header.addExpenseMobile}</span>
        </button>

        {user && (
          <div className="hidden md:flex items-center gap-2 px-3 py-1.5 h-10 rounded-xl bg-surface-muted/60 border border-border text-xs text-brand-primary dark:text-foreground font-semibold">
            <div className="w-6 h-6 rounded-lg bg-brand-primary/10 dark:bg-brand-primary/30 flex items-center justify-center text-brand-primary dark:text-foreground text-[11px] font-bold">
              {user.name.slice(0, 1).toUpperCase()}
            </div>
            <span className="max-w-[120px] truncate">{user.name}</span>
          </div>
        )}

        <LocaleToggle className="inline-flex h-9 sm:h-10 px-2 sm:px-3 rounded-xl" />

        <div className="h-10 flex items-center">
          <ThemeToggle className="w-10 h-10 rounded-xl" />
        </div>

        <button
          type="button"
          onClick={logout}
          className="w-10 h-10 min-w-[40px] min-h-[40px] rounded-xl border border-border text-text-muted hover:text-status-danger hover:border-status-danger/30 hover:bg-status-danger-bg flex items-center justify-center active:scale-95 transition-all touch-manipulation cursor-pointer"
          title={t.header.logout}
          aria-label={t.header.logout}
        >
          <LogOut className="w-4 h-4" />
        </button>
      </div>
    </header>
  );
}
