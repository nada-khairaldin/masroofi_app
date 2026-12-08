"use client";

import { motion } from "motion/react";
import { Check, Calendar } from "lucide-react";
import type { LandingCopy, LandingLocale } from "@/features/landing/landingContent";
import { ShowcaseAnalyticsPreview } from "./ShowcaseAnalyticsPreview";

interface ShowcaseSectionProps {
  copy: LandingCopy["showcase"];
  locale: LandingLocale;
  dir: "rtl" | "ltr";
}

export function ShowcaseSection({ copy, locale, dir }: ShowcaseSectionProps) {
  return (
    <section className="relative py-10 sm:py-14 overflow-x-clip">
      {/* Wide sage-mint organic wavy backdrop encompassing the entire Showcase heading, benefits, and tablet */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <svg
          viewBox="0 0 1440 600"
          preserveAspectRatio="none"
          className="w-full h-full"
        >
          <path
            d="M0,52 C320,4 660,12 1020,56 C1220,80 1350,58 1440,28 L1440,552 C1160,598 840,588 520,544 C280,512 120,536 0,572 Z"
            className="fill-[#DFECE7]/85 dark:fill-[#10222A]/80"
          />
        </svg>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Header Matching Reference Layout */}
        <div className="max-w-2xl mx-auto text-center space-y-1.5 mb-6 sm:mb-8">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#14253D] dark:text-white tracking-tight">
            {locale === "ar" ? "اكتشف لوحة التحكم" : "Explore the Dashboard"}
          </h2>
          <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
            {locale === "ar"
              ? "رؤية شاملة لمستقبلك المالي في مكان واحد"
              : "Complete visibility into your financial future in one place"}
          </p>
        </div>

        {/* Balanced Split: On Mobile/Tablet (< lg), Product Showcase leads visually above concise benefits; Desktop preserves 12-col order */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-8 items-center">
          {/* Benefits Column (order-2 on mobile/tablet, order-1 on desktop) */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
            className="order-2 lg:order-1 lg:col-span-5 space-y-3"
          >
            <p className="text-xs sm:text-sm text-text-secondary leading-relaxed text-center lg:text-start">
              {copy.description}
            </p>

            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
              {copy.benefits.map((benefit) => (
                <li
                  key={benefit}
                  className="flex items-center gap-3 px-3.5 py-2.5 rounded-2xl border border-border/80 bg-surface shadow-[0_4px_14px_-8px_rgba(20,37,61,0.06)] dark:shadow-none"
                >
                  <span className="w-6 h-6 rounded-full bg-[#168A72] text-white flex items-center justify-center shrink-0 shadow-xs">
                    <Check className="w-3.5 h-3.5 stroke-[2.5]" aria-hidden="true" />
                  </span>
                  <span className="text-xs sm:text-sm font-semibold text-[#14253D] dark:text-foreground leading-snug">
                    {benefit}
                  </span>
                </li>
              ))}
            </ul>

            <div className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-[#168A72]/8 dark:bg-[#1EB995]/12 border border-[#168A72]/20 text-[11px] font-semibold text-[#14253D] dark:text-foreground leading-relaxed">
              <Calendar className="w-4 h-4 text-[#168A72] dark:text-[#1EB995] shrink-0" aria-hidden="true" />
              <span>{copy.cycleNote}</span>
            </div>
          </motion.div>

          {/* Interactive Smartphone Showcase (< sm) + Tablet Analytics Frame (sm+) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="order-1 lg:order-2 lg:col-span-7"
          >
            <ShowcaseAnalyticsPreview copy={copy} locale={locale} dir={dir} />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
