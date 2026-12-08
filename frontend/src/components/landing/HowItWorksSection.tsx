"use client";

import * as React from "react";
import { motion } from "motion/react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { LandingCopy } from "@/features/landing/landingContent";
import { HowItWorksIllustration } from "./FeatureIcons";

export function HowItWorksSection({
  copy,
  isRtl,
}: {
  copy: LandingCopy["howItWorks"];
  isRtl: boolean;
}) {
  const StepArrow = isRtl ? ArrowLeft : ArrowRight;

  return (
    <section id="how-it-works" className="py-7 sm:py-9">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Header Flanked by Subtle Horizontal Lines */}
        <div className="flex items-center justify-center gap-4 sm:gap-6 mb-7 sm:mb-8">
          <div className="h-px flex-1 max-w-[140px] bg-gradient-to-r from-transparent to-[#168A72]/35" />
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#14253D] dark:text-white tracking-tight text-center">
            {copy.heading}
          </h2>
          <div className="h-px flex-1 max-w-[140px] bg-gradient-to-l from-transparent to-[#168A72]/35" />
        </div>

        {/* MOBILE VERTICAL PROCESS TIMELINE (< md) */}
        <div className="md:hidden relative">
          {/* Continuous Vertical Connecting Line (logical start-aligned for native RTL & LTR) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-5 bottom-8 start-[17px] w-0.5 bg-gradient-to-b from-[#168A72] via-[#168A72]/45 to-[#168A72]/15 rounded-full"
          />

          <ol className="space-y-4">
            {copy.steps.map((step, idx) => {
              const stepNum = idx + 1;
              return (
                <motion.li
                  key={step.number}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.4, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                  className="relative flex items-start gap-3.5"
                >
                  {/* Numbered Timeline Node */}
                  <span className="relative z-10 mt-3 w-9 h-9 rounded-full bg-[#168A72] text-white text-sm font-extrabold flex items-center justify-center shadow-sm ring-4 ring-[#F4F7F6] dark:ring-background shrink-0 tabular-nums">
                    {stepNum}
                  </span>

                  {/* Journey Step Card */}
                  <div className="flex-1 min-w-0 p-4 rounded-2xl border border-border/80 bg-surface shadow-[0_6px_20px_-10px_rgba(20,37,61,0.08)] dark:shadow-none flex items-center justify-between gap-3">
                    <div className="space-y-1 text-start min-w-0">
                      <h3 className="text-[15px] font-bold text-[#14253D] dark:text-white">
                        {step.title}
                      </h3>
                      <p className="text-xs text-text-secondary leading-relaxed">
                        {step.description}
                      </p>
                    </div>

                    <div className="shrink-0">
                      <HowItWorksIllustration stepIndex={idx} className="w-13 h-13" />
                    </div>
                  </div>
                </motion.li>
              );
            })}
          </ol>
        </div>

        {/* DESKTOP HORIZONTAL 3-STEP FLOW (md+) */}
        <div className="hidden md:grid md:grid-cols-3 gap-5 lg:gap-7 items-stretch">
          {copy.steps.map((step, idx) => {
            const stepNum = idx + 1;
            return (
              <div key={step.number} className="relative flex items-stretch">
                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.42, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                  className="relative w-full p-5 lg:p-6 rounded-2xl border border-border/80 bg-surface shadow-[0_8px_24px_-12px_rgba(20,37,61,0.08)] dark:shadow-none flex md:flex-col-reverse lg:flex-row items-center md:items-start lg:items-center justify-between gap-4"
                >
                  {/* Step Number Pill Badge */}
                  <span className="absolute -top-3 start-4 w-7 h-7 rounded-full bg-[#168A72] text-white text-xs font-extrabold flex items-center justify-center shadow-sm tabular-nums">
                    {stepNum}
                  </span>

                  <div className="space-y-1.5 pt-1 text-start">
                    <h3 className="text-sm sm:text-base font-bold text-[#14253D] dark:text-white">
                      {step.title}
                    </h3>
                    <p className="text-xs text-text-secondary leading-relaxed">
                      {step.description}
                    </p>
                  </div>

                  {/* Bold Illustrative FinTech Step Icon */}
                  <div className="shrink-0 self-end lg:self-auto">
                    <HowItWorksIllustration stepIndex={idx} className="w-14 h-14 lg:w-16 lg:h-16" />
                  </div>
                </motion.div>

                {/* Connector Arrow between cards on desktop */}
                {idx < copy.steps.length - 1 && (
                  <div
                    aria-hidden="true"
                    className="hidden md:flex items-center justify-center absolute top-1/2 -translate-y-1/2 -end-5 lg:-end-6 z-10 w-5 h-5 rounded-full bg-surface border border-border text-[#168A72] shadow-xs"
                  >
                    <StepArrow className="w-3 h-3" />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
