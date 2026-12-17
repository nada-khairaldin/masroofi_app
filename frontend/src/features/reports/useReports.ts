"use client";

import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "@/features/auth/AuthContext";
import { getFinancialReport, getReportBudgetCycles } from "./api";
import type { FinancialReport, ReportQueryParams, BudgetCyclesListResponse } from "./types";
import { getLocaleSnapshot, useLocale } from "@/features/i18n/localeStore";
import { REPORTS_COPY } from "@/features/i18n/translations/reports";

export function useFinancialReport(params: ReportQueryParams = {}) {
  const { token, isLoading: isAuthLoading } = useAuth();
  const { locale } = useLocale();
  const queryClient = useQueryClient();

  const queryKey = [
    "reports",
    token,
    locale,
    params.period ?? "current_cycle",
    params.cycleId,
    params.startDate,
    params.endDate,
    params.categoryId,
    params.minAmount,
    params.maxAmount,
    params.sortBy,
    params.order,
  ];

  const query = useQuery<FinancialReport, Error>({
    queryKey,
    queryFn: () => {
      if (!token) throw new Error(REPORTS_COPY[getLocaleSnapshot()].queryErrors.loginRequired);
      return getFinancialReport(token, params);
    },
    enabled: Boolean(token),
    staleTime: 1000 * 60 * 2, // 2 minutes
  });

  const invalidateReports = () => {
    queryClient.invalidateQueries({ queryKey: ["reports"] });
  };

  return {
    ...query,
    isAuthLoading,
    invalidateReports,
  };
}

export function useReportBudgetCycles() {
  const { token } = useAuth();

  const queryKey = ["report-budget-cycles", token];

  return useQuery<BudgetCyclesListResponse, Error>({
    queryKey,
    queryFn: () => {
      if (!token) throw new Error(REPORTS_COPY[getLocaleSnapshot()].queryErrors.loginRequiredShort);
      return getReportBudgetCycles(token);
    },
    enabled: Boolean(token),
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
}
