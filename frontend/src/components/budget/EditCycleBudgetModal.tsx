"use client";

import * as React from "react";
import { Modal } from "@/components/ui/Modal";
import { useAuth } from "@/features/auth/AuthContext";
import { updateCurrentCycleBudgetApi, updateCycleBudgetByIdApi } from "@/features/auth/api";
import { useLocale } from "@/features/i18n/localeStore";
import { DASHBOARD_COPY } from "@/features/i18n/translations/dashboard";
import { getCurrencySymbol } from "@/config/currency";
import { Loader2, CheckCircle2, AlertCircle, ShieldAlert } from "lucide-react";
import { cn } from "@/lib/utils";

interface EditCycleBudgetModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialAmount?: number;
  cycleId?: string;
  onSuccess?: (newAmount: number) => void;
}

const PRESET_BUDGETS = [3000, 5000, 8000, 10000, 15000];

function EditCycleBudgetModalContent({
  onClose,
  initialAmount,
  cycleId,
  onSuccess,
}: {
  onClose: () => void;
  initialAmount?: number;
  cycleId?: string;
  onSuccess?: (newAmount: number) => void;
}) {
  const { user, token } = useAuth();
  const { locale } = useLocale();
  const t = DASHBOARD_COPY[locale].editCycleModal;
  const [amount, setAmount] = React.useState<string>(() => {
    if (initialAmount) return String(initialAmount);
    if (user?.defaultBudgetAmount) return String(user.defaultBudgetAmount);
    return "5000";
  });
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [errorMessage, setErrorMessage] = React.useState<string | null>(null);
  const [isSuccess, setIsSuccess] = React.useState(false);

  const currencySymbol = getCurrencySymbol(user?.currency, locale);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    setErrorMessage(null);
    const parsedAmount = parseFloat(amount);

    if (isNaN(parsedAmount) || parsedAmount <= 0) {
      setErrorMessage(t.invalidAmount);
      return;
    }

    if (!token) {
      setErrorMessage(t.loginRequired);
      return;
    }

    setIsSubmitting(true);
    try {
      if (cycleId) {
        await updateCycleBudgetByIdApi(cycleId, parsedAmount, token);
      } else {
        await updateCurrentCycleBudgetApi(parsedAmount, token);
      }

      setIsSuccess(true);
      onSuccess?.(parsedAmount);

      setTimeout(() => {
        onClose();
      }, 700);
    } catch (err) {
      if (err instanceof Error) {
        setErrorMessage(err.message);
      } else {
        setErrorMessage(t.errorFallback);
      }
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Independence & Scope Notice */}
      <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-brand-gold/10 dark:bg-brand-gold/20 border border-brand-gold/30 text-xs text-text-secondary leading-relaxed">
        <ShieldAlert className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" />
        <div className="space-y-1">
          <span className="font-bold text-brand-primary dark:text-foreground block">
            {t.scopeTitle}
          </span>
          <p>
            {t.scopeLine1Prefix}
            <strong>{t.scopeLine1Bold}</strong>.
          </p>
          <p>
            {t.scopeLine2Prefix}
            <strong>{t.scopeLine2Bold}</strong>
            {t.scopeLine2Suffix}
          </p>
          <p className="text-[11px] text-text-muted">{t.scopeLine3}</p>
        </div>
      </div>

      {errorMessage && (
        <div
          role="alert"
          className="flex items-center gap-2.5 p-3 rounded-xl bg-status-danger-bg border border-status-danger/30 text-status-danger text-xs font-semibold"
        >
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      {isSuccess && (
        <div
          role="status"
          className="flex items-center gap-2.5 p-3 rounded-xl bg-status-success-bg border border-status-success/30 text-status-success text-xs font-semibold"
        >
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{t.success}</span>
        </div>
      )}

      {/* Quick Presets */}
      <div className="space-y-1.5">
        <span className="text-xs font-medium text-text-secondary block">
          {t.presetsLabel}
        </span>
        <div className="flex flex-wrap gap-2">
          {PRESET_BUDGETS.map((preset) => {
            const isSelected = amount === String(preset);
            return (
              <button
                key={preset}
                type="button"
                onClick={() => setAmount(String(preset))}
                disabled={isSubmitting}
                className={cn(
                  "px-3.5 py-2 min-h-[38px] rounded-xl text-xs font-semibold transition-all border touch-manipulation active:scale-95 cursor-pointer",
                  isSelected
                    ? "bg-brand-primary text-white border-brand-primary dark:bg-brand-teal dark:border-brand-teal shadow-sm"
                    : "border-border bg-surface text-text-secondary hover:bg-surface-muted"
                )}
              >
                {preset.toLocaleString("en-US")} {currencySymbol}
              </button>
            );
          })}
        </div>
      </div>

      {/* Input */}
      <div className="space-y-1.5">
        <label
          htmlFor="cycleBudgetModalInput"
          className="text-xs font-bold text-brand-primary dark:text-foreground block"
        >
          {t.inputLabel}
        </label>
        <div className="relative">
          <input
            id="cycleBudgetModalInput"
            type="number"
            min="1"
            step="any"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            disabled={isSubmitting}
            placeholder="5000"
            className="w-full h-11 px-4 py-2.5 rounded-xl border border-border bg-surface text-brand-primary dark:text-foreground font-mono font-bold text-sm focus:outline-none focus:ring-2 focus:ring-brand-teal transition-all pe-12"
          />
          <span className="absolute inset-y-0 end-0 pe-4 flex items-center text-text-muted font-bold text-xs pointer-events-none">
            {currencySymbol}
          </span>
        </div>
      </div>

      {/* Dialog Actions */}
      <div className="flex flex-col-reverse sm:flex-row items-stretch sm:items-center sm:justify-end gap-2.5 sm:gap-3 pt-3 border-t border-border">
        <button
          type="button"
          onClick={onClose}
          disabled={isSubmitting}
          className="w-full sm:w-auto min-h-[44px] px-4 py-2.5 rounded-xl border border-border text-xs font-semibold text-text-secondary hover:bg-surface-muted active:scale-95 transition-all touch-manipulation inline-flex items-center justify-center cursor-pointer"
        >
          {t.cancel}
        </button>
        <button
          type="submit"
          disabled={isSubmitting || isSuccess}
          className={cn(
            "w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold text-white shadow-sm transition-all touch-manipulation cursor-pointer",
            isSubmitting || isSuccess
              ? "bg-brand-primary/70 cursor-not-allowed"
              : "bg-brand-primary hover:bg-brand-primary-hover active:scale-95"
          )}
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
              <span>{t.saving}</span>
            </>
          ) : isSuccess ? (
            <>
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>{t.saved}</span>
            </>
          ) : (
            <span>{t.submit}</span>
          )}
        </button>
      </div>
    </form>
  );
}

export function EditCycleBudgetModal({
  isOpen,
  onClose,
  initialAmount,
  cycleId,
  onSuccess,
}: EditCycleBudgetModalProps) {
  const { locale } = useLocale();
  const t = DASHBOARD_COPY[locale].editCycleModal;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={t.title}
      description={t.description}
    >
      {isOpen && (
        <EditCycleBudgetModalContent
          onClose={onClose}
          initialAmount={initialAmount}
          cycleId={cycleId}
          onSuccess={onSuccess}
        />
      )}
    </Modal>
  );
}
