import { z } from "zod";
import { CATEGORIES_COPY } from "@/features/i18n/translations/categories";
import type { AppLocale } from "@/features/i18n/types";

export function createCategoryFormSchema(locale: AppLocale) {
  const v = CATEGORIES_COPY[locale].validation;
  return z.object({
    name: z
      .string()
      .trim()
      .min(1, { message: v.nameRequired })
      .max(50, { message: v.nameMax }),
    icon: z
      .string()
      .trim()
      .min(1, { message: v.iconRequired }),
    color: z
      .string()
      .regex(/^#[0-9A-Fa-f]{6}$/, { message: v.colorInvalid }),
    description: z
      .string()
      .trim()
      .max(200, { message: v.descriptionMax })
      .optional(),
    limit: z
      .number({ message: v.limitNumber })
      .positive({ message: v.limitPositive })
      .nullable()
      .optional(),
  });
}

export const categoryFormSchema = createCategoryFormSchema("en");
export type CategoryFormValues = z.infer<typeof categoryFormSchema>;
