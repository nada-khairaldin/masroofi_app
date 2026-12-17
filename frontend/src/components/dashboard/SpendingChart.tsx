"use client";

import * as React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { useTheme } from "next-themes";
import { DailySpendingPoint } from "@/features/dashboard/types";
import { formatCurrency } from "@/lib/formatters/formatCurrency";
import { getCurrencyConfig } from "@/config/currency";
import { useLocale } from "@/features/i18n/localeStore";
import { DASHBOARD_COPY } from "@/features/i18n/translations/dashboard";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/Card";
import { BarChart3 } from "lucide-react";

export interface SpendingChartProps {
  data: DailySpendingPoint[];
  periodLabel: string;
  currency?: string;
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{ value: number }>;
  label?: string;
  currency?: string;
}

function CustomTooltip({ active, payload, label, currency }: CustomTooltipProps) {
  if (active && payload && payload.length > 0) {
    const value = payload[0].value;
    return (
      <div className="rounded-xl border border-border bg-surface p-3 shadow-lg text-xs space-y-1">
        <p className="font-semibold text-text-primary">{label}</p>
        <p className="text-brand-teal font-bold text-sm">
          {formatCurrency(value, { currencyCode: currency })}
        </p>
      </div>
    );
  }
  return null;
}

export function SpendingChart({ data, periodLabel, currency }: SpendingChartProps) {
  const { resolvedTheme } = useTheme();
  const { locale } = useLocale();
  const t = DASHBOARD_COPY[locale].spendingChart;
  const mounted = React.useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );

  const isDark = mounted && resolvedTheme === "dark";
  const barColor = isDark ? "#1EB995" : "#16856B";
  const gridColor = isDark ? "#23354E" : "#E2E8F0";
  const axisColor = isDark ? "#94A3B8" : "#5A6A80";

  const currencyCfg = getCurrencyConfig(currency, locale);

  return (
    <Card className="h-full flex flex-col justify-between">
      <CardHeader className="flex flex-row items-center justify-between pb-4">
        <div>
          <CardTitle className="flex items-center gap-2 text-base">
            <BarChart3 className="w-4 h-4 text-brand-teal" />
            <span>{t.title}</span>
          </CardTitle>
          <CardDescription className="text-xs">
            {t.subtitlePrefix}{periodLabel}
          </CardDescription>
        </div>
      </CardHeader>

      <CardContent className="flex-1 min-h-[210px] sm:min-h-[280px] pt-1 sm:pt-2">
        {!mounted ? (
          <div className="w-full h-[210px] sm:h-[280px] rounded-xl bg-surface-muted/50 animate-pulse flex items-center justify-center text-xs text-text-muted">
            {t.initializing}
          </div>
        ) : data.length === 0 ? (
          <div className="w-full h-[210px] sm:h-[280px] rounded-xl border border-dashed border-border bg-surface-muted/20 flex flex-col items-center justify-center p-4 sm:p-6 text-center space-y-1.5 sm:space-y-2">
            <BarChart3 className="w-7 h-7 sm:w-8 sm:h-8 text-text-muted opacity-50" />
            <p className="text-xs font-bold text-text-primary">{t.emptyTitle}</p>
            <p className="text-[10px] sm:text-[11px] text-text-muted max-w-xs">
              {t.emptyDesc}
            </p>
          </div>
        ) : (
          <div className="w-full h-[210px] sm:h-[280px]" dir="ltr">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={data}
                margin={{ top: 10, right: 10, left: 0, bottom: 20 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke={gridColor}
                  vertical={false}
                />
                <XAxis
                  dataKey="dayLabel"
                  stroke={axisColor}
                  fontSize={11}
                  tickLine={false}
                  axisLine={{ stroke: gridColor }}
                />
                <YAxis
                  stroke={axisColor}
                  fontSize={11}
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(val: number) =>
                    `${currencyCfg.symbol} ${val >= 1000 ? `${(val / 1000).toFixed(1)}k` : val}`
                  }
                />
                <Tooltip content={<CustomTooltip currency={currency} />} />
                <Bar
                  dataKey="amount"
                  fill={barColor}
                  radius={[6, 6, 0, 0]}
                  maxBarSize={45}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
