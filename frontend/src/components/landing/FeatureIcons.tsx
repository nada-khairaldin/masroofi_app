"use client";

import * as React from "react";

/**
 * Bold duotone FinTech icons for the 4 Features cards (solid filled shapes
 * with contrasting highlights so they carry strong visual weight).
 */
export function FeatureIcon({
  id,
  className = "w-9 h-9",
}: {
  id: "budget" | "expenses" | "alerts" | "security";
  className?: string;
}) {
  switch (id) {
    case "budget":
      return (
        <svg viewBox="0 0 40 40" fill="none" aria-hidden="true" className={className}>
          {/* Solid wallet back flap */}
          <path
            d="M7 13C7 10.2 9.2 8 12 8H28C30.2 8 32 9.8 32 12V14H7V13Z"
            fill="#0F6B57"
          />
          {/* Solid wallet main body */}
          <rect x="6" y="12" width="28" height="20" rx="5" fill="#168A72" />
          {/* Clasp pocket */}
          <path
            d="M25 18H34V26H25C22.8 26 21 24.2 21 22C21 19.8 22.8 18 25 18Z"
            fill="#0D5747"
          />
          {/* Gold clasp dot */}
          <circle cx="25.5" cy="22" r="2.2" fill="#E9B44C" />
        </svg>
      );

    case "expenses":
      return (
        <svg viewBox="0 0 40 40" fill="none" aria-hidden="true" className={className}>
          {/* Main pie circle */}
          <path
            d="M19 7C11.8 7 6 12.8 6 20C6 27.2 11.8 33 19 33C26.2 33 32 27.2 32 20H19V7Z"
            fill="#168A72"
          />
          {/* Highlighted popped wedge */}
          <path
            d="M21.5 5.5V17.5H33.5C33.5 10.9 28.1 5.5 21.5 5.5Z"
            fill="#E9B44C"
          />
        </svg>
      );

    case "alerts":
      return (
        <svg viewBox="0 0 40 40" fill="none" aria-hidden="true" className={className}>
          {/* Bell dome */}
          <path
            d="M20 6C14.5 6 10 10.5 10 16V22.5L7.4 26.2C6.8 27 7.4 28.2 8.4 28.2H31.6C32.6 28.2 33.2 27 32.6 26.2L30 22.5V16C30 10.5 25.5 6 20 6Z"
            fill="#168A72"
          />
          {/* Bell clapper */}
          <path
            d="M16.5 29.5C17 31.5 18.4 33 20 33C21.6 33 23 31.5 23.5 29.5H16.5Z"
            fill="#0D5747"
          />
          {/* Notification badge */}
          <circle cx="28.5" cy="11" r="4.5" fill="#E9B44C" stroke="#FFFFFF" strokeWidth="1.5" />
        </svg>
      );

    case "security":
      return (
        <svg viewBox="0 0 40 40" fill="none" aria-hidden="true" className={className}>
          {/* Solid shield */}
          <path
            d="M20 5L8 10V18.5C8 26.4 13.1 33.4 20 35.5C26.9 33.4 32 26.4 32 18.5V10L20 5Z"
            fill="#168A72"
          />
          {/* Subtle darker half for 3D depth */}
          <path
            d="M20 5V35.5C26.9 33.4 32 26.4 32 18.5V10L20 5Z"
            fill="#0F6B57"
            fillOpacity="0.45"
          />
          {/* Crisp checkmark */}
          <path
            d="M14.8 20.2L18.3 23.7L25.5 16.5"
            stroke="#FFFFFF"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}

/**
 * Rich illustrative FinTech icons for the 3 "How It Works" cards
 * matching the Calendar+Clock, Receipt+Plus, and Growth Bar Chart badges.
 */
export function HowItWorksIllustration({
  stepIndex,
  className = "w-16 h-16",
}: {
  stepIndex: number;
  className?: string;
}) {
  if (stepIndex === 0) {
    return (
      <svg viewBox="0 0 72 72" fill="none" aria-hidden="true" className={className}>
        {/* Calendar shadow & card */}
        <rect x="10" y="13" width="44" height="44" rx="9" fill="#DCE8E4" />
        <rect x="8" y="11" width="44" height="44" rx="9" fill="#FFFFFF" stroke="#D1DFDA" strokeWidth="1.5" />
        {/* Green calendar header */}
        <path d="M8 20C8 15 12 11 17 11H43C48 11 52 15 52 20V23H8V20Z" fill="#168A72" />
        {/* Calendar rings */}
        <rect x="18" y="7" width="4" height="8" rx="2" fill="#14253D" />
        <rect x="38" y="7" width="4" height="8" rx="2" fill="#14253D" />
        {/* Grid squares */}
        <rect x="15" y="29" width="7" height="6" rx="1.5" fill="#DCE9E4" />
        <rect x="26" y="29" width="7" height="6" rx="1.5" fill="#168A72" fillOpacity="0.3" />
        <rect x="37" y="29" width="7" height="6" rx="1.5" fill="#DCE9E4" />
        <rect x="15" y="39" width="7" height="6" rx="1.5" fill="#DCE9E4" />
        <rect x="26" y="39" width="7" height="6" rx="1.5" fill="#DCE9E4" />
        {/* Clock badge bottom-right */}
        <circle cx="50" cy="48" r="13" fill="#FFFFFF" stroke="#168A72" strokeWidth="2.5" />
        <path d="M50 41.5V48L54.5 50.5" stroke="#14253D" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  if (stepIndex === 1) {
    return (
      <svg viewBox="0 0 72 72" fill="none" aria-hidden="true" className={className}>
        {/* Receipt shadow & body */}
        <path
          d="M15 12C15 9.8 16.8 8 19 8H45C47.2 8 49 9.8 49 12V56L44 52.5L39 56L34 52.5L29 56L24 52.5L19 56L15 53V12Z"
          fill="#FFFFFF"
          stroke="#D1DFDA"
          strokeWidth="1.5"
        />
        {/* Receipt top accent & lines */}
        <rect x="21" y="15" width="22" height="5" rx="2.5" fill="#168A72" fillOpacity="0.22" />
        <rect x="21" y="25" width="16" height="3.2" rx="1.6" fill="#94A3B8" fillOpacity="0.55" />
        <rect x="21" y="32" width="20" height="3.2" rx="1.6" fill="#94A3B8" fillOpacity="0.55" />
        <rect x="21" y="39" width="13" height="3.2" rx="1.6" fill="#94A3B8" fillOpacity="0.55" />
        {/* Solid green + badge */}
        <circle cx="51" cy="49" r="13" fill="#168A72" stroke="#FFFFFF" strokeWidth="2.5" />
        <path d="M51 43.5V54.5M45.5 49H56.5" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 72 72" fill="none" aria-hidden="true" className={className}>
      {/* Ascending solid FinTech bars */}
      <rect x="11" y="42" width="10" height="17" rx="3" fill="#9AD6C8" />
      <rect x="25" y="33" width="10" height="26" rx="3" fill="#2EB496" />
      <rect x="39" y="23" width="10" height="36" rx="3" fill="#168A72" />
      <rect x="53" y="14" width="10" height="45" rx="3" fill="#0E5E4D" />
      {/* Bold rising growth arrow */}
      <path
        d="M12 31L29 20L41 24L57 10"
        stroke="#E9B44C"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M49 9.5H58V18.5"
        stroke="#E9B44C"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
