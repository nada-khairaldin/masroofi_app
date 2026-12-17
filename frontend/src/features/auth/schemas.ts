import { z } from "zod";
import { AUTH_COPY } from "@/features/i18n/translations/auth";
import type { AppLocale } from "@/features/i18n/types";

export const SUPPORTED_CURRENCIES = ["ILS", "USD", "JOD", "EUR"] as const;

export function createLoginFormSchema(locale: AppLocale) {
  const v = AUTH_COPY[locale].validation;
  return z.object({
    email: z
      .string()
      .trim()
      .min(1, { message: v.emailRequired })
      .email({ message: v.emailInvalid }),
    password: z
      .string()
      .min(1, { message: v.passwordRequired }),
  });
}

export function createRegisterFormSchema(locale: AppLocale) {
  const v = AUTH_COPY[locale].validation;
  return z
    .object({
      name: z
        .string()
        .trim()
        .min(2, { message: v.nameMin })
        .max(50, { message: v.nameMax }),
      email: z
        .string()
        .trim()
        .min(1, { message: v.emailRequired })
        .email({ message: v.emailInvalid }),
      password: z
        .string()
        .min(6, { message: v.passwordMin })
        .max(100, { message: v.passwordMax }),
      confirmPassword: z
        .string()
        .min(1, { message: v.confirmRequired }),
    })
    .refine((data) => data.password === data.confirmPassword, {
      message: v.passwordsMismatch,
      path: ["confirmPassword"],
    });
}

export function createBudgetSetupFormSchema(locale: AppLocale) {
  const v = AUTH_COPY[locale].validation;
  return z.object({
    currency: z.enum(SUPPORTED_CURRENCIES, {
      message: v.currencyInvalid,
    }),
    budgetRenewalDay: z
      .number({ message: v.renewalDayNumber })
      .int(v.renewalDayInt)
      .min(1, v.renewalDayRange)
      .max(31, v.renewalDayRange),
  });
}

export const loginFormSchema = createLoginFormSchema("en");
export type LoginFormValues = z.infer<typeof loginFormSchema>;

export const registerFormSchema = createRegisterFormSchema("en");
export type RegisterFormValues = z.infer<typeof registerFormSchema>;

export const budgetSetupFormSchema = createBudgetSetupFormSchema("en");
export type BudgetSetupFormValues = z.infer<typeof budgetSetupFormSchema>;
