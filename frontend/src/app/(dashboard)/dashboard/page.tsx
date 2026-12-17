"use client";

import * as React from "react";
import { useDashboard } from "@/features/dashboard/useDashboard";
import { formatCurrency } from "@/lib/formatters/formatCurrency";
import { formatDate } from "@/lib/formatters/formatDate";
import { getCurrencySymbol } from "@/config/currency";
import { evaluateThreshold } from "@/features/dashboard/thresholds";
import { useLocale } from "@/features/i18n/localeStore";
import { DASHBOARD_COPY } from "@/features/i18n/translations/dashboard";
import { PeriodSelector } from "@/components/dashboard/PeriodSelector";
import { SpendingChart } from "@/components/dashboard/SpendingChart";
import { CategorySpendingList } from "@/components/dashboard/CategorySpendingList";
import { RecentExpensesList } from "@/components/dashboard/RecentExpensesList";
import { QuickActions } from "@/components/dashboard/QuickActions";
import { useAddExpense } from "@/components/layout/DashboardShell";
import { StatCard } from "@/components/ui/StatCard";
import { Badge } from "@/components/ui/Badge";
import { EditCycleBudgetModal } from "@/components/budget/EditCycleBudgetModal";
import {
  Wallet,
  Receipt,
  PiggyBank,
  ShieldCheck,
  AlertTriangle,
  AlertOctagon,
  Edit3,
  RefreshCw,
  Sparkles,
  PlusCircle,
} from "lucide-react";

export default function DashboardPage() {
  const [selectedPeriod, setSelectedPeriod] = React.useState<"current" | "previous">("current");
  const { openAddExpense } = useAddExpense();
  const [isEditCycleModalOpen, setIsEditCycleModalOpen] = React.useState(false);
  const { locale } = useLocale();
  const t = DASHBOARD_COPY[locale].page;

  const {
    data,
    isLoading,
    isError,
    error,
    refetch,
    invalidateDashboard,
  } = useDashboard(selectedPeriod);

  // 1. Loading Skeleton
  if (isLoading) {
    return (
      <div className="space-y-6 animate-pulse" aria-busy="true" aria-label={t.loadingAria}>
        {/* Header Skeleton */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 pb-2">
          <div className="space-y-2">
            <div className="h-7 w-48 bg-surface-muted rounded-xl" />
            <div className="h-4 w-72 bg-surface-muted rounded-lg" />
          </div>
          <div className="flex items-center gap-3">
            <div className="h-11 w-44 bg-surface-muted rounded-2xl" />
            <div className="h-11 w-36 bg-surface-muted rounded-xl" />
          </div>
        </div>

        {/* 4 Cards Skeleton (2-column on mobile) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="h-28 sm:h-36 rounded-2xl border border-border bg-surface p-3 sm:p-5 space-y-2 sm:space-y-3"
            >
              <div className="flex justify-between items-center">
                <div className="h-3.5 w-24 bg-surface-muted rounded" />
                <div className="h-8 w-8 bg-surface-muted rounded-xl" />
              </div>
              <div className="h-7 w-32 bg-surface-muted rounded" />
              <div className="h-2 w-full bg-surface-muted rounded-full" />
            </div>
          ))}
        </div>

        {/* Chart & Categories Skeleton */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-7 h-80 rounded-2xl border border-border bg-surface p-6" />
          <div className="lg:col-span-5 h-80 rounded-2xl border border-border bg-surface p-6" />
        </div>

        {/* Recent Expenses Skeleton */}
        <div className="h-64 rounded-2xl border border-border bg-surface p-6" />
      </div>
    );
  }

  // 2. Error State
  if (isError) {
    return (
      <div
        role="alert"
        className="p-8 rounded-3xl border border-status-danger/30 bg-status-danger-bg text-center space-y-4 max-w-xl mx-auto my-12"
      >
        <div className="w-12 h-12 rounded-2xl bg-status-danger/10 text-status-danger flex items-center justify-center mx-auto">
          <AlertOctagon className="w-6 h-6" />
        </div>
        <div className="space-y-1">
          <h2 className="text-lg font-bold text-status-danger">
            {t.errorTitle}
          </h2>
          <p className="text-xs text-text-secondary">
            {error?.message || t.errorFallback}
          </p>
        </div>
        <button
          type="button"
          onClick={() => refetch()}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-status-danger text-white text-xs font-bold shadow-xs hover:opacity-90 active:scale-95 transition-all touch-manipulation cursor-pointer"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>{t.retry}</span>
        </button>
      </div>
    );
  }

  const currency = data?.currency || "ILS";
  const budget = data?.budget;
  const isSetupNeeded = Boolean(data?.isSetupNeeded || !budget);

  const effectivePeriodLabel =
    selectedPeriod === "current" ? t.currentCycleFallback : t.previousCycleFallback;

  const formattedPeriodDateRange =
    budget?.startDate && budget?.endDate
      ? `${formatDate(budget.startDate, { day: "numeric", month: "long", year: "numeric" }, locale)} — ${formatDate(budget.endDate, { day: "numeric", month: "long", year: "numeric" }, locale)}`
      : data?.periodDateRange || t.selectedPeriodFallback;

  const localizedBudgetThreshold = budget
    ? evaluateThreshold(
        budget.totalExpenses,
        budget.budgetAmount,
        locale === "ar" ? "الميزانية العامة" : "Overall Budget",
        getCurrencySymbol(currency, locale),
        locale
      )
    : null;
  const localizedWarningMessage = localizedBudgetThreshold?.message;

  return (
    <div className="space-y-6">
      {/* 3. Onboarding / Setup Card if budget is not configured */}
      {isSetupNeeded && (
        <div className="relative overflow-hidden p-6 rounded-3xl border border-brand-teal/30 bg-gradient-to-r from-brand-teal/10 via-brand-teal/5 to-transparent shadow-sm">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="space-y-1.5 min-w-0">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-brand-teal shrink-0" />
                <h3 className="text-base font-bold text-brand-primary dark:text-foreground">
                  {t.onboardingTitle}
                </h3>
              </div>
              <p className="text-xs text-text-secondary leading-relaxed">
                {t.onboardingDesc}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5 shrink-0 w-full sm:w-auto">
              <button
                type="button"
                onClick={() => setIsEditCycleModalOpen(true)}
                className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-brand-teal text-white text-xs font-bold hover:opacity-95 shadow-xs transition-all active:scale-95 touch-manipulation min-h-[44px] cursor-pointer"
              >
                <Wallet className="w-4 h-4" />
                <span>{t.setBudgetNow}</span>
              </button>
              <button
                type="button"
                onClick={openAddExpense}
                className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-border bg-surface text-text-primary text-xs font-semibold hover:bg-surface-muted transition-all active:scale-95 touch-manipulation min-h-[44px] cursor-pointer"
              >
                <PlusCircle className="w-4 h-4 text-brand-teal" />
                <span>{t.addFirstExpense}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 4. Threshold Warning Banner */}
      {budget && budget.status === "exceeded" && (
        <div
          role="alert"
          className="flex items-start gap-3 p-4 rounded-2xl bg-status-danger-bg border border-status-danger/40 text-status-danger shadow-xs animate-in fade-in duration-300"
        >
          <AlertOctagon className="w-5 h-5 shrink-0 mt-0.5" />
          <div className="space-y-0.5 text-xs">
            <p className="font-bold text-sm">
              {t.exceededTitle(budget.consumptionPercentage.toFixed(1))}
            </p>
            <p className="leading-relaxed opacity-90">
              {localizedWarningMessage ||
                t.exceededFallback(formatCurrency(Math.abs(budget.remainingBudget), { currencyCode: currency }))}
            </p>
          </div>
        </div>
      )}

      {budget && budget.status === "critical" && (
        <div
          role="alert"
          className="flex items-start gap-3 p-4 rounded-2xl bg-status-danger-bg/80 border border-status-danger/40 text-status-danger shadow-xs animate-in fade-in duration-300"
        >
          <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" />
          <div className="space-y-0.5 text-xs">
            <p className="font-bold text-sm">
              {t.criticalTitle(budget.consumptionPercentage.toFixed(1))}
            </p>
            <p className="leading-relaxed opacity-90">
              {localizedWarningMessage ||
                t.criticalFallback(formatCurrency(budget.remainingBudget, { currencyCode: currency }))}
            </p>
          </div>
        </div>
      )}

      {budget && budget.status === "approaching_limit" && (
        <div
          role="alert"
          className="flex items-start gap-3 p-4 rounded-2xl bg-status-warning-bg border border-status-warning/40 text-status-warning shadow-xs animate-in fade-in duration-300"
        >
          <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" />
          <div className="space-y-0.5 text-xs">
            <p className="font-bold text-sm">
              {t.approachingTitle(budget.consumptionPercentage.toFixed(1))}
            </p>
            <p className="leading-relaxed opacity-90">
              {localizedWarningMessage ||
                t.approachingFallback(formatCurrency(budget.remainingBudget, { currencyCode: currency }))}
            </p>
          </div>
        </div>
      )}

      {/* 5. Page Header with Period Selector & Quick Actions */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 pb-2">
        <div className="space-y-1">
          <div className="flex items-center gap-2.5">
            <h2 className="text-2xl font-extrabold tracking-tight text-brand-primary dark:text-foreground">
              {t.title}
            </h2>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-brand-primary/10 text-brand-primary dark:bg-brand-primary/30 dark:text-foreground font-medium">
              {effectivePeriodLabel}
            </span>
          </div>
          <p className="text-xs text-text-secondary">
            {t.periodHintPrefix}{formattedPeriodDateRange}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Dynamic Period Selector */}
          <PeriodSelector
            currentPeriodId={selectedPeriod}
            onSelectPeriod={setSelectedPeriod}
            currentLabel={t.currentCycleFallback}
            previousLabel={t.previousCycleFallback}
            hasPrevious={Boolean(data?.availableCycles?.previous)}
          />

          {/* Quick Action Buttons */}
          <QuickActions onOpenAddExpense={openAddExpense} />
        </div>
      </div>

      {/* 6. Four Authoritative Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4">
        {/* Card 1: Cycle Budget */}
        <StatCard
          title={t.cycleBudgetTitle}
          value={formatCurrency(budget?.budgetAmount || 0, { currencyCode: currency })}
          icon={Wallet}
          iconColorClass="text-brand-teal"
          iconBgClass="bg-brand-teal-light dark:bg-brand-teal/20"
          badge={
            selectedPeriod === "current" ? (
              <button
                type="button"
                onClick={() => setIsEditCycleModalOpen(true)}
                className="inline-flex items-center gap-1 text-[10px] sm:text-[11px] font-bold text-brand-teal hover:underline py-0.5 sm:py-1 px-1.5 sm:px-2.5 rounded-lg bg-brand-teal/10 hover:bg-brand-teal/20 transition-colors touch-manipulation cursor-pointer"
                title={t.editBtnTitle}
              >
                <Edit3 className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                <span>{t.editBtn}</span>
              </button>
            ) : (
              <Badge variant="neutral" size="sm">
                {t.previousCycleBadge}
              </Badge>
            )
          }
          hint={
            selectedPeriod === "current"
              ? t.cycleBudgetCurrentHint
              : t.cycleBudgetPreviousHint
          }
        />

        {/* Card 2: Total Expenses */}
        <StatCard
          title={t.totalExpensesTitle}
          value={formatCurrency(budget?.totalExpenses || 0, { currencyCode: currency })}
          secondaryValue={`(${budget ? budget.consumptionPercentage.toFixed(1) : "0.0"}%)`}
          icon={Receipt}
          iconColorClass="text-brand-primary dark:text-foreground"
          iconBgClass="bg-brand-primary/10 dark:bg-brand-primary/30"
          progressPercentage={budget ? budget.consumptionPercentage : 0}
          progressColorClass={
            budget?.status === "exceeded" || budget?.status === "critical"
              ? "bg-status-danger"
              : budget?.status === "approaching_limit"
              ? "bg-status-warning"
              : "bg-brand-teal"
          }
          hint={t.totalExpensesHint}
          badge={
            <Badge
              variant={
                budget?.status === "exceeded" || budget?.status === "critical"
                  ? "danger"
                  : budget?.status === "approaching_limit"
                  ? "warning"
                  : "success"
              }
              size="sm"
            >
              {budget?.status === "exceeded"
                ? t.badgeExceeded
                : budget?.status === "critical"
                ? t.badgeCritical
                : budget?.status === "approaching_limit"
                ? t.badgeApproaching
                : t.badgeWithinLimit}
            </Badge>
          }
        />

        {/* Card 3: Remaining Budget */}
        {(() => {
          const remaining = budget?.remainingBudget ?? 0;
          const isNegative = remaining < 0;
          const remainingPercentage =
            budget && budget.budgetAmount > 0
              ? Number(((remaining / budget.budgetAmount) * 100).toFixed(1))
              : 0;

          return (
            <StatCard
              title={isNegative ? t.deficitTitle : t.remainingTitle}
              value={formatCurrency(remaining, { currencyCode: currency })}
              secondaryValue={`(${remainingPercentage}%)`}
              icon={PiggyBank}
              iconColorClass={isNegative ? "text-status-danger" : "text-brand-gold"}
              iconBgClass={
                isNegative
                  ? "bg-status-danger-bg"
                  : "bg-brand-gold-light dark:bg-brand-gold/20"
              }
              progressPercentage={isNegative ? 0 : Math.max(0, remainingPercentage)}
              progressColorClass="bg-brand-gold"
              hint={
                isNegative
                  ? t.deficitHint(formatCurrency(Math.abs(remaining), { currencyCode: currency }))
                  : t.remainingHint
              }
              badge={
                <Badge variant={isNegative ? "danger" : "primary"} size="sm">
                  {isNegative ? t.deficitBadge : t.surplusBadge}
                </Badge>
              }
            />
          );
        })()}

        {/* Card 4: Overall Budget Status */}
        {(() => {
          const status = budget?.status ?? "no_limit";
          const isNormal = status === "within_limit";
          const isWarning = status === "approaching_limit";
          const isDanger = status === "critical" || status === "exceeded";

          return (
            <StatCard
              title={t.healthTitle}
              value={
                status === "within_limit"
                  ? t.healthOptimal
                  : status === "approaching_limit"
                  ? t.healthWarning
                  : status === "critical"
                  ? t.healthCritical
                  : status === "exceeded"
                  ? t.healthExceeded
                  : t.healthNoLimit
              }
              icon={isNormal ? ShieldCheck : isWarning ? AlertTriangle : AlertOctagon}
              iconColorClass={
                isNormal
                  ? "text-brand-teal"
                  : isWarning
                  ? "text-status-warning"
                  : isDanger
                  ? "text-status-danger"
                  : "text-text-muted"
              }
              iconBgClass={
                isNormal
                  ? "bg-brand-teal-light dark:bg-brand-teal/20"
                  : isWarning
                  ? "bg-status-warning-bg"
                  : isDanger
                  ? "bg-status-danger-bg"
                  : "bg-surface-muted"
              }
              badge={
                <Badge
                  variant={
                    isNormal ? "success" : isWarning ? "warning" : isDanger ? "danger" : "neutral"
                  }
                  size="sm"
                  dot
                >
                  {isNormal
                    ? t.healthBadgeNormal
                    : isWarning
                    ? t.healthBadgeWarning
                    : isDanger
                    ? t.healthBadgeDanger
                    : t.healthBadgeNone}
                </Badge>
              }
              hint={localizedWarningMessage || t.healthDefaultHint}
            />
          );
        })()}
      </div>

      {/* 7. Spending Distribution Chart & Category Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7">
          <SpendingChart
            data={data?.dailySpending || []}
            periodLabel={effectivePeriodLabel}
            currency={currency}
          />
        </div>
        <div className="lg:col-span-5">
          <CategorySpendingList
            categories={data?.categories || []}
            currency={currency}
          />
        </div>
      </div>

      {/* 8. Recent Expenses List */}
      <div>
        <RecentExpensesList
          expenses={data?.recentExpenses || []}
          currency={currency}
        />
      </div>

      {/* Modal for editing current cycle's budget independently */}
      <EditCycleBudgetModal
        isOpen={isEditCycleModalOpen}
        onClose={() => setIsEditCycleModalOpen(false)}
        initialAmount={budget?.budgetAmount || 5000}
        cycleId={data?.availableCycles?.[selectedPeriod]?.id}
        onSuccess={() => {
          invalidateDashboard();
          refetch();
        }}
      />
    </div>
  );
}
