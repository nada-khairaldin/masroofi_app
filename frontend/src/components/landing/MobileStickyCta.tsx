"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import type { LandingCopy } from "@/features/landing/landingContent";
import type { User } from "@/features/auth/types";

interface MobileStickyCtaProps {
  copy: LandingCopy["nav"];
  isRtl: boolean;
  isAuthenticated: boolean;
  isAuthLoading: boolean;
  user: User | null;
}

/**
 * Compact thumb-friendly floating bottom CTA pill on mobile (< md)
 * that appears smoothly only while browsing mid-page (hidden at Hero and Final CTA).
 */
export function MobileStickyCta({
  copy,
  isRtl,
  isAuthenticated,
  isAuthLoading,
  user,
}: MobileStickyCtaProps) {
  const [visible, setVisible] = React.useState(false);
  const prefersReduced = useReducedMotion();

  React.useEffect(() => {
    const heroEl = document.getElementById("hero");
    const finalCtaEl = document.getElementById("final-cta");
    if (!heroEl || !finalCtaEl) return;

    let heroInView = true;
    let finalCtaInView = false;

    const updateVisibility = () => {
      setVisible(!heroInView && !finalCtaInView);
    };

    const heroObserver = new IntersectionObserver(
      ([entry]) => {
        heroInView = entry.isIntersecting;
        updateVisibility();
      },
      { threshold: 0.15 }
    );

    const ctaObserver = new IntersectionObserver(
      ([entry]) => {
        finalCtaInView = entry.isIntersecting;
        updateVisibility();
      },
      { threshold: 0.05 }
    );

    heroObserver.observe(heroEl);
    ctaObserver.observe(finalCtaEl);

    return () => {
      heroObserver.disconnect();
      ctaObserver.disconnect();
    };
  }, []);

  if (isAuthLoading) return null;

  const href =
    isAuthenticated && user
      ? user.budgetSetupCompleted
        ? "/dashboard"
        : "/budget-setup"
      : "/register";

  const label = isAuthenticated && user ? copy.ctaAuth : copy.ctaGuest;
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="mobile-sticky-cta"
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: prefersReduced ? 0 : 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="sm:hidden fixed inset-x-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 pointer-events-none flex justify-center"
        >
          <div className="pointer-events-auto w-full max-w-[320px] rounded-full bg-[#14253D]/95 dark:bg-[#132032]/95 text-white border border-white/15 backdrop-blur-md shadow-[0_14px_34px_-8px_rgba(20,37,61,0.48)] px-2.5 py-1.5 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 ps-1.5 min-w-0">
              <span className="w-7 h-7 rounded-full bg-white/10 p-1 flex items-center justify-center shrink-0">
                <Image
                  src="/images/logo-icon-white.png"
                  alt=""
                  width={18}
                  height={18}
                  className="object-contain"
                />
              </span>
              <span className="text-xs font-extrabold tracking-tight truncate">
                {isRtl ? siteConfig.name : siteConfig.nameEn}
              </span>
            </div>

            <Link
              href={href}
              className="min-h-[38px] inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full bg-[#168A72] hover:bg-[#199D82] text-white text-xs font-bold shadow-xs shrink-0 active:scale-[0.98] transition-all"
            >
              <span>{label}</span>
              <ArrowIcon className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
