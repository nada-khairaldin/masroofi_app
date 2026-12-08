"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { LandingCopy } from "@/features/landing/landingContent";
import type { User } from "@/features/auth/types";

interface FinalCtaSectionProps {
  copy: LandingCopy["finalCta"];
  isRtl: boolean;
  isAuthenticated: boolean;
  user: User | null;
}

export function FinalCtaSection({
  copy,
  isRtl,
  isAuthenticated,
  user,
}: FinalCtaSectionProps) {
  const href =
    isAuthenticated && user
      ? user.budgetSetupCompleted
        ? "/dashboard"
        : "/budget-setup"
      : "/register";

  const label = isAuthenticated && user ? copy.ctaAuth : copy.ctaGuest;
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  return (
    <div id="final-cta" className="relative px-4 sm:px-6 lg:px-8 pt-6 pb-9 sm:pt-8 sm:pb-12 text-center">
      <div className="relative max-w-2xl mx-auto space-y-4 sm:space-y-5">
        <h2 className="text-2xl sm:text-4xl font-extrabold leading-[1.55] sm:leading-snug text-white">
          {copy.heading}
        </h2>
        <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-md sm:max-w-xl mx-auto">
          {copy.description}
        </p>
        <div className="pt-2">
          <Link
            href={href}
            className="w-full sm:w-auto min-h-[50px] inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full bg-[#168A72] hover:bg-[#199D82] text-white text-sm sm:text-[15px] font-bold shadow-lg transition-all active:scale-[0.98]"
          >
            <span>{label}</span>
            <ArrowIcon className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
