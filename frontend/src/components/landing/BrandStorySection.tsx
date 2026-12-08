"use client";

import { motion } from "motion/react";
import type { LandingCopy } from "@/features/landing/landingContent";
import { GoldCoin3D } from "./GoldCoin3D";

const SOIL_CLODS = [
  { cx: 92, cy: 138, rx: 12, ry: 7, fill: "#5B3E2B" },
  { cx: 118, cy: 129, rx: 14, ry: 8, fill: "#6A4933" },
  { cx: 146, cy: 122, rx: 15, ry: 9, fill: "#5D402C" },
  { cx: 174, cy: 122, rx: 14, ry: 8.5, fill: "#6C4B35" },
  { cx: 202, cy: 130, rx: 14, ry: 8, fill: "#5A3D2A" },
  { cx: 226, cy: 139, rx: 11, ry: 6.5, fill: "#4B3222" },
  { cx: 134, cy: 140, rx: 16, ry: 8, fill: "#462E1F" },
  { cx: 164, cy: 137, rx: 17, ry: 8.5, fill: "#3D281A" },
  { cx: 192, cy: 141, rx: 14, ry: 7.5, fill: "#4A3121" },
];

export function BrandStorySection({ copy }: { copy: LandingCopy["brandStory"] }) {
  return (
    <section id="about" className="py-6 sm:py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-3xl border border-[#168A72]/15 bg-gradient-to-br from-[#DFEFEA] via-[#EAF5F1] to-[#F3F8F6] dark:from-[#102923] dark:via-[#13252C] dark:to-[#132032] px-5 pt-5 pb-0 sm:px-8 sm:pt-6 md:px-8 md:py-0 lg:px-10"
        >
          <div className="grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-4 items-center">
            {/* Copy Side */}
            <div className="md:col-span-7 py-0 md:py-6 lg:py-8 space-y-2 text-center md:text-start">
              <p className="text-xs font-bold uppercase tracking-wider text-[#168A72] dark:text-[#1EB995]">
                {copy.eyebrow}
              </p>
              <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-[#14253D] dark:text-white leading-[1.55] md:leading-snug">
                {copy.headline}
              </h2>
              <p className="text-xs sm:text-sm lg:text-base text-text-secondary leading-relaxed max-w-lg mx-auto md:mx-0">
                {copy.description}
              </p>
            </div>

            {/* Organic Soil Mound + Symmetrical Luminous Green Seedling + Restrained Gold Coins */}
            <div
              dir="ltr"
              className="md:col-span-5 relative flex items-end justify-center pt-1 md:pt-4 lg:pt-5 min-h-[104px] md:min-h-[152px] lg:min-h-[168px]"
              aria-hidden="true"
            >
              {/* Warm subtle sun-glow behind the seedling crown */}
              <div className="pointer-events-none absolute top-1 md:top-4 w-36 md:w-44 lg:w-52 h-28 md:h-36 lg:h-40 rounded-full bg-radial from-[#FFF5C4]/70 via-[#E9B44C]/18 to-transparent dark:from-[#E9B44C]/18 blur-xl" />

              {/* Three 3D Gold Coins (clean single ground coin below md to avoid crowding) */}
              <div className="hidden md:block pointer-events-none absolute top-6 lg:top-8 left-4 lg:left-10 z-20 w-10 h-10 lg:w-12 lg:h-12 drop-shadow-[0_10px_14px_rgba(160,104,12,0.28)]">
                <GoldCoin3D tilt="left" className="w-full h-full" />
              </div>
              <div className="hidden md:block pointer-events-none absolute top-4 lg:top-5 right-4 lg:right-11 z-20 w-9 h-9 lg:w-11 lg:h-11 drop-shadow-[0_10px_14px_rgba(160,104,12,0.28)]">
                <GoldCoin3D tilt="right" className="w-full h-full" />
              </div>
              <div className="pointer-events-none absolute bottom-1 right-6 md:right-8 lg:right-14 z-20 w-8 h-8 md:w-10 md:h-10 lg:w-11 lg:h-11 drop-shadow-[0_6px_10px_rgba(160,104,12,0.32)]">
                <GoldCoin3D tilt="ground" className="w-full h-full" />
              </div>

              <svg viewBox="0 0 320 156" className="relative z-10 w-full max-w-[195px] sm:max-w-[225px] md:max-w-[265px] lg:max-w-[310px] h-auto" fill="none">
                <defs>
                  <linearGradient id="story-soil-base" x1="36" y1="120" x2="284" y2="156" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#5E402D" />
                    <stop offset="50%" stopColor="#452E1E" />
                    <stop offset="100%" stopColor="#2B1C12" />
                  </linearGradient>
                  <linearGradient id="story-stem" x1="160" y1="126" x2="160" y2="56" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#196E3B" />
                    <stop offset="60%" stopColor="#35A853" />
                    <stop offset="100%" stopColor="#6CD66D" />
                  </linearGradient>
                  <linearGradient id="story-leaf-l" x1="160" y1="68" x2="104" y2="30" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#248F47" />
                    <stop offset="55%" stopColor="#4DC656" />
                    <stop offset="100%" stopColor="#94EB7D" />
                  </linearGradient>
                  <linearGradient id="story-leaf-r" x1="160" y1="68" x2="218" y2="28" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#1D7D3E" />
                    <stop offset="55%" stopColor="#3EB84E" />
                    <stop offset="100%" stopColor="#84E374" />
                  </linearGradient>
                </defs>

                {/* Symmetrical Luminous Green Seedling rising from center of soil */}
                <path
                  d="M160 128C159 102 159.5 82 160 66"
                  stroke="url(#story-stem)"
                  strokeWidth="4.6"
                  strokeLinecap="round"
                />

                {/* Left arching sprout leaf */}
                <path
                  d="M160 72C150 48 128 32 100 32C108 58 130 74 160 72Z"
                  fill="url(#story-leaf-l)"
                />
                <path
                  d="M155 69C139 55 122 44 106 37"
                  stroke="#E8FFD9"
                  strokeOpacity="0.65"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />

                {/* Right arching sprout leaf */}
                <path
                  d="M160 72C170 46 194 28 222 28C214 56 190 74 160 72Z"
                  fill="url(#story-leaf-r)"
                />
                <path
                  d="M165 69C182 54 200 41 215 34"
                  stroke="#E8FFD9"
                  strokeOpacity="0.6"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />

                {/* Tiny center bud */}
                <path
                  d="M160 70C157 59 158 51 161 46C163 52 163 60 160 70Z"
                  fill="#7CE470"
                />

                {/* Sculpted Organic Soil Mound with textured clods */}
                <path
                  d="M28 156C56 142 84 128 118 122C136 118 150 116 162 116C176 116 192 119 210 124C244 132 270 144 292 156H28Z"
                  fill="url(#story-soil-base)"
                />
                {SOIL_CLODS.map((clod) => (
                  <ellipse
                    key={`${clod.cx}-${clod.cy}`}
                    cx={clod.cx}
                    cy={clod.cy}
                    rx={clod.rx}
                    ry={clod.ry}
                    fill={clod.fill}
                  />
                ))}
                {/* Subtle soil pebbles & highlight granules */}
                <circle cx="130" cy="134" r="3" fill="#7A563C" />
                <circle cx="186" cy="130" r="2.8" fill="#7A563C" />
                <circle cx="152" cy="145" r="3.4" fill="#322014" />
                <circle cx="212" cy="146" r="2.5" fill="#725038" />
                <circle cx="104" cy="147" r="2.6" fill="#352216" />
              </svg>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
