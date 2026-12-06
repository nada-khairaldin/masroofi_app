"use client";

import * as React from "react";
import { usePathname } from "next/navigation";

interface IntroContextValue {
  /** Whether the landing intro should play for the current page load. */
  shouldPlayIntro: boolean;
  /** Marks the intro as finished for this SPA session (resets on hard refresh). */
  completeIntro: () => void;
}

const IntroContext = React.createContext<IntroContextValue | null>(null);

/**
 * Observes route changes inside a Suspense boundary so `usePathname`
 * remains compatible with Next.js Cache Components prerendering.
 */
function IntroRouteObserver({
  hasCompletedIntro,
  onMarkComplete,
}: {
  hasCompletedIntro: boolean;
  onMarkComplete: () => void;
}) {
  const pathname = usePathname();

  React.useEffect(() => {
    // If the user landed on any internal route (e.g. /login, /dashboard)
    // or navigated away from "/", client-side navigation back to "/"
    // must not replay the intro.
    if (!hasCompletedIntro && pathname && pathname !== "/") {
      onMarkComplete();
    }
  }, [pathname, hasCompletedIntro, onMarkComplete]);

  return null;
}

export function IntroProvider({ children }: { children: React.ReactNode }) {
  const [hasCompletedIntro, setHasCompletedIntro] = React.useState(false);

  const completeIntro = React.useCallback(() => {
    setHasCompletedIntro(true);
  }, []);

  const value = React.useMemo<IntroContextValue>(
    () => ({
      shouldPlayIntro: !hasCompletedIntro,
      completeIntro,
    }),
    [hasCompletedIntro, completeIntro]
  );

  return (
    <IntroContext.Provider value={value}>
      <React.Suspense fallback={null}>
        <IntroRouteObserver
          hasCompletedIntro={hasCompletedIntro}
          onMarkComplete={completeIntro}
        />
      </React.Suspense>
      {children}
    </IntroContext.Provider>
  );
}

export function useIntro(): IntroContextValue {
  const context = React.useContext(IntroContext);
  if (!context) {
    throw new Error("useIntro must be used within an IntroProvider");
  }
  return context;
}
