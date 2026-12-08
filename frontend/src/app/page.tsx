"use client";

import { MotionConfig } from "motion/react";
import { MasroofiIntro } from "@/components/intro/MasroofiIntro";
import { useAuth } from "@/features/auth/AuthContext";
import { useLandingLocale } from "@/features/landing/useLandingLocale";
import { LandingNavbar } from "@/components/landing/LandingNavbar";
import { HeroSection } from "@/components/landing/HeroSection";
import { FeaturesSection } from "@/components/landing/FeaturesSection";
import { HowItWorksSection } from "@/components/landing/HowItWorksSection";
import { ShowcaseSection } from "@/components/landing/ShowcaseSection";
import { BrandStorySection } from "@/components/landing/BrandStorySection";
import { FinalCtaSection } from "@/components/landing/FinalCtaSection";
import { LandingFooter } from "@/components/landing/LandingFooter";
import { CornerLeafCluster } from "@/components/landing/BotanicalAccents";
import { MobileStickyCta } from "@/components/landing/MobileStickyCta";

export default function HomePage() {
  const { user, isAuthenticated, isLoading } = useAuth();
  const { locale, dir, isRtl, copy, setLocale, toggleLocale } = useLandingLocale();

  return (
    <>
      <MasroofiIntro />

      <MotionConfig reducedMotion="user">
        <div
          dir={dir}
          lang={locale}
          className="min-h-screen flex flex-col bg-[#F4F7F6] dark:bg-background text-foreground transition-colors selection:bg-[#168A72] selection:text-white overflow-x-hidden"
        >
          <LandingNavbar
            copy={copy.nav}
            locale={locale}
            isRtl={isRtl}
            onToggleLocale={toggleLocale}
            isAuthenticated={isAuthenticated}
            isAuthLoading={isLoading}
            user={user}
          />

          <main className="flex-1">
            <HeroSection
              copy={copy.hero}
              previewCopy={copy.heroPreview}
              locale={locale}
              dir={dir}
              isRtl={isRtl}
              isAuthenticated={isAuthenticated}
              user={user}
            />

            <FeaturesSection copy={copy.features} isRtl={isRtl} />

            <HowItWorksSection copy={copy.howItWorks} isRtl={isRtl} />

            <ShowcaseSection copy={copy.showcase} locale={locale} dir={dir} />

            <BrandStorySection copy={copy.brandStory} />
          </main>

          {/* Unified Deep Navy Wavy Closing Band (Final CTA + Footer) */}
          <div className="relative mt-4">
            {/* Organic Wavy Horizon Transition matching reference UI */}
            <div className="w-full overflow-hidden leading-none -mb-px" aria-hidden="true">
              <svg
                viewBox="0 0 1440 100"
                preserveAspectRatio="none"
                className="block w-full h-12 sm:h-20"
              >
                {/* Soft subtle secondary teal-navy wave accent behind main wave */}
                <path
                  d="M0,74 C360,12 1080,12 1440,74 L1440,100 L0,100 Z"
                  className="fill-[#168A72]/18 dark:fill-[#1EB995]/12"
                />
                {/* Main deep navy wave seamlessly meeting footer background */}
                <path
                  d="M0,84 C320,24 660,14 960,30 C1180,42 1340,68 1440,86 L1440,100 L0,100 Z"
                  className="fill-[#14253D] dark:fill-[#0A1422]"
                />
              </svg>
            </div>

            <section className="relative overflow-hidden bg-[#14253D] dark:bg-[#0A1422] text-white">
              {/* Long wavy Botanical Line-Art vine along the right side only; left side remains clean */}
              <CornerLeafCluster
                variant="footer"
                className="hidden md:block pointer-events-none absolute top-0 bottom-0 right-0 h-full w-52 lg:w-64"
              />

              <FinalCtaSection
                copy={copy.finalCta}
                isRtl={isRtl}
                isAuthenticated={isAuthenticated}
                user={user}
              />

              <LandingFooter
                copy={copy.footer}
                locale={locale}
                onSetLocale={setLocale}
              />
            </section>
          </div>

          <MobileStickyCta
            copy={copy.nav}
            isRtl={isRtl}
            isAuthenticated={isAuthenticated}
            isAuthLoading={isLoading}
            user={user}
          />
        </div>
      </MotionConfig>
    </>
  );
}
