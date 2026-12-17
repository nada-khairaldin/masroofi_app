"use client";

import * as React from "react";
import { useForm, Controller, useWatch, Control } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Modal } from "@/components/ui/Modal";
import { CategoryItem } from "../types";
import {
  createCategoryFormSchema,
  CategoryFormValues,
} from "../schemas";
import {
  AVAILABLE_ICONS,
  AVAILABLE_COLORS,
  CategoryIcon,
} from "./CategoryIcon";
import { formatCurrency } from "@/lib/formatters/formatCurrency";
import { useLocale } from "@/features/i18n/localeStore";
import { CATEGORIES_COPY } from "@/features/i18n/translations/categories";
import { Check, Loader2, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

export interface CategoryFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  categoryToEdit?: CategoryItem | null;
  existingCategories: CategoryItem[];
  onSubmitCategory: (data: {
    name: string;
    icon: string;
    color: string;
    description?: string;
    limit: number | null;
  }) => Promise<void> | void;
}

interface CategoryFormContentProps {
  categoryToEdit?: CategoryItem | null;
  existingCategories: CategoryItem[];
  onClose: () => void;
  onSubmitCategory: (data: {
    name: string;
    icon: string;
    color: string;
    description?: string;
    limit: number | null;
  }) => Promise<void> | void;
}

function LiveCategoryPreview({ control }: { control: Control<CategoryFormValues> }) {
  const { locale } = useLocale();
  const t = CATEGORIES_COPY[locale].formModal;
  const name = useWatch({ control, name: "name" }) || "";
  const icon = useWatch({ control, name: "icon" }) || "ShoppingCart";
  const color = useWatch({ control, name: "color" }) || "#16856B";
  const limit = useWatch({ control, name: "limit" });

  return (
    <div className="flex items-center gap-3 p-3 rounded-2xl border border-border bg-surface-muted/40">
      <CategoryIcon iconName={icon} color={color} size="md" />
      <div className="min-w-0">
        <span className="text-xs sm:text-sm font-bold text-text-primary block truncate">
          {name.trim() || t.previewDefaultName}
        </span>
        <span className="text-[11px] text-text-muted block truncate">
          {typeof limit === "number" && limit > 0
            ? t.previewWithLimit(formatCurrency(limit))
            : t.previewNoLimit}
        </span>
      </div>
      <span className="ms-auto text-[11px] text-brand-teal bg-brand-teal/10 px-2 py-0.5 rounded-md shrink-0 flex items-center gap-1 font-semibold">
        <Sparkles className="w-3 h-3" />
        {t.previewBadge}
      </span>
    </div>
  );
}

function CategoryFormContent({
  categoryToEdit,
  existingCategories,
  onClose,
  onSubmitCategory,
}: CategoryFormContentProps) {
  const { locale } = useLocale();
  const catCopy = CATEGORIES_COPY[locale];
  const t = catCopy.formModal;
  const isEditing = Boolean(categoryToEdit);
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [duplicateError, setDuplicateError] = React.useState<string | null>(null);

  const schema = React.useMemo(() => createCategoryFormSchema(locale), [locale]);

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<CategoryFormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: categoryToEdit?.name ?? "",
      icon: categoryToEdit?.icon ?? "ShoppingCart",
      color: categoryToEdit?.color ?? "#16856B",
      description: categoryToEdit?.description ?? "",
      limit: categoryToEdit?.limit ?? null,
    },
  });

  const onFormSubmit = async (data: CategoryFormValues) => {
    setDuplicateError(null);
    const trimmedName = data.name.trim();

    const isDuplicate = existingCategories.some(
      (cat) =>
        cat.name.trim().toLowerCase() === trimmedName.toLowerCase() &&
        cat.id !== categoryToEdit?.id
    );

    if (isDuplicate) {
      setDuplicateError(t.duplicateError);
      return;
    }

    try {
      setIsSubmitting(true);
      await onSubmitCategory({
        name: trimmedName,
        icon: data.icon,
        color: data.color,
        description: data.description?.trim() || undefined,
        limit: typeof data.limit === "number" ? data.limit : null,
      });
      onClose();
    } catch {
      // Error handled by caller
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-4 pt-1">
      <LiveCategoryPreview control={control} />

      <div className="space-y-1">
        <label htmlFor="category-name-input" className="block text-xs font-bold text-text-primary">
          {t.nameLabel} <span className="text-status-danger">*</span>
        </label>
        <input
          id="category-name-input"
          type="text"
          {...register("name")}
          placeholder={t.namePlaceholder}
          className={cn(
            "w-full px-3.5 h-11 sm:h-10 rounded-xl border bg-surface-muted/30 text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-brand-teal transition-all",
            errors.name || duplicateError ? "border-status-danger" : "border-border"
          )}
          disabled={isSubmitting}
        />
        {errors.name && (
          <p className="text-[11px] text-status-danger mt-1">{errors.name.message}</p>
        )}
        {duplicateError && (
          <p className="text-[11px] text-status-danger mt-1">{duplicateError}</p>
        )}
      </div>

      <div className="space-y-1.5">
        <label className="block text-xs font-bold text-text-primary">
          {t.colorLabel}
        </label>
        <Controller
          name="color"
          control={control}
          render={({ field }) => (
            <div className="flex flex-wrap items-center gap-2.5 p-1" role="radiogroup" aria-label={t.colorGroupAria}>
              {AVAILABLE_COLORS.map((col) => {
                const isSelected = field.value === col.hex;
                const colorLabel = catCopy.colorLabels[col.hex] || col.nameAr;
                return (
                  <button
                    key={col.hex}
                    type="button"
                    onClick={() => field.onChange(col.hex)}
                    className={cn(
                      "w-8 h-8 rounded-full flex items-center justify-center transition-all focus:outline-none focus:ring-2 focus:ring-brand-teal active:scale-95 touch-manipulation cursor-pointer",
                      isSelected ? "scale-110 ring-2 ring-offset-2 ring-brand-teal shadow-xs" : "hover:scale-105 opacity-85 hover:opacity-100"
                    )}
                    style={{ backgroundColor: col.hex }}
                    aria-label={colorLabel}
                    aria-checked={isSelected}
                    role="radio"
                  >
                    {isSelected && <Check className="w-4 h-4 text-white stroke-[3]" />}
                  </button>
                );
              })}
            </div>
          )}
        />
      </div>

      <div className="space-y-1.5">
        <label className="block text-xs font-bold text-text-primary">
          {t.iconLabel} <span className="text-status-danger">*</span>
        </label>
        <Controller
          name="icon"
          control={control}
          render={({ field }) => (
            <div
              className="grid grid-cols-5 sm:grid-cols-8 gap-2 p-2.5 rounded-2xl border border-border bg-surface-muted/20 max-h-48 overflow-y-auto"
              role="radiogroup"
              aria-label={t.iconGroupAria}
            >
              {Object.entries(AVAILABLE_ICONS).map(([key, item]) => {
                const Icon = item.icon;
                const isSelected = field.value === key;
                const iconLabel = catCopy.iconLabels[key] || item.labelAr;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => field.onChange(key)}
                    title={iconLabel}
                    className={cn(
                      "min-w-[44px] min-h-[44px] flex flex-col items-center justify-center p-2 rounded-xl transition-all focus:outline-none focus:ring-2 focus:ring-brand-teal active:scale-95 touch-manipulation cursor-pointer",
                      isSelected
                        ? "bg-brand-primary text-white shadow-xs dark:bg-brand-teal"
                        : "hover:bg-surface-muted text-text-secondary hover:text-text-primary"
                    )}
                    aria-label={iconLabel}
                    aria-checked={isSelected}
                    role="radio"
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                  </button>
                );
              })}
            </div>
          )}
        />
        {errors.icon && (
          <p className="text-[11px] text-status-danger mt-1">{errors.icon.message}</p>
        )}
      </div>

      <div className="space-y-1">
        <div className="flex items-center justify-between">
          <label htmlFor="category-limit-input" className="block text-xs font-bold text-text-primary">
            {t.limitLabel}
          </label>
          <span className="text-[11px] text-text-muted">{t.limitHintRight}</span>
        </div>
        <Controller
          name="limit"
          control={control}
          render={({ field }) => (
            <input
              id="category-limit-input"
              type="number"
              step="any"
              min="0"
              value={field.value === null || field.value === undefined ? "" : field.value}
              onChange={(e) => {
                const val = e.target.value.trim();
                field.onChange(val === "" ? null : Number(val));
              }}
              placeholder={t.limitPlaceholder}
              className={cn(
                "w-full px-3.5 h-11 sm:h-10 rounded-xl border bg-surface-muted/30 text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-brand-teal transition-all",
                errors.limit ? "border-status-danger" : "border-border"
              )}
              disabled={isSubmitting}
            />
          )}
        />
        <p className="text-[11px] text-text-muted leading-relaxed">{t.limitNote}</p>
        {errors.limit && (
          <p className="text-[11px] text-status-danger mt-1">{errors.limit.message}</p>
        )}
      </div>

      <div className="space-y-1">
        <label htmlFor="category-desc-input" className="block text-xs font-bold text-text-primary">
          {t.descriptionLabel}
        </label>
        <textarea
          id="category-desc-input"
          rows={2}
          {...register("description")}
          placeholder={t.descriptionPlaceholder}
          className="w-full px-3.5 py-2.5 rounded-xl border border-border bg-surface-muted/30 text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-brand-teal transition-all resize-none"
          disabled={isSubmitting}
        />
        {errors.description && (
          <p className="text-[11px] text-status-danger mt-1">{errors.description.message}</p>
        )}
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
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>{t.saving}</span>
            </>
          ) : (
            <span>{isEditing ? t.saveChanges : t.addCategory}</span>
          )}
        </button>
      </div>
    </form>
  );
}

export function CategoryFormModal({
  isOpen,
  onClose,
  categoryToEdit,
  existingCategories,
  onSubmitCategory,
}: CategoryFormModalProps) {
  const { locale } = useLocale();
  const t = CATEGORIES_COPY[locale].formModal;

  if (!isOpen) return null;

  const isEditing = Boolean(categoryToEdit);

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={isEditing ? t.editTitle : t.createTitle}
      description={isEditing ? t.editDesc : t.createDesc}
      className="max-w-xl"
    >
      <CategoryFormContent
        key={categoryToEdit?.id ?? "new"}
        categoryToEdit={categoryToEdit}
        existingCategories={existingCategories}
        onClose={onClose}
        onSubmitCategory={onSubmitCategory}
      />
    </Modal>
  );
}
