"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { useTheme } from "next-themes";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import {
  Home,
  BarChart3,
  Receipt,
  FolderTree,
  Settings,
  Search,
  Wallet,
  PiggyBank,
  Eye,
  X,
  ChevronLeft,
  ChevronRight,
  ArrowLeft,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";
import type { LandingCopy, LandingLocale } from "@/features/landing/landingContent";
import { useIntro } from "@/components/intro/IntroContext";
import { GoldCoin3D } from "./GoldCoin3D";
import { HeroBotanicalBranch } from "./BotanicalAccents";
import { cn } from "@/lib/utils";

interface HeroDashboardPreviewProps {
  copy: LandingCopy["heroPreview"];
  floatingAlertTitle: string;
  floatingAlertSub: string;
  locale: LandingLocale;
  dir: "rtl" | "ltr";
  primaryHref?: string;
  primaryLabel?: string;
}

function useIsMounted() {
  return React.useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
}

function useIsSmallViewport() {
  return React.useSyncExternalStore(
    (onStoreChange) => {
      if (typeof window === "undefined") return () => {};
      const mql = window.matchMedia("(max-width: 639px)");
      mql.addEventListener("change", onStoreChange);
      return () => mql.removeEventListener("change", onStoreChange);
    },
    () => typeof window !== "undefined" && window.matchMedia("(max-width: 639px)").matches,
    () => false
  );
}

function PreviewTooltip({
  active,
  payload,
  label,
  symbol,
}: {
  active?: boolean;
  payload?: Array<{ value: number }>;
  label?: string;
  symbol: string;
}) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-xl border border-border bg-surface px-2.5 py-1.5 shadow-lg text-[11px]">
      <p className="font-semibold text-text-primary">{label}</p>
      <p className="font-bold text-[#168A72] dark:text-[#1EB995] tabular-nums">
        {symbol} {payload[0].value.toLocaleString("en-US")}
      </p>
    </div>
  );
}

export function HeroDashboardPreview({
  copy,
  floatingAlertTitle,
  floatingAlertSub,
  locale,
  dir,
  primaryHref = "/register",
  primaryLabel,
}: HeroDashboardPreviewProps) {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const [sheetOpen, setSheetOpen] = React.useState(false);
  const mounted = useIsMounted();
  const isSmallViewport = useIsSmallViewport();
  const isInView = useInView(containerRef, { once: true, amount: 0.25 });
  const { shouldPlayIntro } = useIntro();
  const prefersReduced = useReducedMotion();
  const { resolvedTheme } = useTheme();
  const isDark = mounted && resolvedTheme === "dark";

  React.useEffect(() => {
    if (!sheetOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSheetOpen(false);
    };
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [sheetOpen]);

  // Trigger chart fill animations right when the intro reveals the Hero and section is in view
  const chartsReady = mounted && isInView && !shouldPlayIntro;
  const tabletChartsReady = chartsReady && !isSmallViewport;

  const isRtl = dir === "rtl";
  const ChevronIcon = isRtl ? ChevronLeft : ChevronRight;
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  const barColor = isDark ? "#1EB995" : "#168A72";
  const barAltColor = isDark ? "#148069" : "#2AA68D";
  const gridColor = isDark ? "#23354E" : "#E6ECEA";
  const axisColor = isDark ? "#94A3B8" : "#5A6A80";

  const budgetValue = locale === "ar" ? `8,500 ${copy.currencySymbol}` : `${copy.currencySymbol}2,400`;
  const spentValue = locale === "ar" ? `5,120 ${copy.currencySymbol}` : `${copy.currencySymbol}1,450`;
  const remainingValue = locale === "ar" ? `3,380 ${copy.currencySymbol}` : `${copy.currencySymbol}950`;
  const maxBarAmount = Math.max(...copy.chartData.map((d) => d.amount), 1);

  const donutData = copy.categories.map((c) => ({
    name: c.name,
    value: c.spent,
    color: c.color,
  }));

  return (
    <div
      ref={containerRef}
      dir={dir}
      className="relative mx-auto max-w-xl lg:max-w-none sm:px-14 lg:px-12 py-1 sm:py-5"
    >
      {/* Subtle mint aura behind device preview */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 sm:inset-6 rounded-full bg-radial from-[#168A72]/14 via-transparent to-transparent blur-2xl"
      />

      {/* MOBILE COMPACT FLOATING WALLET CARD + TAP-TO-OPEN BOTTOM SHEET (< sm) */}
      <div className="sm:hidden relative mx-auto max-w-[332px] px-2 pt-2 pb-2">
        {/* Soft natural Hero plant branch framing the bottom-right corner without obscuring card controls */}
        <HeroBotanicalBranch className="pointer-events-none absolute -bottom-1 -right-7 z-0 w-28 h-24 opacity-90" />

        {/* Single tasteful 3D gold coin accent */}
        <div className="pointer-events-none absolute -top-2.5 end-2 z-20 w-9 h-9 drop-shadow-[0_8px_12px_rgba(160,104,12,0.24)]">
          <GoldCoin3D tilt="left" className="w-full h-full" />
        </div>

        <div className="relative z-10 rounded-3xl border border-border/90 bg-surface shadow-[0_18px_40px_-14px_rgba(20,37,61,0.16)] dark:shadow-[0_18px_40px_-14px_rgba(0,0,0,0.5)] p-3.5 space-y-3">
          {/* Compact Top Strip */}
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 rounded-lg bg-[#168A72]/12 p-1 flex items-center justify-center shrink-0">
                <Image
                  src="/images/logo-icon.png"
                  alt=""
                  width={16}
                  height={16}
                  className="dark:hidden object-contain"
                />
                <Image
                  src="/images/logo-icon-white.png"
                  alt=""
                  width={16}
                  height={16}
                  className="hidden dark:block object-contain"
                />
              </span>
              <span className="text-xs font-bold text-[#14253D] dark:text-foreground">
                {copy.cycleLabel}
              </span>
            </div>
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#168A72]/12 text-[#168A72] dark:text-[#1EB995] text-[10px] font-bold">
              {copy.spentBadge}
            </span>
          </div>

          {/* Crisp Balance Snapshot */}
          <div className="rounded-2xl bg-gradient-to-br from-[#14253D] to-[#1A3554] dark:from-[#12263C] dark:to-[#0F1E31] text-white p-3.5 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <div>
                <span className="block text-[11px] font-medium text-slate-300">
                  {copy.remainingTitle}
                </span>
                <p className="text-2xl font-extrabold tracking-tight text-white tabular-nums mt-0.5">
                  {remainingValue}
                </p>
              </div>
              <span className="w-8 h-8 rounded-xl bg-[#1EB995]/20 text-[#4FD1B2] flex items-center justify-center shrink-0">
                <PiggyBank className="w-4 h-4" aria-hidden="true" />
              </span>
            </div>

            <div className="h-1.5 w-full rounded-full bg-white/15 overflow-hidden">
              <div className="h-full w-[60.2%] rounded-full bg-[#1EB995]" />
            </div>

            <div className="flex items-center justify-between gap-2 pt-1 text-[11px] text-slate-300">
              <span>
                {copy.monthlyBudgetTitle}:{" "}
                <strong className="text-white tabular-nums">{budgetValue}</strong>
              </span>
              <span>
                {copy.totalExpensesTitle}:{" "}
                <strong className="text-[#F6C853] tabular-nums">{spentValue}</strong>
              </span>
            </div>
          </div>

          {/* Interactive Tap-to-Expand Bottom Sheet Trigger */}
          <button
            type="button"
            onClick={() => setSheetOpen(true)}
            className="w-full min-h-[42px] px-3.5 py-2 rounded-2xl bg-[#168A72]/10 hover:bg-[#168A72]/16 dark:bg-[#1EB995]/14 dark:hover:bg-[#1EB995]/20 text-[#168A72] dark:text-[#1EB995] flex items-center justify-between gap-2 text-xs font-bold active:scale-[0.98] transition-all cursor-pointer"
          >
            <span className="inline-flex items-center gap-2">
              <Eye className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{isRtl ? "استعرض لوحة التحكم الكاملة" : "Preview Full Dashboard"}</span>
            </span>
            <ChevronIcon className="w-4 h-4 shrink-0" aria-hidden="true" />
          </button>
        </div>

        {/* Interactive Mobile App Bottom Sheet Modal */}
        <AnimatePresence>
          {sheetOpen && (
            <>
              <motion.div
                key="hero-sheet-backdrop"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: prefersReduced ? 0 : 0.2 }}
                onClick={() => setSheetOpen(false)}
                aria-hidden="true"
                className="fixed inset-0 z-[60] bg-[#14253D]/50 backdrop-blur-[2px]"
              />

              <motion.div
                key="hero-sheet-panel"
                role="dialog"
                aria-modal="true"
                aria-label={isRtl ? "معاينة لوحة تحكم مصروفي" : "Masroofi Dashboard Preview"}
                initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: "100%" }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: "100%" }}
                transition={{ duration: prefersReduced ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="fixed inset-x-0 bottom-0 z-[61] max-h-[85vh] overflow-y-auto rounded-t-[28px] border-t border-border bg-surface shadow-2xl px-4 pt-2.5 pb-6 pb-safe"
              >
                {/* Drag Handle + Header */}
                <div className="w-10 h-1 rounded-full bg-border mx-auto mb-3" aria-hidden="true" />
                <div className="flex items-center justify-between gap-2 pb-3 border-b border-border">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="text-sm font-extrabold text-[#14253D] dark:text-white truncate">
                      {isRtl ? "نظرة داخل مصروفي" : "Inside Masroofi"}
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-surface-muted border border-border text-[10px] font-semibold text-text-muted shrink-0">
                      {copy.sampleBadge}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSheetOpen(false)}
                    aria-label={isRtl ? "إغلاق المعاينة" : "Close preview"}
                    className="w-9 h-9 rounded-xl border border-border bg-surface-muted/60 text-text-secondary hover:text-foreground inline-flex items-center justify-center shrink-0 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="pt-3.5 space-y-3.5">
                  {/* Healthy Pace Status Pill */}
                  <div className="rounded-2xl border border-[#168A72]/25 bg-[#168A72]/8 dark:bg-[#1EB995]/12 px-3.5 py-2.5 flex items-center gap-2.5">
                    <ShieldCheck className="w-4 h-4 text-[#168A72] dark:text-[#1EB995] shrink-0" aria-hidden="true" />
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-[#14253D] dark:text-white">{floatingAlertTitle}</p>
                      <p className="text-[11px] text-text-secondary">{floatingAlertSub}</p>
                    </div>
                  </div>

                  {/* 3 KPI Tiles */}
                  <div className="grid grid-cols-3 gap-2">
                    <div className="rounded-2xl border border-border bg-background/60 p-2.5 space-y-0.5">
                      <span className="block text-[10px] font-semibold text-text-secondary truncate">
                        {copy.monthlyBudgetTitle}
                      </span>
                      <p className="text-xs font-extrabold text-[#14253D] dark:text-foreground tabular-nums">
                        {budgetValue}
                      </p>
                    </div>
                    <div className="rounded-2xl border border-border bg-background/60 p-2.5 space-y-0.5">
                      <span className="block text-[10px] font-semibold text-text-secondary truncate">
                        {copy.totalExpensesTitle}
                      </span>
                      <p className="text-xs font-extrabold text-[#14253D] dark:text-foreground tabular-nums">
                        {spentValue}
                      </p>
                    </div>
                    <div className="rounded-2xl border border-[#168A72]/30 bg-[#168A72]/8 p-2.5 space-y-0.5">
                      <span className="block text-[10px] font-semibold text-text-secondary truncate">
                        {copy.remainingTitle}
                      </span>
                      <p className="text-xs font-extrabold text-[#168A72] dark:text-[#1EB995] tabular-nums">
                        {remainingValue}
                      </p>
                    </div>
                  </div>

                  {/* Monthly Bar Chart */}
                  <div className="rounded-2xl border border-border bg-background/50 p-3 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-[#14253D] dark:text-foreground">
                        {copy.chartTitle}
                      </span>
                      <span className="text-[10px] font-medium text-text-muted">{copy.chartSub}</span>
                    </div>
                    <div className="grid grid-cols-6 gap-2 items-end h-24 pt-2">
                      {copy.chartData.map((entry, idx) => {
                        const pct = Math.max(24, Math.round((entry.amount / maxBarAmount) * 100));
                        const isHighlight = entry.amount === maxBarAmount || idx === copy.chartData.length - 1;
                        return (
                          <div key={entry.day} className="flex flex-col items-center justify-end h-full gap-1">
                            <span className="text-[9px] font-bold text-text-muted tabular-nums">
                              {entry.amount}
                            </span>
                            <div className="w-full flex-1 flex items-end justify-center">
                              <div
                                className={cn(
                                  "w-5 rounded-t-md",
                                  isHighlight
                                    ? "bg-[#168A72] dark:bg-[#1EB995]"
                                    : "bg-[#168A72]/35 dark:bg-[#1EB995]/30"
                                )}
                                style={{ height: `${pct}%` }}
                              />
                            </div>
                            <span className="text-[10px] font-medium text-text-secondary leading-none">
                              {entry.day}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Category Progress Breakdown */}
                  <div className="rounded-2xl border border-border bg-background/50 p-3 space-y-2.5">
                    <span className="block text-xs font-bold text-[#14253D] dark:text-foreground">
                      {copy.categoriesTitle}
                    </span>
                    <div className="space-y-2">
                      {copy.categories.map((cat) => {
                        const catPct = Math.min(100, Math.round((cat.spent / cat.limit) * 100));
                        return (
                          <div key={cat.name} className="space-y-1">
                            <div className="flex items-center justify-between text-[11px]">
                              <span className="flex items-center gap-1.5 font-semibold text-text-primary">
                                <span
                                  className="w-2 h-2 rounded-full shrink-0"
                                  style={{ backgroundColor: cat.color }}
                                />
                                <span>{cat.name}</span>
                              </span>
                              <span className="text-[10px] text-text-muted tabular-nums">
                                {cat.spent} / {cat.limit} {copy.currencySymbol}
                              </span>
                            </div>
                            <div className="h-1.5 w-full rounded-full bg-surface-muted overflow-hidden">
                              <div
                                className="h-full rounded-full"
                                style={{ width: `${catPct}%`, backgroundColor: cat.color }}
                              />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Direct Sheet Action CTA */}
                  {primaryLabel && (
                    <Link
                      href={primaryHref}
                      onClick={() => setSheetOpen(false)}
                      className="w-full min-h-[46px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-[#168A72] hover:bg-[#137661] text-white text-sm font-bold shadow-sm active:scale-[0.98] transition-all"
                    >
                      <span>{primaryLabel}</span>
                      <ArrowIcon className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  )}
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>

      {/* DESKTOP / TABLET PERSPECTIVE FRAME (sm+) */}
      <div className="hidden sm:block relative [perspective:1400px]">
        {/* Natural organic botanical branch entering softly from the tablet's own right corner */}
        <HeroBotanicalBranch className="pointer-events-none absolute bottom-2 -right-12 md:-right-14 lg:-right-[74px] z-0 w-36 h-32 md:w-44 md:h-40 lg:w-48 lg:h-44" />

        {/* 3D Tilted Floating Gold Coins hugging the tablet borders */}
        <div className="pointer-events-none absolute -top-5 end-8 z-20 w-13 h-13 drop-shadow-[0_12px_16px_rgba(160,104,12,0.28)]">
          <GoldCoin3D tilt="left" className="w-full h-full" />
        </div>
        <div className="pointer-events-none absolute top-24 -end-6 z-20 w-14 h-14 drop-shadow-[0_14px_18px_rgba(160,104,12,0.3)]">
          <GoldCoin3D tilt="right" className="w-full h-full" />
        </div>
        <div className="pointer-events-none absolute top-4 -start-5 z-20 w-11 h-11 drop-shadow-[0_12px_16px_rgba(160,104,12,0.28)]">
          <GoldCoin3D tilt="right" className="w-full h-full" />
        </div>

        <div
          className={cn(
            "relative z-10 rounded-[26px] border-[6px] border-white dark:border-[#1E2E44] ring-1 ring-[#D8E2DF] dark:ring-white/10 bg-surface shadow-[0_26px_55px_-14px_rgba(20,37,61,0.22)] dark:shadow-[0_26px_55px_-14px_rgba(0,0,0,0.6)] overflow-hidden transition-transform duration-500",
            dir === "rtl"
              ? "lg:[transform:rotateY(9deg)_rotateX(3deg)_rotateZ(-2deg)] lg:hover:[transform:rotateY(3deg)_rotateX(1deg)_rotateZ(-0.5deg)]"
              : "lg:[transform:rotateY(-9deg)_rotateX(3deg)_rotateZ(2deg)] lg:hover:[transform:rotateY(-3deg)_rotateX(1deg)_rotateZ(0.5deg)]"
          )}
        >
          <div className="flex min-h-[300px] sm:min-h-[315px]">
            {/* Slim Masroofi Mini Sidebar */}
            <div className="hidden sm:flex flex-col items-center justify-between w-12 py-3.5 border-e border-border bg-surface-muted/50 shrink-0">
              <div className="space-y-3.5 flex flex-col items-center">
                <div className="w-7 h-7 rounded-lg bg-[#168A72]/12 p-1 flex items-center justify-center">
                  <Image
                    src="/images/logo-icon.png"
                    alt=""
                    width={20}
                    height={20}
                    className="dark:hidden object-contain"
                  />
                  <Image
                    src="/images/logo-icon-white.png"
                    alt=""
                    width={20}
                    height={20}
                    className="hidden dark:block object-contain"
                  />
                </div>

                <div className="flex flex-col items-center gap-2">
                  <span className="w-7 h-7 rounded-lg bg-[#168A72] text-white flex items-center justify-center shadow-xs">
                    <Home className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                  <span className="w-7 h-7 rounded-lg text-text-muted flex items-center justify-center">
                    <BarChart3 className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                  <span className="w-7 h-7 rounded-lg text-text-muted flex items-center justify-center">
                    <Receipt className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                  <span className="w-7 h-7 rounded-lg text-text-muted flex items-center justify-center">
                    <FolderTree className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </div>
              </div>

              <span className="w-7 h-7 rounded-lg text-text-muted flex items-center justify-center">
                <Settings className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
            </div>

            {/* Main Dashboard Content Area */}
            <div className="flex-1 min-w-0 p-3.5 sm:p-4 space-y-3 bg-background/40 dark:bg-background/20">
              {/* Tablet Header Row */}
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-surface border border-border text-[11px] font-bold text-[#14253D] dark:text-foreground">
                  <span>{copy.cycleLabel}</span>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-surface border border-border text-[10px] text-text-muted">
                    <Search className="w-2.5 h-2.5" aria-hidden="true" />
                    <span>{copy.sampleBadge}</span>
                  </span>
                  <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-[#168A72]/12 text-[#168A72] dark:text-[#1EB995] text-[10px] font-bold">
                    {copy.spentBadge}
                  </span>
                </div>
              </div>

              {/* 3 KPI Stat Cards */}
              <div className="grid grid-cols-3 gap-2">
                <div className="rounded-xl border border-border bg-surface p-2 sm:p-2.5 space-y-1">
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-[9px] sm:text-[10px] font-semibold text-text-secondary truncate">
                      {copy.monthlyBudgetTitle}
                    </span>
                    <span className="w-5 h-5 rounded-md bg-[#14253D]/10 dark:bg-white/10 text-[#14253D] dark:text-foreground flex items-center justify-center shrink-0">
                      <Wallet className="w-3 h-3" aria-hidden="true" />
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm font-extrabold text-[#14253D] dark:text-foreground tabular-nums">
                    {budgetValue}
                  </p>
                </div>

                <div className="rounded-xl border border-border bg-surface p-2 sm:p-2.5 space-y-1">
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-[9px] sm:text-[10px] font-semibold text-text-secondary truncate">
                      {copy.totalExpensesTitle}
                    </span>
                    <span className="w-5 h-5 rounded-md bg-status-danger-bg text-status-danger flex items-center justify-center shrink-0">
                      <Receipt className="w-3 h-3" aria-hidden="true" />
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm font-extrabold text-[#14253D] dark:text-foreground tabular-nums">
                    {spentValue}
                  </p>
                </div>

                <div className="rounded-xl border border-[#168A72]/25 bg-[#168A72]/6 dark:bg-[#168A72]/12 p-2 sm:p-2.5 space-y-1">
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-[9px] sm:text-[10px] font-semibold text-text-secondary truncate">
                      {copy.remainingTitle}
                    </span>
                    <span className="w-5 h-5 rounded-md bg-[#168A72]/15 text-[#168A72] dark:text-[#1EB995] flex items-center justify-center shrink-0">
                      <PiggyBank className="w-3 h-3" aria-hidden="true" />
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm font-extrabold text-[#168A72] dark:text-[#1EB995] tabular-nums">
                    {remainingValue}
                  </p>
                </div>
              </div>

              {/* Bottom Split: Monthly Bar Chart + Category Donut */}
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-stretch">
                {/* Bar Chart */}
                <div className="sm:col-span-7 rounded-2xl border border-border bg-surface p-2.5 sm:p-3 flex flex-col justify-between">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[11px] font-bold text-[#14253D] dark:text-foreground">
                      {copy.chartTitle}
                    </span>
                    <span className="text-[9px] text-text-muted">{copy.chartSub}</span>
                  </div>
                  <div className="w-full h-28" dir="ltr">
                    {tabletChartsReady ? (
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart
                          data={copy.chartData}
                          margin={{ top: 4, right: 2, left: -12, bottom: 0 }}
                        >
                          <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
                          <XAxis
                            dataKey="day"
                            stroke={axisColor}
                            fontSize={9}
                            tickLine={false}
                            axisLine={{ stroke: gridColor }}
                          />
                          <YAxis
                            width={46}
                            stroke={axisColor}
                            fontSize={9}
                            tickLine={false}
                            axisLine={false}
                            tickFormatter={(val: number) => `${copy.currencySymbol}${val}`}
                          />
                          <Tooltip
                            content={<PreviewTooltip symbol={copy.currencySymbol} />}
                            cursor={{ fill: isDark ? "rgba(255,255,255,0.04)" : "rgba(20,37,61,0.04)" }}
                          />
                          <Bar
                            dataKey="amount"
                            radius={[4, 4, 0, 0]}
                            maxBarSize={18}
                            isAnimationActive={!prefersReduced}
                            animationDuration={1100}
                            animationEasing="ease-out"
                          >
                            {copy.chartData.map((entry, idx) => (
                              <Cell
                                key={entry.day}
                                fill={idx % 2 === 0 ? barColor : barAltColor}
                              />
                            ))}
                          </Bar>
                        </BarChart>
                      </ResponsiveContainer>
                    ) : (
                      <div className="w-full h-full rounded-xl bg-surface-muted/40" />
                    )}
                  </div>
                </div>

                {/* Donut Distribution */}
                <div className="sm:col-span-5 rounded-2xl border border-border bg-surface p-2.5 sm:p-3 flex flex-col justify-between">
                  <span className="text-[11px] font-bold text-[#14253D] dark:text-foreground mb-1">
                    {copy.categoriesTitle}
                  </span>

                  <div className="flex items-center gap-2">
                    <div className="w-[74px] h-[74px] shrink-0" dir="ltr">
                      {tabletChartsReady ? (
                        <ResponsiveContainer width="100%" height="100%">
                          <PieChart>
                            <Pie
                              data={donutData}
                              dataKey="value"
                              nameKey="name"
                              cx="50%"
                              cy="50%"
                              innerRadius={20}
                              outerRadius={32}
                              paddingAngle={3}
                              stroke="none"
                              isAnimationActive={!prefersReduced}
                              animationDuration={1100}
                              animationEasing="ease-out"
                            >
                              {donutData.map((entry) => (
                                <Cell key={entry.name} fill={entry.color} />
                              ))}
                            </Pie>
                          </PieChart>
                        </ResponsiveContainer>
                      ) : (
                        <div className="w-full h-full rounded-full border-[10px] border-surface-muted/60" />
                      )}
                    </div>

                    <div className="flex-1 min-w-0 space-y-1.5">
                      {copy.categories.map((cat) => (
                        <div key={cat.name} className="flex items-center gap-1.5 text-[10px] text-text-secondary truncate">
                          <span
                            className="w-2 h-2 rounded-full shrink-0"
                            style={{ backgroundColor: cat.color }}
                          />
                          <span className="truncate">{cat.name}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle soft floor shadow ellipse */}
      <div
        aria-hidden="true"
        className="hidden lg:block mx-auto mt-3 h-4 w-4/5 rounded-full bg-[#14253D]/10 dark:bg-black/40 blur-md"
      />
    </div>
  );
}
