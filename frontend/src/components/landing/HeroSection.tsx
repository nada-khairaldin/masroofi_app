"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowLeft, ArrowRight, Compass } from "lucide-react";
import type { LandingCopy, LandingLocale } from "@/features/landing/landingContent";
import type { User } from "@/features/auth/types";
import { HeroDashboardPreview } from "./HeroDashboardPreview";

interface HeroSectionProps {
  copy: LandingCopy["hero"];
  previewCopy: LandingCopy["heroPreview"];
  locale: LandingLocale;
  dir: "rtl" | "ltr";
  isRtl: boolean;
  isAuthenticated: boolean;
  user: User | null;
}

export function HeroSection({
  copy,
  previewCopy,
  locale,
  dir,
  isRtl,
  isAuthenticated,
  user,
}: HeroSectionProps) {
  const primaryHref =
    isAuthenticated && user
      ? user.budgetSetupCompleted
        ? "/dashboard"
        : "/budget-setup"
      : "/register";

  const primaryLabel =
    isAuthenticated && user ? copy.primaryCtaAuth : copy.primaryCtaGuest;

  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  return (
    <section id="hero" className="relative overflow-x-clip pt-5 pb-7 sm:pt-10 sm:pb-10 lg:pt-12 lg:pb-12">
      {/* Subtle sage-mint organic wavy backdrop sweeping behind the Hero preview */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <svg
          viewBox="0 0 1440 540"
          preserveAspectRatio="none"
          className="w-full h-full"
        >
          <path
            d="M0,0 L1440,0 L1440,420 C1180,500 840,470 520,390 C280,330 120,360 0,430 Z"
            className="fill-[#DFECE7]/85 dark:fill-[#10222A]/80"
          />
          <path
            d="M0,360 C240,280 540,340 820,410 C1080,475 1290,445 1440,380 L1440,540 L0,540 Z"
            className="fill-[#E7F1ED]/60 dark:fill-[#0E1B24]/50"
          />
        </svg>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-8 lg:gap-10 items-center">
          {/* Copy Column (centered mobile app hero hierarchy, start-aligned on desktop) */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 space-y-4 sm:space-y-5 text-center lg:text-start"
          >
            <h1
              className={`text-[28px] sm:text-4xl lg:text-[46px] font-extrabold text-[#14253D] dark:text-white ${
                isRtl
                  ? "leading-[1.72] sm:leading-[1.8] tracking-normal"
                  : "leading-[1.2] tracking-tight"
              }`}
            >
              {copy.headline}
            </h1>

            <p className="text-[15px] sm:text-lg text-text-secondary max-w-md sm:max-w-xl mx-auto lg:mx-0 leading-relaxed">
              {copy.description}
            </p>

            {/* Primary & Secondary CTAs (thumb-friendly 48px height on mobile) */}
            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center justify-center lg:justify-start gap-3 pt-1">
              <Link
                href={primaryHref}
                className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#168A72] hover:bg-[#137661] text-white text-sm sm:text-[15px] font-bold shadow-sm transition-all active:scale-[0.98]"
              >
                <span>{primaryLabel}</span>
                <ArrowIcon className="w-4 h-4" aria-hidden="true" />
              </Link>

              <a
                href="#how-it-works"
                className="w-full sm:w-auto min-h-[46px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full border border-border bg-surface hover:bg-surface-muted text-[#14253D] dark:text-foreground text-sm font-semibold transition-colors active:scale-[0.98]"
              >
                <Compass className="w-4 h-4 text-[#168A72] dark:text-[#1EB995]" aria-hidden="true" />
                <span>{copy.secondaryCta}</span>
              </a>
            </div>
          </motion.div>

          {/* Dedicated Mobile Smartphone Mockup (< sm) + Desktop Tablet Preview (sm+) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <HeroDashboardPreview
              copy={previewCopy}
              floatingAlertTitle={copy.floatingAlertTitle}
              floatingAlertSub={copy.floatingAlertSub}
              locale={locale}
              dir={dir}
              primaryHref={primaryHref}
              primaryLabel={primaryLabel}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
