"use client";

import * as React from "react";
import { Search, X, SlidersHorizontal, ArrowUpDown } from "lucide-react";
import { SpendingLimitFilter, CategorySortOption } from "../types";
import { useLocale } from "@/features/i18n/localeStore";
import { CATEGORIES_COPY } from "@/features/i18n/translations/categories";
import { cn } from "@/lib/utils";

export interface CategoriesToolbarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  activeFilter: SpendingLimitFilter;
  onFilterChange: (filter: SpendingLimitFilter) => void;
  activeSort: CategorySortOption;
  onSortChange: (sort: CategorySortOption) => void;
  totalCount: number;
  filteredCount: number;
  onResetFilters: () => void;
}

export function CategoriesToolbar({
  searchQuery,
  onSearchChange,
  activeFilter,
  onFilterChange,
  activeSort,
  onSortChange,
  totalCount,
  filteredCount,
  onResetFilters,
}: CategoriesToolbarProps) {
  const { locale } = useLocale();
  const t = CATEGORIES_COPY[locale].toolbar;

  const filterOptions: { id: SpendingLimitFilter; label: string }[] = [
    { id: "all", label: t.filters.all },
    { id: "with_limit", label: t.filters.with_limit },
    { id: "without_limit", label: t.filters.without_limit },
    { id: "approaching_limit", label: t.filters.approaching_limit },
    { id: "exceeded_limit", label: t.filters.exceeded_limit },
  ];

  const sortOptions: { id: CategorySortOption; label: string }[] = [
    { id: "name", label: t.sorts.name },
    { id: "highest_spent", label: t.sorts.highest_spent },
    { id: "closest_limit", label: t.sorts.closest_limit },
  ];

  const hasActiveFilters = searchQuery.trim() !== "" || activeFilter !== "all" || activeSort !== "name";

  return (
    <div className="space-y-3 p-3.5 sm:p-4 rounded-2xl border border-border bg-surface text-foreground shadow-xs">
      {/* Top row: Search input + Sorting selector */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5 sm:gap-3">
        <div className="relative flex-1">
          <Search
            className="w-4 h-4 absolute start-3.5 top-1/2 -translate-y-1/2 text-text-muted pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder={t.searchPlaceholder}
            aria-label={t.searchAria}
            className="w-full ps-10 pe-10 h-11 sm:h-10 rounded-xl border border-border bg-surface-muted/40 text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-brand-teal focus:border-transparent transition-all"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange("")}
              className="absolute end-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-lg flex items-center justify-center text-text-muted hover:text-foreground hover:bg-surface-muted active:scale-95 transition-all cursor-pointer"
              aria-label={t.clearSearchAria}
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="flex items-center gap-2 shrink-0 justify-between sm:justify-end">
          <div className="flex items-center gap-1.5 text-xs text-text-secondary">
            <ArrowUpDown className="w-3.5 h-3.5 text-text-muted shrink-0" aria-hidden="true" />
            <label htmlFor="category-sort" className="hidden md:inline font-semibold">
              {t.sortLabel}
            </label>
            <select
              id="category-sort"
              value={activeSort}
              onChange={(e) => onSortChange(e.target.value as CategorySortOption)}
              className="h-10 py-1.5 px-3 rounded-xl border border-border bg-surface-muted/40 text-xs font-semibold text-text-primary focus:outline-none focus:ring-2 focus:ring-brand-teal cursor-pointer"
            >
              {sortOptions.map((opt) => (
                <option key={opt.id} value={opt.id}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          <span className="text-[11px] font-bold text-text-muted bg-surface-muted px-2.5 py-2 rounded-xl shrink-0">
            {t.countOf(filteredCount, totalCount)}
          </span>
        </div>
      </div>

      {/* Bottom row: Horizontally scrollable Filter Chips + Clear Action */}
      <div className="flex items-center justify-between gap-2 pt-2 border-t border-border-subtle">
        <div
          className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5 -mx-1 px-1 sm:flex-wrap sm:overflow-visible flex-1"
          role="group"
          aria-label={t.filterGroupAria}
        >
          <span className="text-[11px] font-bold text-text-muted me-1 shrink-0 flex items-center gap-1">
            <SlidersHorizontal className="w-3 h-3" />
            <span>{t.statusLabel}</span>
          </span>

          {filterOptions.map((filter) => {
            const isActive = activeFilter === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                onClick={() => onFilterChange(filter.id)}
                className={cn(
                  "px-3 py-1.5 min-h-[36px] rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 transition-all focus:outline-none focus:ring-2 focus:ring-brand-teal active:scale-95 touch-manipulation cursor-pointer",
                  isActive
                    ? "bg-brand-primary text-white shadow-xs dark:bg-brand-teal dark:text-white font-bold"
                    : "bg-surface-muted/60 text-text-secondary hover:bg-surface-muted hover:text-foreground"
                )}
                aria-pressed={isActive}
              >
                {filter.label}
              </button>
            );
          })}
        </div>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={onResetFilters}
            className="inline-flex items-center gap-1 text-xs text-status-warning hover:text-status-warning/80 font-bold px-2.5 py-1.5 min-h-[36px] rounded-xl hover:bg-status-warning-bg active:scale-95 transition-all shrink-0 cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
            <span>{t.clearBtn}</span>
          </button>
        )}
      </div>
    </div>
  );
}
