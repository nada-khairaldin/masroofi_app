/**
 * Centralized API Client for Masroofi (مصروفي)
 * Handles HTTP requests, authorization headers, and error standardization.
 */

import { getLocaleSnapshot } from "@/features/i18n/localeStore";
import { COMMON_COPY } from "@/features/i18n/translations/common";

export class ApiClientError extends Error {
  statusCode: number;
  errors?: unknown[];

  constructor(message: string, statusCode: number, errors?: unknown[]) {
    super(message);
    this.name = "ApiClientError";
    this.statusCode = statusCode;
    this.errors = errors;
  }
}

const getApiBaseUrl = (): string => {
  if (typeof window !== "undefined") {
    return process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
  }
  return process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
};

export interface RequestOptions extends RequestInit {
  token?: string | null;
  params?: Record<string, string | number | boolean | undefined>;
}

export async function apiClient<T>(
  endpoint: string,
  options: RequestOptions = {}
): Promise<T> {
  const { token, params, headers = {}, ...customConfig } = options;
  const baseUrl = getApiBaseUrl().replace(/\/$/, "");
  const normalizedEndpoint = endpoint.startsWith("/") ? endpoint : `/${endpoint}`;

  let url = `${baseUrl}${normalizedEndpoint}`;

  if (params) {
    const searchParams = new URLSearchParams();
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        searchParams.append(key, String(value));
      }
    });
    const queryString = searchParams.toString();
    if (queryString) {
      url += `?${queryString}`;
    }
  }

  const activeLocale = getLocaleSnapshot();

  const requestHeaders: Record<string, string> = {
    "Content-Type": "application/json",
    Accept: "application/json",
    "Accept-Language": activeLocale,
    ...(headers as Record<string, string>),
  };

  if (token) {
    requestHeaders.Authorization = `Bearer ${token}`;
  }

  let response: Response;
  const errCopy = COMMON_COPY[activeLocale].apiErrors;

  try {
    response = await fetch(url, {
      headers: requestHeaders,
      ...customConfig,
    });
  } catch {
    throw new ApiClientError(errCopy.networkError, 0);
  }

  // Handle No Content (204)
  if (response.status === 204) {
    return {} as T;
  }

  let data: { message?: string; errors?: unknown[] } | null = null;
  const contentType = response.headers.get("content-type");
  if (contentType && contentType.includes("application/json")) {
    try {
      data = (await response.json()) as { message?: string; errors?: unknown[] };
    } catch {
      data = null;
    }
  }

  if (!response.ok) {
    let errorMessage = errCopy.genericError;

    if (data?.message) {
      errorMessage = data.message;
    } else if (response.status === 401) {
      errorMessage = errCopy.unauthorized;
    } else if (response.status === 403) {
      errorMessage = errCopy.forbidden;
    } else if (response.status === 404) {
      errorMessage = errCopy.notFound;
    } else if (response.status === 409) {
      errorMessage = errCopy.conflict;
    } else if (response.status >= 500) {
      errorMessage = errCopy.serverError;
    }

    // Map common backend messages to localized text
    if (errorMessage === "Invalid email or password") {
      errorMessage = errCopy.invalidCredentials;
    } else if (errorMessage === "Email is already registered") {
      errorMessage = errCopy.emailRegistered;
    } else if (errorMessage === "Authentication required" || errorMessage === "Invalid or expired token") {
      errorMessage = errCopy.sessionExpired;
    } else if (errorMessage === "Validation failed") {
      errorMessage = errCopy.validationFailed;
    }

    throw new ApiClientError(errorMessage, response.status, data?.errors);
  }

  return data as T;
}
