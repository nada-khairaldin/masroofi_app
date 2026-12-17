"use client";

import * as React from "react";
import { ThemeProvider as NextThemesProvider } from "next-themes";
import { QueryClientProvider } from "@tanstack/react-query";
import { createQueryClient } from "@/lib/query/query-client";

import { AuthProvider } from "@/features/auth/AuthContext";
import { IntroProvider } from "@/components/intro/IntroContext";
import { AppLocaleSync } from "@/features/i18n/localeStore";

interface ProvidersProps {
  children: React.ReactNode;
}

export function Providers({ children }: ProvidersProps) {
  // Use state to avoid creating a new QueryClient on every render
  const [queryClient] = React.useState(() => createQueryClient());

  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
      <QueryClientProvider client={queryClient}>
        <AuthProvider>
          <IntroProvider>
            <AppLocaleSync />
            {children}
          </IntroProvider>
        </AuthProvider>
      </QueryClientProvider>
    </NextThemesProvider>
  );
}
