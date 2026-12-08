"use client";

import Link from "next/link";
import Image from "next/image";
import { Globe } from "lucide-react";
import { siteConfig } from "@/config/site";
import type { LandingCopy, LandingLocale } from "@/features/landing/landingContent";

interface LandingFooterProps {
  copy: LandingCopy["footer"];
  locale: LandingLocale;
  onSetLocale: (locale: LandingLocale) => void;
}

export function LandingFooter({
  copy,
  locale,
  onSetLocale,
}: LandingFooterProps) {
  return (
    <footer className="relative border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-6 pb-safe">
        <div className="flex flex-col md:flex-row items-center justify-between gap-5 sm:gap-6">
          {/* White Masroofi Brand Mark + Mobile Tagline */}
          <div className="flex flex-col items-center md:items-start gap-2.5 text-center md:text-start">
            <Link href="/" className="inline-flex items-center gap-3 shrink-0">
              <div className="w-10 h-10 rounded-xl bg-white/10 p-1.5 flex items-center justify-center">
                <Image
                  src="/images/logo-icon-white.png"
                  alt={siteConfig.name}
                  width={32}
                  height={32}
                  className="object-contain"
                />
              </div>
              <div className="flex flex-col leading-none text-start">
                <span className="text-lg font-extrabold text-white tracking-tight">
                  {siteConfig.name}
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-300 mt-1">
                  {siteConfig.nameEn}
                </span>
              </div>
            </Link>
            <p className="md:hidden text-xs text-slate-300/90 max-w-xs leading-relaxed">
              {copy.tagline}
            </p>
          </div>

          {/* Navigation Links (comfortable tap targets on mobile) */}
          <nav aria-label="Footer" className="flex flex-wrap items-center justify-center gap-2 sm:gap-6 text-xs sm:text-sm text-slate-300">
            <a href="#features" className="px-3 py-2 rounded-xl hover:bg-white/5 hover:text-white transition-colors">
              {copy.features}
            </a>
            <a href="#how-it-works" className="px-3 py-2 rounded-xl hover:bg-white/5 hover:text-white transition-colors">
              {copy.howItWorks}
            </a>
            <a href="#about" className="px-3 py-2 rounded-xl hover:bg-white/5 hover:text-white transition-colors">
              {copy.about}
            </a>
          </nav>

          {/* Language Switcher + Copyright */}
          <div className="flex flex-col sm:flex-row items-center gap-3.5 sm:gap-4 w-full md:w-auto pt-3 md:pt-0 border-t border-white/10 md:border-t-0">
            <div className="inline-flex items-center p-1 rounded-full border border-white/15 bg-white/5">
              <button
                type="button"
                onClick={() => onSetLocale("ar")}
                className={`inline-flex items-center gap-1.5 min-h-[36px] px-3.5 py-1 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                  locale === "ar"
                    ? "bg-[#168A72] text-white"
                    : "text-slate-300 hover:text-white"
                }`}
              >
                <Globe className="w-3.5 h-3.5" aria-hidden="true" />
                <span>العربية</span>
              </button>
              <button
                type="button"
                onClick={() => onSetLocale("en")}
                className={`min-h-[36px] px-3.5 py-1 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                  locale === "en"
                    ? "bg-[#168A72] text-white"
                    : "text-slate-300 hover:text-white"
                }`}
              >
                English
              </button>
            </div>

            <p className="text-[11px] sm:text-xs text-slate-400 text-center">{copy.copyright}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
