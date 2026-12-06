"use client";

import * as React from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { siteConfig } from "@/config/site";
import { useIntro } from "./IntroContext";

interface CoinConfig {
  id: number;
  startX: number;
  startRotate: number;
  endRotate: number;
  delay: number;
  duration: number;
  size: number;
  flipPattern: number[];
}

// Three calm, unhurried golden coins representing small, consistent savings
// drifting gently down to nourish the seed (0.95s – 2.83s).
const FALLING_COINS: CoinConfig[] = [
  {
    id: 1,
    startX: -22,
    startRotate: -18,
    endRotate: 6,
    delay: 0.95,
    duration: 0.78,
    size: 24,
    flipPattern: [1, 0.76, 1, 0.88, 1],
  },
  {
    id: 2,
    startX: 20,
    startRotate: 20,
    endRotate: -5,
    delay: 1.50,
    duration: 0.78,
    size: 22,
    flipPattern: [1, 0.72, 1, 0.84, 1],
  },
  {
    id: 3,
    startX: -8,
    startRotate: -12,
    endRotate: 4,
    delay: 2.05,
    duration: 0.78,
    size: 25,
    flipPattern: [1, 0.78, 0.96, 0.75, 1],
  },
];

// Particle burst timestamps matching each coin arriving at the soil (1.73s, 2.28s, 2.83s)
const SOIL_IMPACTS = [
  { time: 1.73, dx: -16, dy: -16 },
  { time: 2.28, dx: 18, dy: -20 },
  { time: 2.83, dx: -10, dy: -24 },
];

// Exact complementary clip-path polygons measured against logo-icon.png (204x196)
// so Hand ∪ Coin ∪ Leaf reconstructs the authentic logo pixels with zero shape shift.
const CLIP_LEAF =
  "polygon(59% 0%, 100% 0%, 100% 39%, 66% 39%, 64% 34%, 59% 28%)";
const CLIP_COIN =
  "polygon(0% 26%, 59% 28%, 64% 34%, 66% 39%, 78% 39%, 78% 62%, 73% 72%, 66% 72%, 65% 64%, 44% 58%, 0% 58%)";
const CLIP_HAND =
  "polygon(0% 58%, 44% 58%, 65% 64%, 66% 72%, 73% 72%, 78% 62%, 88% 54%, 100% 54%, 100% 100%, 0% 100%)";

const TOTAL_DURATION_MS = 6550;
const EXIT_START_MS = 5650;
const REDUCED_EXIT_START_MS = 1200;
const REDUCED_TOTAL_DURATION_MS = 1800;

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeReducedMotion(callback: () => void) {
  const mediaQuery = window.matchMedia(REDUCED_MOTION_QUERY);
  mediaQuery.addEventListener("change", callback);
  return () => mediaQuery.removeEventListener("change", callback);
}

function getStageModeSnapshot(): "full" | "reduced" {
  return window.matchMedia(REDUCED_MOTION_QUERY).matches ? "reduced" : "full";
}

function getStageModeServerSnapshot(): "idle" {
  return "idle";
}

/** Shared light/dark Masroofi emblem asset so all layers stay 100% pixel-aligned. */
function EmblemAsset({ alt = "" }: { alt?: string }) {
  return (
    <>
      <Image
        src="/images/logo-icon.png"
        alt={alt}
        width={204}
        height={196}
        className="dark:hidden w-full h-full object-contain"
        priority
      />
      <Image
        src="/images/logo-icon-white.png"
        alt={alt}
        width={204}
        height={196}
        className="hidden dark:block w-full h-full object-contain"
        priority
      />
    </>
  );
}

function CoinSvg({ size, id }: { size: number; id: number }) {
  const gradId = `masroofi-coin-grad-${id}`;
  const rimId = `masroofi-coin-rim-${id}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
      className="drop-shadow-[0_6px_12px_rgba(213,166,74,0.34)]"
    >
      <defs>
        <linearGradient id={gradId} x1="6" y1="4" x2="34" y2="36" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F7E1A0" />
          <stop offset="48%" stopColor="#E5B458" />
          <stop offset="100%" stopColor="#B88326" />
        </linearGradient>
        <linearGradient id={rimId} x1="8" y1="6" x2="32" y2="34" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFF2CC" />
          <stop offset="100%" stopColor="#9C6D1A" />
        </linearGradient>
      </defs>

      <circle cx="20" cy="20" r="18" fill={`url(#${rimId})`} />
      <circle cx="20" cy="20" r="15.5" fill={`url(#${gradId})`} />
      <circle
        cx="20"
        cy="20"
        r="12.2"
        stroke="#9A6B19"
        strokeOpacity="0.4"
        strokeWidth="1.2"
      />
      <path
        d="M10.5 13.5C13 9.8 17.5 8.2 22 8.8"
        stroke="#FFF8E1"
        strokeOpacity="0.72"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M20 12.2V27.8M23.1 15.6C23.1 14.3 21.8 13.5 20 13.5C18.1 13.5 16.9 14.4 16.9 15.7C16.9 17.1 18.2 17.7 20.1 18.2C22 18.7 23.3 19.4 23.3 21C23.3 22.5 21.9 23.4 20 23.4C18 23.4 16.7 22.5 16.7 21.1"
        stroke="#7A520E"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Organic growth SVG occupying the exact 204x196 coordinate space of `logo-icon.png`:
 * - Scene 1 (0–0.5s): Subtle soil mound + seed resting at `(100, 152)`
 * - Scene 2–3 (0.9–2.1s): Roots branch downward, stem rises through `(100, 94)` toward
 *   `(128, 72)`, and small leaves + main sprout leaf grow directly into the logo leaf position.
 * - Scene 3–4 (1.8–2.4s): Gently hands off to the aligned `logo-icon` slices as the
 *   cradling hand and coin emerge organically around it.
 */
function OrganicSeedGrowthSvg() {
  return (
    <svg
      viewBox="0 0 204 196"
      className="w-full h-full overflow-visible"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="masroofi-soil-grad" x1="48" y1="154" x2="156" y2="178" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1E3A5F" stopOpacity="0.24" />
          <stop offset="50%" stopColor="#16856B" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#14263D" stopOpacity="0.22" />
        </linearGradient>
        <radialGradient id="masroofi-seed-grad" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(97 148) rotate(50) scale(16 12)">
          <stop offset="0%" stopColor="#F5DC93" />
          <stop offset="55%" stopColor="#D5A64A" />
          <stop offset="100%" stopColor="#16856B" />
        </radialGradient>
        <linearGradient id="masroofi-stem-grad" x1="100" y1="154" x2="144" y2="54" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#16856B" />
          <stop offset="65%" stopColor="#1EB995" />
          <stop offset="100%" stopColor="#34D399" />
        </linearGradient>
      </defs>

      {/* Scene 1–3: Soil Patch & Roots dissolving gently as the cradling hand emerges */}
      <motion.g
        initial={{ opacity: 0, scaleX: 0.7 }}
        animate={{
          opacity: [0, 1, 1, 0],
          scaleX: [0.7, 1, 1.04, 1.08],
        }}
        transition={{
          duration: 4.0,
          times: [0, 0.16, 0.82, 1],
          ease: [0.22, 1, 0.36, 1],
        }}
        style={{ transformOrigin: "100px 164px" }}
      >
        {/* Subtle sculpted soil mound */}
        <path
          d="M46 168C64 157 82 155 100 155C118 155 136 157 154 168C142 174 122 176 100 176C78 176 58 174 46 168Z"
          fill="url(#masroofi-soil-grad)"
        />
        <path
          d="M62 164C76 159 88 158 100 158C112 158 124 159 138 164"
          stroke="#16856B"
          strokeOpacity="0.35"
          strokeWidth="1.6"
          strokeLinecap="round"
        />

        {/* Subtle roots developing downward into the soil (1.85s – 2.85s) */}
        <motion.path
          d="M100 158C97 166 90 174 80 180"
          stroke="#16856B"
          strokeOpacity="0.55"
          strokeWidth="2.1"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.78 }}
          transition={{ duration: 0.90, delay: 1.85, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.path
          d="M100 158C103 167 111 175 121 180"
          stroke="#16856B"
          strokeOpacity="0.55"
          strokeWidth="2.1"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.78 }}
          transition={{ duration: 0.90, delay: 1.98, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.path
          d="M100 160C100 169 99 178 96 186"
          stroke="#1EB995"
          strokeOpacity="0.45"
          strokeWidth="1.6"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.68 }}
          transition={{ duration: 0.85, delay: 2.12, ease: [0.22, 1, 0.36, 1] }}
        />
      </motion.g>

      {/* Scene 1–3: Small Seed resting on the soil (awakens and dissolves into the rising stem & coin) */}
      <motion.g
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{
          opacity: [0, 1, 1, 0],
          scale: [0.6, 1, 1.12, 0.65],
          y: [4, 0, -2, -16],
        }}
        transition={{
          duration: 3.45,
          times: [0, 0.18, 0.74, 1],
          ease: [0.22, 1, 0.36, 1],
        }}
        style={{ transformOrigin: "100px 153px" }}
      >
        <path
          d="M100 142C105 147 108 152 106 157C104 161 96 161 94 157C92 152 95 147 100 142Z"
          fill="url(#masroofi-seed-grad)"
        />
        <path
          d="M98.5 146C97 149 96.5 152 97.5 155"
          stroke="#FFF8E1"
          strokeOpacity="0.6"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      </motion.g>

      {/* Scene 3: Organic Stem & Young Sprout Leaves rising cleanly into the Logo Leaf position */}
      <motion.g
        initial={{ opacity: 1 }}
        animate={{ opacity: 0 }}
        transition={{ duration: 0.75, delay: 3.65, ease: "easeOut" }}
      >
        {/* Organic green stem growing from the seed (100,152) up through coin center to leaf junction (128,72) */}
        <motion.path
          d="M100 152C98 130 100 108 112 90C119 80 125 75 130 69"
          stroke="url(#masroofi-stem-grad)"
          strokeWidth="3.6"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.15, delay: 2.25, ease: [0.22, 1, 0.36, 1] }}
        />

        {/* Small tender left sprout leaf unfurling along the stem (tucks smoothly inside the forming coin) */}
        <motion.path
          d="M101 118C86 116 74 107 72 95C84 96 96 105 101 118Z"
          fill="#1EB995"
          initial={{ opacity: 0, scale: 0.2, rotate: 14 }}
          animate={{ opacity: [0, 0.95, 0.95, 0], scale: [0.2, 1, 1, 0.7], rotate: [14, 0, 0, -6] }}
          transition={{ duration: 1.35, delay: 2.55, times: [0, 0.42, 0.76, 1], ease: [0.16, 1, 0.3, 1] }}
          style={{ transformOrigin: "101px 118px" }}
        />

        {/* Main top-right sprout leaf growing smoothly directly into the logo's leaf silhouette */}
        <motion.g
          initial={{ opacity: 0, scale: 0.18, rotate: -22 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1.10, delay: 2.85, ease: [0.16, 1, 0.3, 1] }}
          style={{ transformOrigin: "128px 72px" }}
        >
          <path
            d="M126 73C124 44 140 16 188 8C190 50 168 75 134 75C130 75 128 74 126 73Z"
            fill="url(#masroofi-stem-grad)"
          />
          <motion.path
            d="M129 71C139 54 153 39 172 25"
            stroke="var(--background)"
            strokeWidth="3.5"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.75, delay: 3.20, ease: "easeOut" }}
          />
        </motion.g>
      </motion.g>
    </svg>
  );
}

/**
 * Creative narrative intro for Masroofi:
 * "Small Savings -> Growth -> Positive Impact -> Masroofi Brand"
 * - Scene 1 (0–0.5s): Small seed resting on a clean patch of soil.
 * - Scene 2 (0.5–1.5s): Golden coins fall gently toward the seed with glowing soil particles.
 * - Scene 3 (1.5–2.3s): Roots, green stem, and leaves grow organically while the hand & coin emerge directly from the real Masroofi emblem.
 * - Scene 4 (2.3–3.0s+): Seamless alignment into the authentic logo, clear bilingual wordmark, and smooth reveal into the landing page.
 */
export function MasroofiIntro() {
  const { shouldPlayIntro, completeIntro } = useIntro();
  const stageMode = React.useSyncExternalStore<"idle" | "full" | "reduced">(
    subscribeReducedMotion,
    getStageModeSnapshot,
    getStageModeServerSnapshot
  );
  const [isExiting, setIsExiting] = React.useState(false);

  React.useEffect(() => {
    if (!shouldPlayIntro || stageMode === "idle") return;

    const prefersReduced = stageMode === "reduced";
    const exitDelay = prefersReduced ? REDUCED_EXIT_START_MS : EXIT_START_MS;
    const finishDelay = prefersReduced ? REDUCED_TOTAL_DURATION_MS : TOTAL_DURATION_MS;

    const exitTimer = window.setTimeout(() => {
      setIsExiting(true);
    }, exitDelay);

    const finishTimer = window.setTimeout(() => {
      completeIntro();
    }, finishDelay);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(finishTimer);
    };
  }, [shouldPlayIntro, stageMode, completeIntro]);

  if (!shouldPlayIntro) {
    return null;
  }

  return (
    <motion.div
      dir="ltr"
      role="presentation"
      aria-label={`${siteConfig.name} — ${siteConfig.nameEn}`}
      initial={{ opacity: 1 }}
      animate={{ opacity: isExiting ? 0 : 1 }}
      transition={{ duration: stageMode === "reduced" ? 0.60 : 0.90, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-background select-none ${
        isExiting ? "pointer-events-none" : ""
      }`}
    >
      {/* Clean ambient radial glow matching Masroofi's palette */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.72 }}
          animate={
            stageMode === "idle"
              ? { opacity: 0, scale: 0.72 }
              : { opacity: 1, scale: 1 }
          }
          transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
          className="w-[340px] h-[340px] sm:w-[460px] sm:h-[460px] rounded-full bg-radial from-brand-teal/12 via-brand-gold/6 to-transparent dark:from-brand-teal/18 dark:via-brand-gold/8 blur-2xl"
        />
      </div>

      {stageMode === "reduced" && (
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: isExiting ? 0 : 1, scale: 1 }}
          transition={{ duration: 0.50, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex flex-col items-center justify-center px-6 text-center"
        >
          <div className="relative flex items-center justify-center w-28 h-28 rounded-2xl bg-brand-teal/10 dark:bg-brand-teal/20 border border-brand-teal/20 shadow-lg p-3.5">
            <div className="w-full aspect-[204/196]">
              <EmblemAsset alt={siteConfig.name} />
            </div>
          </div>
          <div className="mt-6 flex flex-col items-center">
            <span className="text-3xl sm:text-4xl font-extrabold text-brand-primary dark:text-white tracking-tight leading-snug">
              {siteConfig.name}
            </span>
            <span className="mt-2.5 text-sm font-bold uppercase tracking-[0.26em] text-brand-teal leading-normal">
              {siteConfig.nameEn}
            </span>
            <div className="mt-5 h-[2.5px] w-24 rounded-full bg-gradient-to-r from-brand-teal via-brand-gold to-brand-teal" />
          </div>
        </motion.div>
      )}

      {stageMode === "full" && (
        <motion.div
          animate={
            isExiting
              ? { y: -12, scale: 0.97, opacity: 0 }
              : { y: 0, scale: 1, opacity: 1 }
          }
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex flex-col items-center justify-center px-6"
        >
          {/* Unified 144px/160px Emblem Stage */}
          <div className="relative w-36 h-36 sm:w-40 sm:h-40 flex items-center justify-center">
            {/* Scene 2: Gentle Golden Coins falling toward the seed & soil (clipped cleanly at soil surface y=74%) */}
            <div
              className="absolute inset-x-0 z-30 overflow-hidden pointer-events-none"
              style={{ top: "-55vh", bottom: "26%" }}
            >
              {FALLING_COINS.map((coin) => (
                <motion.div
                  key={coin.id}
                  initial={{
                    x: coin.startX,
                    y: -340,
                    opacity: 0,
                    rotate: coin.startRotate,
                    scaleX: 1,
                  }}
                  animate={{
                    x: [coin.startX, coin.startX * 0.35, -1, -1],
                    y: [-340, -90, 2, 22],
                    opacity: [0, 0.95, 1, 0],
                    rotate: [coin.startRotate, coin.startRotate * 0.4, coin.endRotate, coin.endRotate],
                    scaleX: coin.flipPattern,
                  }}
                  transition={{
                    duration: coin.duration,
                    delay: coin.delay,
                    times: [0, 0.45, 0.84, 1],
                    ease: [0.32, 0, 0.72, 0.92],
                  }}
                  style={{
                    left: "50%",
                    bottom: 0,
                    marginLeft: -(coin.size / 2),
                  }}
                  className="absolute will-change-transform"
                >
                  <CoinSvg size={coin.size} id={coin.id} />
                </motion.div>
              ))}
            </div>

            {/* Scene 2: Subtle glowing particle ripples when coins reach the soil */}
            {SOIL_IMPACTS.map((impact) => (
              <React.Fragment key={impact.time}>
                <motion.div
                  initial={{ opacity: 0, scale: 0.35 }}
                  animate={{
                    opacity: [0, 0.75, 0],
                    scale: [0.35, 1.4, 2.0],
                  }}
                  transition={{
                    duration: 0.65,
                    delay: impact.time - 0.02,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  style={{ top: "73%", left: "49%", marginLeft: -18, marginTop: -8 }}
                  className="absolute z-40 w-9 h-4 rounded-full border border-brand-gold/75 pointer-events-none"
                />
                <motion.div
                  initial={{ opacity: 0, x: 0, y: 0, scale: 0.4 }}
                  animate={{
                    opacity: [0, 0.95, 0],
                    x: [0, impact.dx * 0.65, impact.dx],
                    y: [0, impact.dy * 0.65, impact.dy],
                    scale: [0.4, 1.1, 0.3],
                  }}
                  transition={{
                    duration: 0.70,
                    delay: impact.time,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  style={{ top: "73%", left: "49%" }}
                  className="absolute z-40 w-1.5 h-1.5 rounded-full bg-brand-gold shadow-[0_0_8px_rgba(229,180,88,0.8)] pointer-events-none"
                />
                <motion.div
                  initial={{ opacity: 0, x: 0, y: 0, scale: 0.4 }}
                  animate={{
                    opacity: [0, 0.85, 0],
                    x: [0, -impact.dx * 0.55, -impact.dx * 0.85],
                    y: [0, impact.dy * 0.5, impact.dy * 0.85],
                    scale: [0.4, 1, 0.25],
                  }}
                  transition={{
                    duration: 0.68,
                    delay: impact.time + 0.05,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  style={{ top: "73%", left: "49%" }}
                  className="absolute z-40 w-1.5 h-1.5 rounded-full bg-brand-teal shadow-[0_0_8px_rgba(30,185,149,0.7)] pointer-events-none"
                />
              </React.Fragment>
            ))}

            {/* Soft rounded brand badge emerging smoothly around the completed emblem */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.15, delay: 3.45, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0 rounded-2xl bg-brand-teal/10 dark:bg-brand-teal/20 border border-brand-teal/20 shadow-xl backdrop-blur-xs"
            />

            {/* Ambient golden-teal warmth during transformation */}
            <motion.div
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: [0, 0.75, 0.38], scale: [0.7, 1.18, 1.04] }}
              transition={{ duration: 1.40, delay: 3.30, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0 rounded-3xl bg-brand-teal/20 dark:bg-brand-teal/30 blur-xl pointer-events-none"
            />

            {/* Exact 204:196 Logo Canvas shared by Organic Growth + Real Masroofi Logo Layers */}
            <div className="relative z-20 w-full h-full flex items-center justify-center p-3.5">
              <div className="relative w-full aspect-[204/196]">
                {/* Scene 1–3: Seed, Soil, Roots, Stem & Growing Leaves */}
                <div className="absolute inset-0">
                  <OrganicSeedGrowthSvg />
                </div>

                {/* Scene 3: Cradling Hand from the authentic logo emerges around the plant (3.35s – 4.30s) */}
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.94 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.95, delay: 3.35, ease: [0.16, 1, 0.3, 1] }}
                  style={{ clipPath: CLIP_HAND, transformOrigin: "50% 85%" }}
                  className="absolute inset-0"
                >
                  <EmblemAsset />
                </motion.div>

                {/* Scene 3: Center Coin + $ from the authentic logo crystallizes around the stem core (3.55s – 4.50s) */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.52 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.95, delay: 3.55, ease: [0.16, 1, 0.3, 1] }}
                  style={{ clipPath: CLIP_COIN, transformOrigin: "49% 49%" }}
                  className="absolute inset-0"
                >
                  <EmblemAsset />
                </motion.div>

                {/* Scene 3–4: Authentic Logo Leaf crossfades directly onto the aligned growing leaf (3.70s – 4.50s) */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.80, delay: 3.70, ease: "easeOut" }}
                  style={{ clipPath: CLIP_LEAF, transformOrigin: "63% 36%" }}
                  className="absolute inset-0"
                >
                  <EmblemAsset />
                </motion.div>

                {/* Unclipped Authentic Emblem sealing subpixel slice seams at identical coordinates */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.65, delay: 4.15, ease: "easeOut" }}
                  className="absolute inset-0"
                >
                  <EmblemAsset alt={siteConfig.name} />
                </motion.div>
              </div>
            </div>
          </div>

          {/* Scene 4: Clear, well-spaced bilingual wordmark + accent line */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.85,
              delay: 4.20,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="mt-6 flex flex-col items-center text-center"
          >
            <span className="text-3xl sm:text-4xl font-extrabold text-brand-primary dark:text-white tracking-tight leading-snug">
              {siteConfig.name}
            </span>
            <span className="mt-2.5 text-sm sm:text-base font-bold uppercase tracking-[0.26em] text-brand-teal leading-normal">
              {siteConfig.nameEn}
            </span>
            <motion.div
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{
                duration: 0.75,
                delay: 4.48,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="mt-5 h-[2.5px] w-24 rounded-full bg-gradient-to-r from-brand-teal via-brand-gold to-brand-teal origin-center"
            />
          </motion.div>
        </motion.div>
      )}
    </motion.div>
  );
}
