"use client";

import * as React from "react";
import { Modal } from "@/components/ui/Modal";
import { CategoryItem } from "../types";
import { CategoryIcon } from "./CategoryIcon";
import { formatCurrency } from "@/lib/formatters/formatCurrency";
import { useLocale } from "@/features/i18n/localeStore";
import { CATEGORIES_COPY } from "@/features/i18n/translations/categories";
import { Loader2, Sliders } from "lucide-react";
import { cn } from "@/lib/utils";

export interface QuickEditLimitModalProps {
  isOpen: boolean;
  onClose: () => void;
  category: CategoryItem | null;
  onUpdateLimit: (categoryId: string, newLimit: number | null) => Promise<void> | void;
}

interface QuickEditLimitFormProps {
  category: CategoryItem;
  onClose: () => void;
  onUpdateLimit: (categoryId: string, newLimit: number | null) => Promise<void> | void;
}

function QuickEditLimitForm({ category, onClose, onUpdateLimit }: QuickEditLimitFormProps) {
  const { locale } = useLocale();
  const t = CATEGORIES_COPY[locale].quickLimitModal;
  const [limitValue, setLimitValue] = React.useState<string>(() =>
    category.limit !== null && category.limit !== undefined ? String(category.limit) : ""
  );
  const [error, setError] = React.useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const trimmed = limitValue.trim();
    let parsedLimit: number | null = null;

    if (trimmed !== "") {
      const num = Number(trimmed);
      if (isNaN(num) || num <= 0) {
        setError(t.invalidLimit);
        return;
      }
      parsedLimit = num;
    }

    try {
      setIsSubmitting(true);
      await onUpdateLimit(category.id, parsedLimit);
      onClose();
    } catch {
      // handled
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 pt-1">
      <div className="flex items-center gap-3 p-3 rounded-2xl border border-border bg-surface-muted/40">
        <CategoryIcon iconName={category.icon} color={category.color} size="md" />
        <div className="min-w-0">
          <div className="text-xs sm:text-sm font-bold text-text-primary truncate">{category.name}</div>
          <div className="text-[11px] text-text-muted mt-0.5">
            {t.actualSpentPrefix}
            {category.spent !== null ? formatCurrency(category.spent) : t.unavailable}
          </div>
        </div>
      </div>

      <div className="space-y-1">
        <div className="flex items-center justify-between">
          <label htmlFor="quick-limit-input" className="block text-xs font-bold text-text-primary">
            {t.newLimitLabel}
          </label>
          <span className="text-[11px] text-text-muted">{t.currencyHint}</span>
        </div>
        <input
          id="quick-limit-input"
          type="number"
          step="any"
          min="0"
          value={limitValue}
          onChange={(e) => setLimitValue(e.target.value)}
          placeholder={t.placeholder}
          className={cn(
            "w-full px-3.5 h-11 sm:h-10 rounded-xl border bg-surface-muted/30 text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-brand-teal transition-all",
            error ? "border-status-danger" : "border-border"
          )}
          disabled={isSubmitting}
          autoFocus
        />
        {error ? (
          <p className="text-[11px] text-status-danger mt-1">{error}</p>
        ) : (
          <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{t.emptyNote}</p>
        )}
      </div>

      <div className="space-y-1.5">
        <span className="text-[11px] font-bold text-text-muted">{t.quickPresets}</span>
        <div className="flex flex-wrap gap-2">
          {[500, 1000, 1500, 2000, 3000].map((amt) => (
            <button
              key={amt}
              type="button"
              onClick={() => setLimitValue(String(amt))}
              className="px-3 py-1.5 min-h-[38px] rounded-xl border border-border bg-surface-muted/50 text-xs font-bold text-text-secondary hover:text-text-primary hover:border-brand-teal active:scale-95 transition-all touch-manipulation cursor-pointer"
            >
              {formatCurrency(amt)}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setLimitValue("")}
            className="px-3 py-1.5 min-h-[38px] rounded-xl border border-border bg-surface-muted/50 text-xs font-bold text-text-muted hover:text-status-warning active:scale-95 transition-all touch-manipulation cursor-pointer"
          >
            {t.removeLimit}
          </button>
        </div>
      </div>

      <div className="flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-end gap-2.5 pt-3 border-t border-border mt-4">
        <button
          type="button"
          onClick={onClose}
          disabled={isSubmitting}
          className="w-full sm:w-auto h-11 sm:h-10 px-5 rounded-xl border border-border bg-surface text-text-secondary hover:text-foreground hover:bg-surface-muted text-xs sm:text-sm font-semibold transition-colors active:scale-95 cursor-pointer"
        >
          {t.cancel}
        </button>
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full sm:w-auto h-11 sm:h-10 inline-flex items-center justify-center gap-2 px-6 rounded-xl bg-brand-primary text-white text-xs sm:text-sm font-bold hover:bg-brand-primary-hover dark:bg-brand-teal dark:hover:bg-brand-teal/90 shadow-sm transition-all active:scale-95 disabled:opacity-50 cursor-pointer"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
              <span>{t.saving}</span>
            </>
          ) : (
            <>
              <Sliders className="w-3.5 h-3.5" />
              <span>{t.saveLimit}</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
}

export function QuickEditLimitModal({
  isOpen,
  onClose,
  category,
  onUpdateLimit,
}: QuickEditLimitModalProps) {
  const { locale } = useLocale();
  const t = CATEGORIES_COPY[locale].quickLimitModal;

  if (!category) return null;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={t.title}
      description={t.description(category.name)}
      className="max-w-md"
    >
      <QuickEditLimitForm
        key={category.id}
        category={category}
        onClose={onClose}
        onUpdateLimit={onUpdateLimit}
      />
    </Modal>
  );
}
