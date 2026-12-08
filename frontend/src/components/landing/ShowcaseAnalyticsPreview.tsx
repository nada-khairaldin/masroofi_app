"use client";

import * as React from "react";
import Image from "next/image";
import { useTheme } from "next-themes";
import { motion, useInView, useReducedMotion } from "motion/react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  CartesianGrid,
} from "recharts";
import {
  Home,
  BarChart3,
  Receipt,
  FolderTree,
  Settings,
  AlertTriangle,
  Wallet,
  TrendingDown,
} from "lucide-react";
import type { LandingCopy, LandingLocale } from "@/features/landing/landingContent";
import { cn } from "@/lib/utils";

interface ShowcaseAnalyticsPreviewProps {
  copy: LandingCopy["showcase"];
  locale: LandingLocale;
  dir: "rtl" | "ltr";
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

const TREND_DATA_AR = [
  { label: "يناير", spent: 4200 },
  { label: "فبراير", spent: 3900 },
  { label: "مارس", spent: 4450 },
  { label: "أبريل", spent: 3720 },
  { label: "مايو", spent: 3850 },
  { label: "يونيو", spent: 3480 },
];

const TREND_DATA_EN = [
  { label: "Jan", spent: 1220 },
  { label: "Feb", spent: 1140 },
  { label: "Mar", spent: 1310 },
  { label: "Apr", spent: 1080 },
  { label: "May", spent: 1050 },
  { label: "Jun", spent: 980 },
];

function TrendTooltip({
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

export function ShowcaseAnalyticsPreview({
  copy,
  locale,
  dir,
}: ShowcaseAnalyticsPreviewProps) {
  const [activeTab, setActiveTab] = React.useState<"categories" | "reports">("categories");
  const [mobileSlide, setMobileSlide] = React.useState(0);
  const containerRef = React.useRef<HTMLDivElement>(null);
  const mobileTrackRef = React.useRef<HTMLDivElement>(null);
  const mobileCardRefs = React.useRef<Array<HTMLDivElement | null>>([]);
  const mounted = useIsMounted();
  const isSmallViewport = useIsSmallViewport();
  const isInView = useInView(containerRef, { once: true, amount: 0.25 });
  const prefersReduced = useReducedMotion();
  const { resolvedTheme } = useTheme();
  const isDark = mounted && resolvedTheme === "dark";

  const isRtl = dir === "rtl";

  React.useEffect(() => {
    const root = mobileTrackRef.current;
    if (!root) return;

    const observer = new IntersectionObserver(
      (entries) => {
        let bestIdx = -1;
        let bestRatio = 0;
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio >= bestRatio) {
            const idx = Number((entry.target as HTMLElement).dataset.slideIndex);
            if (!Number.isNaN(idx)) {
              bestRatio = entry.intersectionRatio;
              bestIdx = idx;
            }
          }
        });
        if (bestIdx !== -1) {
          setMobileSlide(bestIdx);
        }
      },
      {
        root,
        threshold: [0.55, 0.75, 0.95],
      }
    );

    mobileCardRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const scrollToMobileSlide = React.useCallback(
    (index: number) => {
      const clamped = Math.max(0, Math.min(2, index));
      const target = mobileCardRefs.current[clamped];
      if (!target) return;
      target.scrollIntoView({
        behavior: prefersReduced ? "auto" : "smooth",
        block: "nearest",
        inline: "start",
      });
      setMobileSlide(clamped);
    },
    [prefersReduced]
  );

  const handleMobileKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      scrollToMobileSlide(isRtl ? mobileSlide - 1 : mobileSlide + 1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      scrollToMobileSlide(isRtl ? mobileSlide + 1 : mobileSlide - 1);
    }
  };

  // Charts fill live right when the visitor scrolls into the Showcase section
  const chartsReady = mounted && isInView;
  const tabletChartsReady = chartsReady && !isSmallViewport;

  const symbol = locale === "ar" ? "₪" : "$";
  const budgetTotal = locale === "ar" ? "5,500 ₪" : "$1,600";
  const trendData = locale === "ar" ? TREND_DATA_AR : TREND_DATA_EN;
  const ringData = [
    { name: "used", value: 70 },
    { name: "left", value: 30 },
  ];

  const mobileScreens = [
    { id: "limits", label: locale === "ar" ? "الحدود" : "Limits" },
    { id: "alerts", label: locale === "ar" ? "التنبيهات" : "Alerts" },
    { id: "reports", label: locale === "ar" ? "التقارير" : "Reports" },
  ];

  // Clean pure SVG sparkline coordinates for mobile trend screen
  const minTrend = Math.min(...trendData.map((d) => d.spent));
  const maxTrend = Math.max(...trendData.map((d) => d.spent));
  const trendRange = Math.max(1, maxTrend - minTrend);
  const sparkPoints = trendData.map((d, i) => {
    const x = 14 + (i * (252 - 28)) / Math.max(1, trendData.length - 1);
    const y = 74 - ((d.spent - minTrend) / trendRange) * 52;
    return { x, y, label: d.label, spent: d.spent };
  });
  const sparkLinePath = sparkPoints
    .map((pt, idx) => `${idx === 0 ? "M" : "L"}${pt.x.toFixed(1)},${pt.y.toFixed(1)}`)
    .join(" ");
  const sparkAreaPath = `${sparkLinePath} L${sparkPoints[sparkPoints.length - 1].x.toFixed(1)},86 L${sparkPoints[0].x.toFixed(1)},86 Z`;

  const toneClasses = {
    success: {
      bar: "bg-[#168A72] dark:bg-[#1EB995]",
      badge: "bg-status-success-bg text-status-success border-status-success/20",
    },
    warning: {
      bar: "bg-[#E9B44C]",
      badge: "bg-status-warning-bg text-status-warning border-status-warning/20",
    },
    danger: {
      bar: "bg-status-danger",
      badge: "bg-status-danger-bg text-status-danger border-status-danger/20",
    },
  };

  return (
    <div ref={containerRef} dir={dir} className="relative sm:px-6 py-1 sm:py-4">
      {/* MOBILE BORDERLESS SIDE-SWIPEABLE PRODUCT DECK (< sm) */}
      <div className="sm:hidden space-y-3">
        {/* Synced Top Quick-Jump Pills + Counter */}
        <div className="flex items-center justify-between gap-2">
          <div
            role="tablist"
            aria-label={copy.eyebrow}
            className="inline-flex p-1 rounded-full bg-surface border border-border shadow-xs gap-1"
          >
            {mobileScreens.map((screen, idx) => {
              const isSelected = mobileSlide === idx;
              return (
                <button
                  key={screen.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => scrollToMobileSlide(idx)}
                  className={cn(
                    "min-h-[34px] px-3 py-1 rounded-full text-[11px] font-bold transition-all cursor-pointer",
                    isSelected
                      ? "bg-[#14253D] text-white dark:bg-[#1EB995] dark:text-[#0B131E] shadow-xs"
                      : "text-text-secondary hover:text-foreground"
                  )}
                >
                  {screen.label}
                </button>
              );
            })}
          </div>

          <span className="text-[11px] font-bold text-text-muted tabular-nums shrink-0">
            {mobileSlide + 1} / {mobileScreens.length}
          </span>
        </div>

        {/* Horizontal Edge-Peek Swipeable Product Screens */}
        <div
          ref={mobileTrackRef}
          role="region"
          aria-roledescription="carousel"
          aria-label={copy.eyebrow}
          tabIndex={0}
          onKeyDown={handleMobileKeyDown}
          className="flex gap-3.5 overflow-x-auto snap-x snap-mandatory scroll-smooth no-scrollbar -mx-4 px-4 scroll-px-4 pb-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#168A72] rounded-2xl"
        >
          {/* SCREEN 1: Budget Overview & Category Limits */}
          <div
            ref={(el) => {
              mobileCardRefs.current[0] = el;
            }}
            data-slide-index={0}
            className="snap-start shrink-0 w-[85vw] max-w-[330px] rounded-3xl border border-border/90 bg-surface shadow-[0_18px_40px_-14px_rgba(20,37,61,0.14)] dark:shadow-[0_18px_40px_-14px_rgba(0,0,0,0.5)] p-4 flex flex-col justify-between space-y-3"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-extrabold text-[#14253D] dark:text-white">
                {copy.limitsTitle}
              </span>
              <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-surface-muted border border-border text-text-muted">
                {copy.sampleTag}
              </span>
            </div>

            {/* Budget + 70% Animated Ring */}
            <div className="grid grid-cols-12 gap-2.5 items-center rounded-2xl border border-border bg-background/50 p-3">
              <div className="col-span-7 space-y-1">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-text-secondary">
                  <Wallet className="w-3.5 h-3.5 text-[#168A72] dark:text-[#1EB995]" aria-hidden="true" />
                  <span>{locale === "ar" ? "إجمالي الميزانية" : "Total Budget"}</span>
                </span>
                <p className="text-xl font-extrabold text-[#14253D] dark:text-foreground tabular-nums">
                  {budgetTotal}
                </p>
                <span className="inline-flex items-center gap-1 text-[10px] font-bold text-[#168A72] dark:text-[#1EB995]">
                  <TrendingDown className="w-3 h-3" aria-hidden="true" />
                  <span>{copy.comparisonBadge}</span>
                </span>
              </div>

              <div className="col-span-5 flex items-center justify-center">
                <div className="relative w-18 h-18">
                  <svg viewBox="0 0 80 80" className="w-full h-full -rotate-90" aria-hidden="true">
                    <circle
                      cx="40"
                      cy="40"
                      r="31"
                      fill="none"
                      stroke={isDark ? "#23354E" : "#E5ECEA"}
                      strokeWidth="8"
                    />
                    <circle
                      cx="40"
                      cy="40"
                      r="31"
                      fill="none"
                      stroke={isDark ? "#1EB995" : "#168A72"}
                      strokeWidth="8"
                      strokeLinecap="round"
                      strokeDasharray={194.78}
                      strokeDashoffset={chartsReady ? 194.78 * 0.3 : 194.78}
                      className="transition-[stroke-dashoffset] duration-1000 ease-out"
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-xs font-extrabold text-[#14253D] dark:text-white tabular-nums">
                      {chartsReady ? "70%" : "0%"}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Category Limit Progress Rows */}
            <div className="space-y-2.5">
              {copy.limitRows.map((row) => (
                <div key={row.name} className="space-y-1">
                  <div className="flex items-center justify-between gap-2 text-[11px]">
                    <span className="font-semibold text-text-primary truncate">{row.name}</span>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <span className="text-[10px] text-text-muted tabular-nums">
                        {row.spentLabel} / {row.limitLabel}
                      </span>
                      <span
                        className={cn(
                          "px-1.5 py-0.5 rounded-full text-[9px] font-bold border",
                          toneClasses[row.tone].badge
                        )}
                      >
                        {row.statusLabel}
                      </span>
                    </div>
                  </div>
                  <div className="h-2 w-full rounded-full bg-surface-muted overflow-hidden">
                    <div
                      className={cn("h-full rounded-full transition-all duration-700", toneClasses[row.tone].bar)}
                      style={{ width: chartsReady ? `${Math.min(100, row.pct)}%` : "0%" }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* SCREEN 2: Smart Threshold Alerts & Spending Breakdown */}
          <div
            ref={(el) => {
              mobileCardRefs.current[1] = el;
            }}
            data-slide-index={1}
            className="snap-start shrink-0 w-[85vw] max-w-[330px] rounded-3xl border border-border/90 bg-surface shadow-[0_18px_40px_-14px_rgba(20,37,61,0.14)] dark:shadow-[0_18px_40px_-14px_rgba(0,0,0,0.5)] p-4 flex flex-col justify-between space-y-3"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-extrabold text-[#14253D] dark:text-white">
                {copy.donutTitle}
              </span>
              <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-surface-muted border border-border text-text-muted">
                {copy.sampleTag}
              </span>
            </div>

            {/* Proactive Threshold Alert Card */}
            <div className="rounded-2xl border border-status-warning/30 bg-status-warning-bg px-3 py-2.5 flex items-start gap-2.5">
              <AlertTriangle className="w-4 h-4 text-status-warning shrink-0 mt-0.5" aria-hidden="true" />
              <div className="min-w-0 space-y-0.5">
                <p className="text-[11px] font-bold text-[#14253D] dark:text-white">
                  {copy.warningBannerTitle}
                </p>
                <p className="text-[10px] text-text-secondary leading-snug">
                  {copy.warningBannerDesc}
                </p>
              </div>
            </div>

            {/* Segmented Stacked Share Bar */}
            <div className="h-3 w-full rounded-full overflow-hidden flex gap-0.5 bg-surface-muted">
              {copy.donutData.map((item) => (
                <div
                  key={item.name}
                  style={{ width: `${item.pct}%`, backgroundColor: item.color }}
                  className="h-full first:rounded-s-full last:rounded-e-full"
                />
              ))}
            </div>

            {/* Category Breakdown List */}
            <div className="space-y-2">
              {copy.donutData.map((item) => (
                <div
                  key={item.name}
                  className="flex items-center justify-between gap-2 rounded-xl border border-border/70 bg-background/50 px-3 py-2"
                >
                  <span className="flex items-center gap-2 text-xs font-semibold text-text-primary truncate">
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: item.color }}
                    />
                    <span className="truncate">{item.name}</span>
                  </span>
                  <span className="text-xs font-extrabold text-[#14253D] dark:text-foreground tabular-nums shrink-0">
                    {item.pct}%
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* SCREEN 3: Cycle Comparison & Monthly Trend */}
          <div
            ref={(el) => {
              mobileCardRefs.current[2] = el;
            }}
            data-slide-index={2}
            className="snap-start shrink-0 w-[85vw] max-w-[330px] rounded-3xl border border-border/90 bg-surface shadow-[0_18px_40px_-14px_rgba(20,37,61,0.14)] dark:shadow-[0_18px_40px_-14px_rgba(0,0,0,0.5)] p-4 flex flex-col justify-between space-y-3"
          >
            {/* Cycle Comparison Highlight */}
            <div className="rounded-2xl border border-[#168A72]/25 bg-[#168A72]/8 dark:bg-[#168A72]/15 p-3 space-y-1">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-bold text-[#14253D] dark:text-foreground">
                  {copy.comparisonTitle}
                </p>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#168A72] text-white text-[10px] font-bold shrink-0">
                  <TrendingDown className="w-3 h-3" aria-hidden="true" />
                  {copy.comparisonBadge}
                </span>
              </div>
              <p className="text-[11px] text-text-secondary leading-snug">{copy.comparisonSub}</p>
            </div>

            {/* Pure SVG Monthly Trend Chart */}
            <div className="rounded-2xl border border-border bg-background/50 p-2.5 space-y-1">
              <p className="text-[11px] font-bold text-[#14253D] dark:text-foreground">
                {locale === "ar" ? "التغير الشهري" : "Monthly Trend"}
              </p>
              <div className="w-full" dir="ltr">
                <svg viewBox="0 0 266 106" className="w-full h-auto" aria-hidden="true">
                  <defs>
                    <linearGradient id="mobile-showcase-area" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor={isDark ? "#1EB995" : "#168A72"} stopOpacity="0.28" />
                      <stop offset="100%" stopColor={isDark ? "#1EB995" : "#168A72"} stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <line x1="12" y1="22" x2="254" y2="22" stroke={isDark ? "#23354E" : "#E6ECEA"} strokeDasharray="3 3" />
                  <line x1="12" y1="54" x2="254" y2="54" stroke={isDark ? "#23354E" : "#E6ECEA"} strokeDasharray="3 3" />
                  <path d={sparkAreaPath} fill="url(#mobile-showcase-area)" />
                  <path
                    d={sparkLinePath}
                    fill="none"
                    stroke={isDark ? "#1EB995" : "#168A72"}
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  {sparkPoints.map((pt) => (
                    <g key={pt.label}>
                      <circle
                        cx={pt.x}
                        cy={pt.y}
                        r="3.2"
                        fill={isDark ? "#1EB995" : "#168A72"}
                        stroke="#FFFFFF"
                        strokeWidth="1.5"
                      />
                      <text
                        x={pt.x}
                        y="100"
                        textAnchor="middle"
                        fontSize="9"
                        fill={isDark ? "#94A3B8" : "#5A6A80"}
                      >
                        {pt.label}
                      </text>
                    </g>
                  ))}
                </svg>
              </div>
            </div>

            {/* Crisp Metrics Row */}
            <div className="grid grid-cols-3 gap-2">
              {copy.reportsMetrics.map((metric) => (
                <div
                  key={metric.label}
                  className="p-2 rounded-2xl border border-border bg-background/50 space-y-0.5 text-center"
                >
                  <p className="text-[9px] font-semibold text-text-secondary line-clamp-1">{metric.label}</p>
                  <p className="text-xs font-extrabold text-[#14253D] dark:text-foreground tabular-nums">
                    {metric.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Pagination Dots */}
        <div className="flex items-center justify-center gap-2 pt-0.5" aria-hidden="true">
          {mobileScreens.map((screen, idx) => (
            <button
              key={screen.id}
              type="button"
              tabIndex={-1}
              onClick={() => scrollToMobileSlide(idx)}
              className={cn(
                "h-2 rounded-full transition-all duration-300 cursor-pointer",
                mobileSlide === idx
                  ? "w-7 bg-[#168A72] dark:bg-[#1EB995]"
                  : "w-2 bg-[#168A72]/25 dark:bg-white/20"
              )}
            />
          ))}
        </div>
      </div>

      {/* DESKTOP / TABLET 3D PERSPECTIVE FRAME (sm+) */}
      <div className="hidden sm:block [perspective:1400px]">
        <div
          className={cn(
            "relative z-10 rounded-[26px] border-[6px] border-white dark:border-[#1E2E44] ring-1 ring-[#D8E2DF] dark:ring-white/10 bg-surface shadow-[0_24px_54px_-14px_rgba(20,37,61,0.18)] dark:shadow-[0_24px_54px_-14px_rgba(0,0,0,0.55)] overflow-hidden transition-transform duration-500",
            dir === "rtl"
              ? "lg:[transform:rotateY(8deg)_rotateX(2.5deg)_rotateZ(-1.2deg)] lg:hover:[transform:rotateY(2deg)_rotateX(1deg)_rotateZ(0deg)]"
              : "lg:[transform:rotateY(-8deg)_rotateX(2.5deg)_rotateZ(1.2deg)] lg:hover:[transform:rotateY(-2deg)_rotateX(1deg)_rotateZ(0deg)]"
          )}
        >
          <div className="flex min-h-[300px]">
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
                  <span className="w-7 h-7 rounded-lg text-text-muted flex items-center justify-center">
                    <Home className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                  <span className="w-7 h-7 rounded-lg bg-[#168A72] text-white flex items-center justify-center shadow-xs">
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

            {/* Main Showcase App Surface */}
            <div className="flex-1 min-w-0">
              {/* Interactive Tab Bar */}
              <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 border-b border-border bg-surface-muted/40">
                <div
                  className="inline-flex p-1 rounded-xl bg-surface border border-border"
                  role="tablist"
                  aria-label={copy.eyebrow}
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeTab === "categories"}
                    onClick={() => setActiveTab("categories")}
                    className={cn(
                      "px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-all cursor-pointer",
                      activeTab === "categories"
                        ? "bg-[#14253D] text-white dark:bg-[#1EB995] dark:text-[#0B131E] shadow-xs"
                        : "text-text-secondary hover:text-foreground"
                    )}
                  >
                    {copy.previewTabs.categories}
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeTab === "reports"}
                    onClick={() => setActiveTab("reports")}
                    className={cn(
                      "px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-all cursor-pointer",
                      activeTab === "reports"
                        ? "bg-[#14253D] text-white dark:bg-[#1EB995] dark:text-[#0B131E] shadow-xs"
                        : "text-text-secondary hover:text-foreground"
                    )}
                  >
                    {copy.previewTabs.reports}
                  </button>
                </div>

                <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-surface border border-border text-text-muted">
                  {copy.sampleTag}
                </span>
              </div>

              <div className="p-3.5 sm:p-4 bg-background/40 dark:bg-background/20">
                {activeTab === "categories" ? (
                  <div className="space-y-3">
                    {/* Top 3-column analytics row */}
                    <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-stretch">
                      <div className="sm:col-span-4 rounded-2xl border border-border bg-surface p-3 flex flex-col justify-between space-y-1.5">
                        <div className="flex items-center gap-1.5">
                          <span className="w-6 h-6 rounded-lg bg-[#168A72]/12 text-[#168A72] dark:text-[#1EB995] flex items-center justify-center shrink-0">
                            <Wallet className="w-3 h-3" aria-hidden="true" />
                          </span>
                          <span className="text-[10px] font-semibold text-text-secondary">
                            {locale === "ar" ? "إجمالي الميزانية" : "Total Budget"}
                          </span>
                        </div>
                        <p className="text-base sm:text-lg font-extrabold text-[#14253D] dark:text-foreground tabular-nums">
                          {budgetTotal}
                        </p>
                        <div className="flex items-center gap-1 text-[10px] font-bold text-[#168A72] dark:text-[#1EB995]">
                          <TrendingDown className="w-3 h-3" aria-hidden="true" />
                          <span>{copy.comparisonBadge}</span>
                        </div>
                      </div>

                      <div className="sm:col-span-4 rounded-2xl border border-border bg-surface p-2.5 flex flex-col items-center justify-center">
                        <div className="relative w-24 h-24" dir="ltr">
                          {tabletChartsReady ? (
                            <ResponsiveContainer width="100%" height="100%">
                              <PieChart>
                                <Pie
                                  data={ringData}
                                  dataKey="value"
                                  cx="50%"
                                  cy="50%"
                                  innerRadius={32}
                                  outerRadius={44}
                                  startAngle={90}
                                  endAngle={-270}
                                  stroke="none"
                                  isAnimationActive={!prefersReduced}
                                  animationDuration={1150}
                                  animationEasing="ease-out"
                                >
                                  <Cell fill={isDark ? "#1EB995" : "#168A72"} />
                                  <Cell fill={isDark ? "#23354E" : "#E5ECEA"} />
                                </Pie>
                              </PieChart>
                            </ResponsiveContainer>
                          ) : (
                            <div className="w-full h-full rounded-full border-[12px] border-surface-muted/60" />
                          )}
                          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                            <span className="text-base font-extrabold text-[#14253D] dark:text-white tabular-nums">
                              {chartsReady ? "70%" : "0%"}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="sm:col-span-4 rounded-2xl border border-border bg-surface p-3 flex flex-col justify-center space-y-1.5">
                        <p className="text-[10px] font-bold text-[#14253D] dark:text-foreground">
                          {copy.donutTitle}
                        </p>
                        <div className="space-y-1.5">
                          {copy.donutData.map((item) => (
                            <div key={item.name} className="flex items-center justify-between text-[10px]">
                              <span className="flex items-center gap-1.5 text-text-secondary truncate">
                                <span
                                  className="w-2 h-2 rounded-full shrink-0"
                                  style={{ backgroundColor: item.color }}
                                />
                                <span className="truncate">{item.name}</span>
                              </span>
                              <span className="font-bold text-text-primary tabular-nums">{item.pct}%</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Full-Width Monthly Spending Trend AreaChart animating smoothly on scroll */}
                    <div className="rounded-2xl border border-border bg-surface p-3">
                      <div className="flex items-center justify-between mb-1">
                        <p className="text-[11px] font-bold text-[#14253D] dark:text-foreground">
                          {locale === "ar" ? "التغير الشهري" : "Monthly Trend"}
                        </p>
                        <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-status-warning">
                          <AlertTriangle className="w-3 h-3" aria-hidden="true" />
                          <span>{copy.warningBannerTitle}</span>
                        </span>
                      </div>
                      <div className="w-full h-28" dir="ltr">
                        {tabletChartsReady ? (
                          <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={trendData} margin={{ top: 6, right: 8, left: 8, bottom: 0 }}>
                              <defs>
                                <linearGradient id="showcase-trend-fill" x1="0" y1="0" x2="0" y2="1">
                                  <stop offset="0%" stopColor="#168A72" stopOpacity={0.28} />
                                  <stop offset="100%" stopColor="#168A72" stopOpacity={0} />
                                </linearGradient>
                              </defs>
                              <CartesianGrid strokeDasharray="3 3" stroke={isDark ? "#23354E" : "#E6ECEA"} vertical={false} />
                              <XAxis
                                dataKey="label"
                                stroke={isDark ? "#94A3B8" : "#5A6A80"}
                                fontSize={9}
                                tickLine={false}
                                axisLine={false}
                              />
                              <Tooltip content={<TrendTooltip symbol={symbol} />} />
                              <Area
                                type="monotone"
                                dataKey="spent"
                                stroke={isDark ? "#1EB995" : "#168A72"}
                                strokeWidth={2.4}
                                fill="url(#showcase-trend-fill)"
                                dot={{ r: 3, fill: "#168A72", stroke: "#FFFFFF", strokeWidth: 1.5 }}
                                isAnimationActive={!prefersReduced}
                                animationDuration={1250}
                                animationEasing="ease-out"
                              />
                            </AreaChart>
                          </ResponsiveContainer>
                        ) : (
                          <div className="w-full h-full rounded-xl bg-surface-muted/40" />
                        )}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2 p-3 rounded-2xl border border-[#168A72]/25 bg-[#168A72]/6 dark:bg-[#168A72]/12">
                      <div>
                        <p className="text-xs sm:text-sm font-bold text-[#14253D] dark:text-foreground">
                          {copy.comparisonTitle}
                        </p>
                        <p className="text-[11px] text-text-secondary">{copy.comparisonSub}</p>
                      </div>
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#168A72] text-white text-[11px] font-bold">
                        <TrendingDown className="w-3 h-3" aria-hidden="true" />
                        {copy.comparisonBadge}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                      {copy.reportsMetrics.map((metric) => (
                        <div key={metric.label} className="p-3 rounded-2xl border border-border bg-surface space-y-1">
                          <p className="text-[10px] font-semibold text-text-secondary">{metric.label}</p>
                          <p className="text-base font-extrabold text-[#14253D] dark:text-foreground tabular-nums">
                            {metric.value}
                          </p>
                          <p className="text-[10px] text-text-muted">{metric.hint}</p>
                        </div>
                      ))}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                      {copy.limitRows.map((row) => (
                        <div key={row.name} className="rounded-xl border border-border bg-surface p-2.5 space-y-1.5">
                          <div className="flex items-center justify-between text-[10px]">
                            <span className="font-semibold text-text-primary truncate">{row.name}</span>
                            <span
                              className={cn(
                                "px-1.5 py-0.5 rounded-full text-[9px] font-semibold border",
                                toneClasses[row.tone].badge
                              )}
                            >
                              {row.pct}%
                            </span>
                          </div>
                          <div className="h-1.5 w-full rounded-full bg-surface-muted overflow-hidden">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${Math.min(100, row.pct)}%` }}
                              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                              className={cn("h-full rounded-full", toneClasses[row.tone].bar)}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle floor shadow */}
      <div
        aria-hidden="true"
        className="hidden lg:block mx-auto mt-3 h-4 w-4/5 rounded-full bg-[#14253D]/10 dark:bg-black/40 blur-md"
      />
    </div>
  );
}
