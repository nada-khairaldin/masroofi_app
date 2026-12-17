"use client";

import * as React from "react";
import { FolderTree, ShieldCheck, AlertTriangle } from "lucide-react";
import { StatCard } from "@/components/ui/StatCard";
import { Badge } from "@/components/ui/Badge";
import { useLocale } from "@/features/i18n/localeStore";
import { CATEGORIES_COPY } from "@/features/i18n/translations/categories";
import { CategoriesSummaryData } from "../types";

export interface CategoriesSummaryProps {
  summary: CategoriesSummaryData;
}

export function CategoriesSummary({ summary }: CategoriesSummaryProps) {
  const { locale } = useLocale();
  const t = CATEGORIES_COPY[locale].summary;

  const limitCoveragePercent =
    summary.totalCategories > 0
      ? Math.round((summary.categoriesWithLimit / summary.totalCategories) * 100)
      : 0;

  const hasAlerts = summary.categoriesApproachingLimit > 0;

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 sm:gap-4">
      <StatCard
        title={t.totalTitle}
        value={String(summary.totalCategories)}
        secondaryValue={t.unit}
        icon={FolderTree}
        iconColorClass="text-brand-primary dark:text-foreground"
        iconBgClass="bg-brand-primary/10 dark:bg-brand-primary/30"
        badge={
          <Badge variant="primary" size="sm">
            {t.allBadge}
          </Badge>
        }
        hint={t.totalHint}
        className="p-3.5 sm:p-5"
      />

      <StatCard
        title={t.withLimitTitle}
        value={String(summary.categoriesWithLimit)}
        secondaryValue={`(${limitCoveragePercent}%)`}
        icon={ShieldCheck}
        iconColorClass="text-brand-teal"
        iconBgClass="bg-brand-teal-light dark:bg-brand-teal/20"
        badge={
          <Badge variant="success" size="sm">
            {t.withLimitBadge}
          </Badge>
        }
        hint={t.withLimitHint}
        className="p-3.5 sm:p-5"
      />

      <StatCard
        title={t.approachingTitle}
        value={String(summary.categoriesApproachingLimit)}
        secondaryValue={
          summary.categoriesExceededLimit > 0
            ? t.exceededCount(summary.categoriesExceededLimit)
            : undefined
        }
        icon={AlertTriangle}
        iconColorClass={hasAlerts ? "text-status-warning" : "text-brand-teal"}
        iconBgClass={
          hasAlerts ? "bg-status-warning-bg" : "bg-brand-teal-light dark:bg-brand-teal/20"
        }
        badge={
          <Badge variant={hasAlerts ? "warning" : "success"} size="sm" dot>
            {hasAlerts ? t.highUsageBadge : t.safeBadge}
          </Badge>
        }
        hint={t.approachingHint}
        className="col-span-2 sm:col-span-1 p-3.5 sm:p-5"
      />
    </div>
  );
}
