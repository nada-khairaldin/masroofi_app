"use client";

import * as React from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Menu, X, Globe, ArrowLeft, ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Logo } from "@/components/shared/Logo";
import { ThemeToggle } from "@/components/shared/ThemeToggle";
import type { LandingCopy, LandingLocale } from "@/features/landing/landingContent";
import type { User } from "@/features/auth/types";

interface LandingNavbarProps {
  copy: LandingCopy["nav"];
  locale: LandingLocale;
  isRtl: boolean;
  onToggleLocale: () => void;
  isAuthenticated: boolean;
  isAuthLoading: boolean;
  user: User | null;
}

export function LandingNavbar({
  copy,
  isRtl,
  onToggleLocale,
  isAuthenticated,
  isAuthLoading,
  user,
}: LandingNavbarProps) {
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const prefersReduced = useReducedMotion();

  React.useEffect(() => {
    if (!mobileOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
      }
    };
    const mql = window.matchMedia("(min-width: 1024px)");
    const handleMediaChange = (e: MediaQueryListEvent) => {
      if (e.matches) setMobileOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    mql.addEventListener("change", handleMediaChange);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      mql.removeEventListener("change", handleMediaChange);
    };
  }, [mobileOpen]);

  const authHref =
    isAuthenticated && user
      ? user.budgetSetupCompleted
        ? "/dashboard"
        : "/budget-setup"
      : "/register";

  const ctaLabel = isAuthenticated && user ? copy.ctaAuth : copy.ctaGuest;
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;
  const ChevronIcon = isRtl ? ChevronLeft : ChevronRight;

  const navLinks = [
    { href: "#features", label: copy.features },
    { href: "#how-it-works", label: copy.howItWorks },
    { href: "#about", label: copy.about },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-border/80 bg-surface/90 backdrop-blur-md">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 lg:h-20 flex items-center justify-between gap-2 sm:gap-4">
        {/* Brand Logo (anchored cleanly to inline-start edge on 320px viewports) */}
        <Link
          href="/"
          onClick={() => setMobileOpen(false)}
          className="flex items-center shrink-0 rtl:origin-right ltr:origin-left scale-90 sm:scale-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#168A72] rounded-xl transition-transform"
        >
          <Logo variant="horizontal" size="md" />
        </Link>

        {/* Desktop Nav Links (shown cleanly at lg 1024px+ to prevent tablet squeezing) */}
        <nav aria-label="Primary" className="hidden lg:flex items-center gap-7 xl:gap-8">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap px-2 py-1.5 rounded-lg text-[15px] font-semibold text-text-secondary hover:text-[#14253D] dark:hover:text-white transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          {/* Language Switcher */}
          <button
            type="button"
            onClick={onToggleLocale}
            aria-label={copy.switchToLabel}
            title={copy.switchToLabel}
            className="whitespace-nowrap inline-flex items-center justify-center gap-1.5 h-10 px-2.5 sm:px-3.5 rounded-xl border border-border bg-surface text-xs sm:text-sm font-bold text-text-secondary hover:text-[#14253D] dark:hover:text-white hover:bg-surface-hover active:scale-95 transition-all cursor-pointer shrink-0"
          >
            <Globe className="w-4 h-4 text-[#168A72] dark:text-[#1EB995] shrink-0" aria-hidden="true" />
            <span>{copy.languageLabel}</span>
          </button>

          <ThemeToggle className="w-10 h-10 rounded-xl shrink-0" />

          {/* Tablet/Desktop Auth & Primary CTA */}
          {!isAuthLoading && (
            <div className="hidden sm:flex items-center gap-2 shrink-0">
              {!(isAuthenticated && user) && (
                <Link
                  href="/login"
                  className="hidden lg:inline-flex items-center whitespace-nowrap h-10 px-3.5 rounded-xl text-sm font-semibold text-text-secondary hover:text-[#14253D] dark:hover:text-white hover:bg-surface-muted transition-colors"
                >
                  {copy.login}
                </Link>
              )}
              <Link
                href={authHref}
                className="whitespace-nowrap inline-flex items-center gap-2 h-10 px-4 sm:px-5 rounded-full bg-[#168A72] hover:bg-[#137661] text-white text-xs sm:text-sm font-bold shadow-xs transition-all active:scale-[0.98]"
              >
                <span>{ctaLabel}</span>
                <ArrowIcon className="w-4 h-4 shrink-0" aria-hidden="true" />
              </Link>
            </div>
          )}

          {/* Mobile & Tablet Hamburger (< lg) */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? copy.closeMenu : copy.openMenu}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl border border-border bg-surface text-[#14253D] dark:text-foreground hover:bg-surface-hover active:scale-95 transition-all cursor-pointer shrink-0"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* App-Like Mobile/Tablet Popover Sheet (position: absolute so opening causes zero page layout shift) */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              key="mobile-nav-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: prefersReduced ? 0 : 0.18 }}
              onClick={() => setMobileOpen(false)}
              aria-hidden="true"
              className="lg:hidden fixed inset-x-0 top-16 bottom-0 z-40 bg-[#14253D]/30 backdrop-blur-[2px]"
            />

            <motion.div
              key="mobile-nav-panel"
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={{ duration: prefersReduced ? 0 : 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="lg:hidden absolute inset-x-0 top-full z-50 border-t border-b border-border bg-surface shadow-[0_20px_40px_-15px_rgba(20,37,61,0.22)] rounded-b-3xl px-4 sm:px-6 pt-3 pb-5 space-y-3.5"
            >
              <nav aria-label="Mobile Navigation" className="max-w-lg mx-auto flex flex-col gap-1">
                {navLinks.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-between min-h-[46px] px-3.5 py-2.5 rounded-2xl text-[15px] font-semibold text-text-primary hover:bg-surface-muted active:bg-surface-muted/80 transition-colors"
                  >
                    <span>{item.label}</span>
                    <ChevronIcon className="w-4 h-4 text-text-muted shrink-0" aria-hidden="true" />
                  </a>
                ))}
              </nav>

              {!isAuthLoading && (
                <div className="max-w-lg mx-auto pt-3 border-t border-border flex flex-col gap-2.5">
                  <Link
                    href={authHref}
                    onClick={() => setMobileOpen(false)}
                    className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-[#168A72] hover:bg-[#137661] text-white text-sm font-bold shadow-sm active:scale-[0.98] transition-all"
                  >
                    <span>{ctaLabel}</span>
                    <ArrowIcon className="w-4 h-4" aria-hidden="true" />
                  </Link>
                  {!(isAuthenticated && user) && (
                    <Link
                      href="/login"
                      onClick={() => setMobileOpen(false)}
                      className="w-full min-h-[46px] inline-flex items-center justify-center px-5 py-2.5 rounded-2xl border border-border bg-surface-muted/40 text-sm font-semibold text-text-primary hover:bg-surface-muted active:scale-[0.98] transition-all"
                    >
                      {copy.login}
                    </Link>
                  )}
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
