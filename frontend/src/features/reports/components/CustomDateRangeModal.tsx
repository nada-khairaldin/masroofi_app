"use client";

import React, { useState } from "react";
import { Modal } from "@/components/ui/Modal";
import { AlertCircle } from "lucide-react";
import { formatDateToISO } from "@/lib/formatters/formatDate";
import { useLocale } from "@/features/i18n/localeStore";
import { REPORTS_COPY } from "@/features/i18n/translations/reports";

interface CustomDateRangeModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentStartDate?: string;
  currentEndDate?: string;
  onApply: (startDate: string, endDate: string) => void;
}

export function CustomDateRangeModal({
  isOpen,
  onClose,
  currentStartDate,
  currentEndDate,
  onApply,
}: CustomDateRangeModalProps) {
  const { locale } = useLocale();
  const copy = REPORTS_COPY[locale].customModal;
  const [startDate, setStartDate] = useState<string>("");
  const [endDate, setEndDate] = useState<string>("");
  const [error, setError] = useState<string | null>(null);
  const modalResetKey = isOpen ? `${currentStartDate ?? ""}|${currentEndDate ?? ""}` : "closed";
  const [prevModalResetKey, setPrevModalResetKey] = useState<string>(modalResetKey);

  if (modalResetKey !== prevModalResetKey) {
    setPrevModalResetKey(modalResetKey);
    if (isOpen) {
      if (currentStartDate && currentEndDate) {
        setStartDate(currentStartDate.slice(0, 10));
        setEndDate(currentEndDate.slice(0, 10));
      } else {
        const today = new Date();
        const thirtyDaysAgo = new Date(today.getTime() - 30 * 24 * 60 * 60 * 1000);
        setStartDate(formatDateToISO(thirtyDaysAgo));
        setEndDate(formatDateToISO(today));
      }
      setError(null);
    }
  }

  const handleApply = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!startDate || !endDate) {
      setError(copy.missingDates);
      return;
    }

    if (startDate > endDate) {
      setError(copy.invalidOrder);
      return;
    }

    onApply(startDate, endDate);
    onClose();
  };

  const handlePreset = (days: number) => {
    const today = new Date();
    const pastDate = new Date(today.getTime() - (days - 1) * 24 * 60 * 60 * 1000);
    setStartDate(formatDateToISO(pastDate));
    setEndDate(formatDateToISO(today));
    setError(null);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={copy.title}
      description={copy.description}
    >
      <form onSubmit={handleApply} className="space-y-4">
        {/* Quick Presets */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-text-secondary">
            {copy.quickPresets}
          </label>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => handlePreset(7)}
              className="px-3 py-1.5 rounded-lg border border-border bg-surface hover:bg-surface-muted text-xs text-text-primary transition-colors min-h-[36px]"
            >
              {copy.last7}
            </button>
            <button
              type="button"
              onClick={() => handlePreset(14)}
              className="px-3 py-1.5 rounded-lg border border-border bg-surface hover:bg-surface-muted text-xs text-text-primary transition-colors min-h-[36px]"
            >
              {copy.last14}
            </button>
            <button
              type="button"
              onClick={() => handlePreset(30)}
              className="px-3 py-1.5 rounded-lg border border-border bg-surface hover:bg-surface-muted text-xs text-text-primary transition-colors min-h-[36px]"
            >
              {copy.last30}
            </button>
            <button
              type="button"
              onClick={() => handlePreset(90)}
              className="px-3 py-1.5 rounded-lg border border-border bg-surface hover:bg-surface-muted text-xs text-text-primary transition-colors min-h-[36px]"
            >
              {copy.last90}
            </button>
          </div>
        </div>

        {/* Inputs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
          <div className="space-y-1.5">
            <label
              htmlFor="custom-start-date"
              className="block text-xs font-semibold text-text-secondary"
            >
              {copy.fromDate}
            </label>
            <div className="relative">
              <input
                id="custom-start-date"
                type="date"
                value={startDate}
                onChange={(e) => {
                  setStartDate(e.target.value);
                  setError(null);
                }}
                className="w-full px-3 py-2.5 rounded-xl border border-border bg-surface text-text-primary text-sm focus:outline-none focus:ring-2 focus:ring-brand-teal min-h-[44px]"
                required
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="custom-end-date"
              className="block text-xs font-semibold text-text-secondary"
            >
              {copy.toDate}
            </label>
            <div className="relative">
              <input
                id="custom-end-date"
                type="date"
                value={endDate}
                onChange={(e) => {
                  setEndDate(e.target.value);
                  setError(null);
                }}
                className="w-full px-3 py-2.5 rounded-xl border border-border bg-surface text-text-primary text-sm focus:outline-none focus:ring-2 focus:ring-brand-teal min-h-[44px]"
                required
              />
            </div>
          </div>
        </div>

        {error && (
          <div className="flex items-center gap-2 p-3 rounded-xl bg-danger-50 dark:bg-danger-950/40 border border-danger-200 dark:border-danger-800 text-danger-700 dark:text-danger-300 text-xs">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-border">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 rounded-xl border border-border bg-surface hover:bg-surface-muted text-xs font-medium text-text-secondary transition-colors min-h-[44px]"
          >
            {copy.cancel}
          </button>
          <button
            type="submit"
            className="px-5 py-2.5 rounded-xl bg-brand-primary dark:bg-brand-teal text-white dark:text-brand-dark font-medium text-xs hover:opacity-90 transition-opacity min-h-[44px]"
          >
            {copy.apply}
          </button>
        </div>
      </form>
    </Modal>
  );
}
