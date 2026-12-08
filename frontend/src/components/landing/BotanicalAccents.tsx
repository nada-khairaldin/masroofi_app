"use client";

import * as React from "react";

export interface CornerLeafClusterProps {
  /** "tablet": compact 2-leaf accent; "footer": lush layered leaves at navy footer corners */
  variant?: "tablet" | "footer";
  className?: string;
}

/**
 * Natural, soft-toned organic plant branch for the Hero tablet's right corner:
 * - A primary stem & main leaf entering from behind the right edge (`x < 132`)
 * - Two slender branching stems carrying varied organic leaves with natural veins
 * - Calm, muted botanical greens with no glow or harsh contrast
 */
export function HeroBotanicalBranch({ className }: { className?: string }) {
  const id = React.useId().replace(/:/g, "");
  const leafMain = `hero-leaf-main-${id}`;
  const leafSoft = `hero-leaf-soft-${id}`;
  const leafYoung = `hero-leaf-young-${id}`;

  return (
    <svg
      viewBox="0 0 220 200"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient id={leafMain} x1="128" y1="162" x2="206" y2="112" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1B5E4C" />
          <stop offset="55%" stopColor="#2E7D67" />
          <stop offset="100%" stopColor="#4B9A82" />
        </linearGradient>
        <linearGradient id={leafSoft} x1="145" y1="140" x2="190" y2="42" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#206A56" />
          <stop offset="60%" stopColor="#358870" />
          <stop offset="100%" stopColor="#58A68E" />
        </linearGradient>
        <linearGradient id={leafYoung} x1="150" y1="175" x2="212" y2="148" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#27745F" />
          <stop offset="100%" stopColor="#66B39A" />
        </linearGradient>
      </defs>

      {/* Main entry stem from behind right corner of the Hero tablet */}
      <path
        d="M104 176C124 166 138 158 148 150"
        stroke="#216350"
        strokeWidth="2.4"
        strokeLinecap="round"
      />

      {/* Slender Branch 1: sweeping gracefully upward beside the right side of the tablet */}
      <path
        d="M144 152C151 128 158 100 166 74C171 58 176 44 183 32"
        stroke="#276C58"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      {/* Petioles for upper branch leaves */}
      <path d="M158 102C164 98 170 94 176 92" stroke="#2A725D" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M164 78C158 72 153 67 148 62" stroke="#2A725D" strokeWidth="1.1" strokeLinecap="round" />

      {/* Slender Branch 2: curving gently outward toward the bottom-right edge */}
      <path
        d="M148 151C162 154 178 160 198 167"
        stroke="#276C58"
        strokeWidth="1.45"
        strokeLinecap="round"
      />
      <path d="M172 158C178 165 184 172 190 178" stroke="#2A725D" strokeWidth="1.1" strokeLinecap="round" />

      {/* Primary Natural Leaf entering from the right corner */}
      <path
        d="M136 156C144 134 164 116 196 112C198 112 203 113 205 115C192 138 174 155 144 158C140 158 137 157 136 156Z"
        fill={`url(#${leafMain})`}
      />
      <path
        d="M142 154C160 140 179 128 198 117"
        stroke="#CBE7DD"
        strokeOpacity="0.34"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
      <path
        d="M160 141C164 134 170 128 176 125M172 134C178 134 184 132 189 128"
        stroke="#CBE7DD"
        strokeOpacity="0.22"
        strokeWidth="0.85"
        strokeLinecap="round"
      />

      {/* Branch 1 - Leaf A (medium organic leaf extending right) */}
      <path
        d="M172 93C176 78 188 68 208 69C204 85 191 96 174 96C172 96 171 95 172 93Z"
        fill={`url(#${leafSoft})`}
      />
      <path
        d="M175 92C185 83 195 76 204 71"
        stroke="#D4ECE3"
        strokeOpacity="0.32"
        strokeWidth="0.95"
        strokeLinecap="round"
      />

      {/* Branch 1 - Leaf B (smaller inward-tilted organic leaf near tablet edge) */}
      <path
        d="M150 64C140 53 139 40 147 28C157 38 160 51 153 63C152 65 151 65 150 64Z"
        fill={`url(#${leafYoung})`}
      />
      <path
        d="M150 60C148 50 148 40 148 32"
        stroke="#D4ECE3"
        strokeOpacity="0.28"
        strokeWidth="0.85"
        strokeLinecap="round"
      />

      {/* Branch 1 - Tip Leaf (delicate tapered leaf extending past top-right) */}
      <path
        d="M181 34C181 20 189 10 202 6C203 19 196 31 184 36C182 37 181 36 181 34Z"
        fill={`url(#${leafSoft})`}
      />
      <path
        d="M184 33C189 24 194 16 199 9"
        stroke="#D4ECE3"
        strokeOpacity="0.3"
        strokeWidth="0.8"
        strokeLinecap="round"
      />

      {/* Branch 2 - Lower-right leaf extending slightly outside frame */}
      <path
        d="M192 166C197 153 206 146 218 148C214 162 204 170 193 169C191 169 191 167 192 166Z"
        fill={`url(#${leafYoung})`}
      />
      <path
        d="M195 165C202 158 208 153 215 150"
        stroke="#D4ECE3"
        strokeOpacity="0.28"
        strokeWidth="0.8"
        strokeLinecap="round"
      />

      {/* Branch 2 - Delicate lower bud leaf */}
      <path
        d="M186 176C191 174 198 176 204 183C196 186 188 184 184 179C184 177 185 176 186 176Z"
        fill={`url(#${leafMain})`}
      />
    </svg>
  );
}

/**
 * Tall, naturally wavy Botanical Line-Art vine for the right edge of the navy footer:
 * fine stems and organic leaves of varying sizes with ultra-subtle fill (fillOpacity: 0.06)
 * that soften near the bottom logo zone and fade gently into the dark navy background.
 */
export function CornerLeafCluster({
  variant = "tablet",
  className,
}: CornerLeafClusterProps) {
  const id = React.useId().replace(/:/g, "");
  const gradPrimary = `leaf-primary-${id}`;
  const gradSecondary = `leaf-secondary-${id}`;
  const gradStroke = `leaf-stroke-${id}`;
  const gradVein = `leaf-vein-${id}`;

  if (variant === "footer") {
    return (
      <svg
        viewBox="0 0 260 440"
        preserveAspectRatio="xMaxYMid meet"
        fill="none"
        aria-hidden="true"
        className={className}
      >
        <defs>
          <linearGradient id={gradStroke} x1="255" y1="430" x2="135" y2="25" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#2EA388" stopOpacity="0.16" />
            <stop offset="32%" stopColor="#3BB89B" stopOpacity="0.34" />
            <stop offset="75%" stopColor="#3BB89B" stopOpacity="0.36" />
            <stop offset="100%" stopColor="#2EA388" stopOpacity="0.08" />
          </linearGradient>
          <linearGradient id={gradVein} x1="245" y1="410" x2="140" y2="30" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#4FD1B2" stopOpacity="0.1" />
            <stop offset="55%" stopColor="#4FD1B2" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#4FD1B2" stopOpacity="0.08" />
          </linearGradient>
        </defs>

        {/* Primary tall undulating S-curve vine along the right edge */}
        <path
          d="M250 442C242 396 218 364 214 326C210 286 238 250 232 208C226 168 194 142 194 102C194 68 214 42 232 18"
          stroke={`url(#${gradStroke})`}
          strokeWidth="1.25"
          strokeLinecap="round"
        />

        {/* Secondary slender side branch growing directly out of (223.8, 267.8) on the main vine */}
        <path
          d="M223.8 267.8C234 244 245 218 249 184"
          stroke={`url(#${gradStroke})`}
          strokeWidth="0.95"
          strokeLinecap="round"
        />

        {/* Delicate lower side twig attached flush at (222, 359) on the main vine */}
        <path
          d="M222 359C204 348 185 343 164 344"
          stroke={`url(#${gradStroke})`}
          strokeWidth="0.9"
          strokeLinecap="round"
        />

        {/* Upper tip bud (y=16..46) */}
        <path
          d="M228 24C226 14 231 6 241 3C243 13 238 22 229 26Z"
          fill="#2EB496"
          fillOpacity="0.06"
          stroke={`url(#${gradStroke})`}
          strokeWidth="0.95"
          strokeLinejoin="round"
        />

        {/* Upper inner arching leaf (y=40..78) */}
        <path
          d="M204 68C184 56 172 40 172 22C190 30 202 46 206 66Z"
          fill="#2EB496"
          fillOpacity="0.06"
          stroke={`url(#${gradStroke})`}
          strokeWidth="1"
          strokeLinejoin="round"
        />
        <path
          d="M202 64C191 50 181 37 175 26"
          stroke={`url(#${gradVein})`}
          strokeWidth="0.7"
          strokeLinecap="round"
        />

        {/* Upper outer leaf (y=68..106) */}
        <path
          d="M198 94C212 76 232 66 254 70C242 90 222 100 198 96Z"
          fill="#2EB496"
          fillOpacity="0.06"
          stroke={`url(#${gradStroke})`}
          strokeWidth="1"
          strokeLinejoin="round"
        />
        <path
          d="M202 94C218 83 234 75 248 72"
          stroke={`url(#${gradVein})`}
          strokeWidth="0.7"
          strokeLinecap="round"
        />

        {/* Mid-upper slender inward leaf (y=110..158) */}
        <path
          d="M198 134C172 132 150 120 138 102C162 100 184 112 200 132Z"
          fill="#2EB496"
          fillOpacity="0.06"
          stroke={`url(#${gradStroke})`}
          strokeWidth="1.05"
          strokeLinejoin="round"
        />
        <path
          d="M194 130C176 122 158 114 144 105"
          stroke={`url(#${gradVein})`}
          strokeWidth="0.75"
          strokeLinecap="round"
        />

        {/* Companion stem small leaf (y=148..184) */}
        <path
          d="M242 184C244 168 251 156 260 150C260 165 253 178 243 186Z"
          fill="#2EB496"
          fillOpacity="0.06"
          stroke={`url(#${gradStroke})`}
          strokeWidth="0.9"
          strokeLinejoin="round"
        />

        {/* Mid-section broad natural leaf (y=192..246) */}
        <path
          d="M230 224C202 222 180 208 168 186C194 186 216 200 232 222Z"
          fill="#2EB496"
          fillOpacity="0.06"
          stroke={`url(#${gradStroke})`}
          strokeWidth="1.05"
          strokeLinejoin="round"
        />
        <path
          d="M226 220C206 211 188 200 174 190"
          stroke={`url(#${gradVein})`}
          strokeWidth="0.75"
          strokeLinecap="round"
        />

        {/* Mid-lower delicate right leaf (y=244..286) */}
        <path
          d="M224 274C236 258 248 250 260 252C252 268 239 278 225 276Z"
          fill="#2EB496"
          fillOpacity="0.06"
          stroke={`url(#${gradStroke})`}
          strokeWidth="0.9"
          strokeLinejoin="round"
        />

        {/* Lower subtle inward leaf (y=298..348) */}
        <path
          d="M214 326C190 320 172 306 164 286C186 288 204 302 215 324Z"
          fill="#2EB496"
          fillOpacity="0.05"
          stroke={`url(#${gradStroke})`}
          strokeWidth="0.95"
          strokeLinejoin="round"
        />
        <path
          d="M210 322C194 312 180 301 169 290"
          stroke={`url(#${gradVein})`}
          strokeWidth="0.7"
          strokeLinecap="round"
        />

        {/* Lower twig leaf fading softly near bottom edge */}
        <path
          d="M174 344C160 338 148 340 138 350C152 356 165 354 175 346Z"
          fill="#2EB496"
          fillOpacity="0.05"
          stroke={`url(#${gradStroke})`}
          strokeWidth="0.85"
          strokeLinejoin="round"
        />

        {/* Bottom trailing small leaf */}
        <path
          d="M236 392C242 378 250 370 260 368C257 382 248 391 237 394Z"
          fill="#2EB496"
          fillOpacity="0.05"
          stroke={`url(#${gradStroke})`}
          strokeWidth="0.85"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 110 110"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient id={gradPrimary} x1="14" y1="96" x2="94" y2="16" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0C4F41" />
          <stop offset="55%" stopColor="#168A72" />
          <stop offset="100%" stopColor="#28C39C" />
        </linearGradient>
        <linearGradient id={gradSecondary} x1="18" y1="98" x2="100" y2="54" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#09382F" />
          <stop offset="100%" stopColor="#147964" />
        </linearGradient>
      </defs>

      <path
        d="M14 96C34 70 64 52 98 52C80 78 50 96 14 96Z"
        fill={`url(#${gradSecondary})`}
      />
      <path
        d="M12 96C18 52 44 22 92 14C86 58 58 88 12 96Z"
        fill={`url(#${gradPrimary})`}
      />
      <path
        d="M18 90C40 64 62 42 84 22"
        stroke="#FFFFFF"
        strokeOpacity="0.38"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}
