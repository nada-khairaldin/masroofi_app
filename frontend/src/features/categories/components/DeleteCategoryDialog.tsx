"use client";

import * as React from "react";
import { Modal } from "@/components/ui/Modal";
import { CategoryItem } from "../types";
import { CategoryIcon } from "./CategoryIcon";
import { useLocale } from "@/features/i18n/localeStore";
import { CATEGORIES_COPY } from "@/features/i18n/translations/categories";
import { AlertTriangle, Trash2, Loader2, ShieldAlert } from "lucide-react";

export interface DeleteCategoryDialogProps {
  isOpen: boolean;
  onClose: () => void;
  category: CategoryItem | null;
  onConfirmDelete: (categoryId: string) => Promise<void> | void;
}

export function DeleteCategoryDialog({
  isOpen,
  onClose,
  category,
  onConfirmDelete,
}: DeleteCategoryDialogProps) {
  const { locale } = useLocale();
  const t = CATEGORIES_COPY[locale].deleteDialog;
  const [isDeleting, setIsDeleting] = React.useState(false);

  if (!category) return null;

  const hasExpenses = (category.transactionCount ?? 0) > 0;

  const handleDelete = async () => {
    try {
      setIsDeleting(true);
      await onConfirmDelete(category.id);
      onClose();
    } catch {
      // handled
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={t.title}
      description={t.description}
      className="max-w-md"
    >
      <div className="space-y-4 pt-1">
        <div className="flex items-center gap-3 p-3 rounded-2xl border border-border bg-surface-muted/40">
          <CategoryIcon iconName={category.icon} color={category.color} size="md" />
          <div className="min-w-0">
            <div className="text-xs sm:text-sm font-bold text-text-primary truncate">{category.name}</div>
            <div className="text-[11px] text-text-muted mt-0.5">
              {hasExpenses
                ? t.hasTransactions(category.transactionCount ?? 0)
                : t.noTransactions}
            </div>
          </div>
        </div>

        <div className="p-3.5 rounded-2xl border border-status-warning/30 bg-status-warning-bg/50 text-xs text-text-primary space-y-1.5 leading-relaxed">
          <div className="flex items-center gap-2 font-bold text-status-warning">
            <AlertTriangle className="w-4 h-4 shrink-0" />
            <span>{t.warningTitle}</span>
          </div>
          <p className="text-text-secondary leading-relaxed text-[11px] sm:text-xs">
            {t.warningDesc}
          </p>
        </div>

        <div className="flex items-start gap-2 text-[11px] text-text-muted px-1">
          <ShieldAlert className="w-4 h-4 text-brand-teal shrink-0 mt-0.5" />
          <span className="leading-relaxed">{t.integrityNote}</span>
        </div>

        <div className="flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-end gap-2.5 pt-3 border-t border-border mt-4">
          <button
            type="button"
            onClick={onClose}
            disabled={isDeleting}
            className="w-full sm:w-auto h-11 sm:h-10 px-5 rounded-xl border border-border bg-surface text-text-secondary hover:text-foreground hover:bg-surface-muted text-xs sm:text-sm font-semibold transition-colors active:scale-95 cursor-pointer"
          >
            {t.cancel}
          </button>
          <button
            type="button"
            onClick={handleDelete}
            disabled={isDeleting}
            className="w-full sm:w-auto h-11 sm:h-10 inline-flex items-center justify-center gap-2 px-6 rounded-xl bg-status-danger text-white text-xs sm:text-sm font-bold hover:bg-status-danger/90 shadow-sm transition-all active:scale-95 disabled:opacity-50 cursor-pointer"
          >
            {isDeleting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>{t.deleting}</span>
              </>
            ) : (
              <>
                <Trash2 className="w-4 h-4" />
                <span>{t.confirmDelete}</span>
              </>
            )}
          </button>
        </div>
      </div>
    </Modal>
  );
}
