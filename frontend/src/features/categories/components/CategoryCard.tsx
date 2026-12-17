"use client";

import * as React from "react";
import {
  MoreVertical,
  Pencil,
  Sliders,
  Trash2,
  AlertTriangle,
  AlertCircle,
  CheckCircle2,
  HelpCircle,
  Receipt,
} from "lucide-react";
import { CategoryItem } from "../types";
import {
  calculateSpendingPercentage,
  getCategoryStatus,
  getCategoryRemaining,
} from "../utils/categoryCalculations";
import { CategoryIcon } from "./CategoryIcon";
import { Badge } from "@/components/ui/Badge";
import { formatCurrency } from "@/lib/formatters/formatCurrency";
import { useLocale } from "@/features/i18n/localeStore";
import { CATEGORIES_COPY } from "@/features/i18n/translations/categories";
import { cn } from "@/lib/utils";

export interface CategoryCardProps {
  category: CategoryItem;
  onEdit: (category: CategoryItem) => void;
  onEditLimit: (category: CategoryItem) => void;
  onDelete: (category: CategoryItem) => void;
}

export function CategoryCard({
  category,
  onEdit,
  onEditLimit,
  onDelete,
}: CategoryCardProps) {
  const { locale } = useLocale();
  const t = CATEGORIES_COPY[locale].card;
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const menuRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsMenuOpen(false);
      }
    }
    if (isMenuOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isMenuOpen]);

  const hasLimit = category.limit !== null && category.limit !== undefined && category.limit > 0;
  const hasSpent = category.spent !== null && category.spent !== undefined;
  const status = getCategoryStatus(category.spent, category.limit);
  const percentage = calculateSpendingPercentage(category.spent, category.limit);
  const remainingData = getCategoryRemaining(category.spent, category.limit);

  let statusBadge = null;
  let progressBgColor = "bg-brand-teal";

  if (status === "unavailable") {
    statusBadge = (
      <Badge variant="neutral" size="sm">
        <HelpCircle className="w-3 h-3 me-1 inline-block" />
        {t.unavailable}
      </Badge>
    );
  } else if (!hasLimit) {
    statusBadge = (
      <Badge variant="neutral" size="sm">
        {t.noLimit}
      </Badge>
    );
  } else if (status === "exceeded") {
    progressBgColor = "bg-status-danger";
    statusBadge = (
      <Badge variant="danger" size="sm" dot>
        <AlertCircle className="w-3 h-3 me-1 inline-block" />
        {t.exceeded((percentage ?? 0).toFixed(0))}
      </Badge>
    );
  } else if (status === "warning") {
    progressBgColor = percentage && percentage >= 95 ? "bg-status-danger" : "bg-status-warning";
    statusBadge = (
      <Badge variant="warning" size="sm" dot>
        <AlertTriangle className="w-3 h-3 me-1 inline-block" />
        {t.approaching((percentage ?? 0).toFixed(0))}
      </Badge>
    );
  } else {
    progressBgColor = "bg-brand-teal";
    statusBadge = (
      <Badge variant="success" size="sm">
        <CheckCircle2 className="w-3 h-3 me-1 inline-block" />
        {t.normal((percentage ?? 0).toFixed(0))}
      </Badge>
    );
  }

  return (
    <div
      className={cn(
        "group relative flex flex-col justify-between p-3.5 sm:p-5 rounded-2xl border border-border bg-surface text-foreground shadow-xs hover:shadow-sm hover:border-brand-teal/40 transition-all",
        status === "exceeded" && "border-status-danger/40 dark:border-status-danger/30"
      )}
    >
      {/* Top row: Category Icon + Title & Contextual Menu */}
      <div>
        <div className="flex items-start justify-between gap-2.5 sm:gap-3 mb-2 sm:mb-3">
          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
            <CategoryIcon
              iconName={category.icon}
              color={category.color}
              size="sm"
              className="sm:w-10 sm:h-10 shrink-0"
            />
            <div className="min-w-0">
              <h3 className="text-xs sm:text-sm font-bold text-brand-primary dark:text-foreground truncate">
                {category.name}
              </h3>
              <div className="flex items-center gap-1.5 mt-0.5">
                {typeof category.transactionCount === "number" ? (
                  <span className="text-[10px] sm:text-[11px] text-text-muted flex items-center gap-1">
                    <Receipt className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-text-muted" />
                    <span>
                      {category.transactionCount > 0
                        ? t.transactionsCount(category.transactionCount)
                        : t.noTransactions}
                    </span>
                  </span>
                ) : null}
              </div>
            </div>
          </div>

          <div className="relative shrink-0" ref={menuRef}>
            <button
              type="button"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="w-10 h-10 min-w-[40px] min-h-[40px] rounded-xl flex items-center justify-center text-text-muted hover:text-foreground hover:bg-surface-muted active:scale-95 transition-all focus:outline-none focus:ring-2 focus:ring-brand-teal cursor-pointer"
              aria-expanded={isMenuOpen}
              aria-label={t.menuAria(category.name)}
            >
              <MoreVertical className="w-4 h-4" />
            </button>

            {isMenuOpen && (
              <div
                className="absolute end-0 top-full mt-1.5 w-48 rounded-2xl border border-border bg-surface p-1.5 shadow-xl z-20 animate-in fade-in zoom-in-95 duration-150"
                role="menu"
              >
                <button
                  type="button"
                  onClick={() => {
                    setIsMenuOpen(false);
                    onEdit(category);
                  }}
                  className="w-full min-h-[44px] flex items-center gap-2.5 px-3 py-2.5 text-xs font-semibold text-text-primary hover:bg-surface-muted rounded-xl transition-colors text-start active:bg-surface-muted/80 cursor-pointer"
                  role="menuitem"
                >
                  <Pencil className="w-4 h-4 text-brand-teal" />
                  <span>{t.editCategory}</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setIsMenuOpen(false);
                    onEditLimit(category);
                  }}
                  className="w-full min-h-[44px] flex items-center gap-2.5 px-3 py-2.5 text-xs font-semibold text-text-primary hover:bg-surface-muted rounded-xl transition-colors text-start active:bg-surface-muted/80 cursor-pointer"
                  role="menuitem"
                >
                  <Sliders className="w-4 h-4 text-brand-gold" />
                  <span>{t.editLimit}</span>
                </button>

                <div className="my-1 border-t border-border-subtle" />

                <button
                  type="button"
                  onClick={() => {
                    setIsMenuOpen(false);
                    onDelete(category);
                  }}
                  className="w-full min-h-[44px] flex items-center gap-2.5 px-3 py-2.5 text-xs font-semibold text-status-danger hover:bg-status-danger-bg rounded-xl transition-colors text-start active:bg-status-danger-bg/80 cursor-pointer"
                  role="menuitem"
                >
                  <Trash2 className="w-4 h-4" />
                  <span>{t.deleteCategory}</span>
                </button>
              </div>
            )}
          </div>
        </div>

        {category.description && (
          <p className="text-xs text-text-secondary leading-relaxed mb-4 line-clamp-2">
            {category.description}
          </p>
        )}
      </div>

      <div className="space-y-2 sm:space-y-3 pt-2 border-t border-border-subtle/80 mt-auto">
        <div className="flex items-end justify-between gap-2">
          <div>
            <div className="text-[10px] sm:text-[11px] text-text-muted mb-0.5">{t.actualSpent}</div>
            <div className="text-sm sm:text-base font-extrabold tracking-tight text-brand-primary dark:text-foreground">
              {hasSpent ? formatCurrency(category.spent!) : (
                <span className="text-text-muted text-xs font-normal">{t.unavailable}</span>
              )}
            </div>
          </div>

          <div className="text-end">
            <div className="text-[10px] sm:text-[11px] text-text-muted mb-0.5">{t.financialLimit}</div>
            <div className="text-[11px] sm:text-xs font-bold text-text-secondary">
              {hasLimit ? formatCurrency(category.limit!) : t.noLimit}
            </div>
          </div>
        </div>

        {hasLimit && percentage !== null ? (
          <div className="space-y-1 pt-0.5">
            <div className="flex items-center justify-between text-[10px] sm:text-[11px]">
              <span className="text-text-muted truncate max-w-[140px] sm:max-w-none">
                {remainingData?.isExceeded ? (
                  <span className="text-status-danger font-semibold">
                    {t.exceededBy(formatCurrency(remainingData.amount))}
                  </span>
                ) : (
                  <span>{t.remaining(formatCurrency(remainingData?.amount ?? 0))}</span>
                )}
              </span>
              <span className="font-bold text-text-primary shrink-0">
                {percentage.toFixed(1)}%
              </span>
            </div>

            <div className="w-full bg-surface-muted rounded-full h-1.5 sm:h-2 overflow-hidden relative">
              <div
                className={cn("h-full rounded-full transition-all duration-500", progressBgColor)}
                style={{ width: `${Math.min(100, Math.max(0, percentage))}%` }}
                role="progressbar"
                aria-valuenow={Math.round(percentage)}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label={t.progressAria(category.name)}
              />
            </div>
          </div>
        ) : null}

        <div className="flex items-center justify-between pt-1">
          <span className="text-[11px] text-text-muted">{t.budgetStatus}</span>
          <div>{statusBadge}</div>
        </div>
      </div>
    </div>
  );
}
