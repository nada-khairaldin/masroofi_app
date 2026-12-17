import type { Request } from "express";

export type BackendLocale = "en" | "ar";

/**
 * Resolves the requested UI locale from the HTTP `Accept-Language` header.
 * English (`en`) is the official default; Arabic (`ar`) is returned when requested.
 */
export function getRequestLocale(req: Request): BackendLocale {
  const raw = String(req.headers["accept-language"] ?? "").toLowerCase();
  return raw.startsWith("ar") ? "ar" : "en";
}

/**
 * Resolves locale only if an `Accept-Language` header was explicitly provided.
 */
export function getExplicitRequestLocale(req: Request): BackendLocale | undefined {
  const raw = req.headers["accept-language"];
  if (!raw || typeof raw !== "string") return undefined;
  return raw.toLowerCase().startsWith("ar") ? "ar" : "en";
}

/**
 * Translates built-in uncategorized snapshot names dynamically for the active locale
 * without altering user-authored category names.
 */
export function localizeUncategorizedName(
  name: string | null | undefined,
  locale: BackendLocale,
  variant: "short" | "extended" = "short",
): string {
  const trimmed = (name ?? "").trim();
  const isUncategorized =
    !trimmed ||
    trimmed === "غير مصنف" ||
    trimmed === "بدون تصنيف" ||
    trimmed === "بدون تصنيف / أخرى" ||
    trimmed === "Uncategorized" ||
    trimmed === "Uncategorized / Other";

  if (!isUncategorized) {
    return trimmed;
  }

  if (variant === "extended") {
    return locale === "ar" ? "بدون تصنيف / أخرى" : "Uncategorized / Other";
  }

  return locale === "ar" ? "غير مصنف" : "Uncategorized";
}
