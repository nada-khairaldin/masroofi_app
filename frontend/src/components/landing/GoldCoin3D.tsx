"use client";

import * as React from "react";

export interface GoldCoin3DProps {
  /** Perspective preset matching the reference composition */
  tilt?: "left" | "right" | "ground";
  className?: string;
}

/**
 * True 3D-extruded metallic gold coin with mathematically tangent cylinder rim,
 * milled edge ridges, recessed inner bevel, glossy sheen, and perspective-projected "$".
 */
export function GoldCoin3D({ tilt = "left", className }: GoldCoin3DProps) {
  const id = React.useId().replace(/:/g, "");
  const rimGrad = `coin-rim-${id}`;
  const faceGrad = `coin-face-${id}`;
  const dishGrad = `coin-dish-${id}`;
  const sheenClip = `coin-clip-${id}`;

  const isGround = tilt === "ground";
  const cx = 50;
  const cy = 50;
  const rx = isGround ? 31 : 22;
  const ry = isGround ? 15 : 31;
  const depth = isGround ? 0 : tilt === "left" ? 7 : -7;
  const depthY = isGround ? 7 : 0;
  const rotation = tilt === "left" ? -28 : tilt === "right" ? 26 : -6;
  const perspectiveScaleX = isGround ? 1 : rx / ry;
  const perspectiveScaleY = isGround ? ry / rx : 1;

  // Tangent cylinder wall path connecting front ellipse poles to back ellipse
  const wallPath = isGround
    ? `M ${cx - rx} ${cy} L ${cx - rx} ${cy + depthY} A ${rx} ${ry} 0 0 0 ${cx + rx} ${cy + depthY} L ${cx + rx} ${cy} Z`
    : depth > 0
      ? `M ${cx} ${cy - ry} L ${cx + depth} ${cy - ry} A ${rx} ${ry} 0 0 1 ${cx + depth} ${cy + ry} L ${cx} ${cy + ry} Z`
      : `M ${cx} ${cy - ry} L ${cx + depth} ${cy - ry} A ${rx} ${ry} 0 0 0 ${cx + depth} ${cy + ry} L ${cx} ${cy + ry} Z`;

  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient
          id={rimGrad}
          x1={isGround ? "18" : "45"}
          y1={isGround ? "45" : "18"}
          x2={isGround ? "82" : "58"}
          y2={isGround ? "62" : "82"}
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#F5C754" />
          <stop offset="30%" stopColor="#B87814" />
          <stop offset="65%" stopColor="#E4A932" />
          <stop offset="100%" stopColor="#855208" />
        </linearGradient>

        <linearGradient id={faceGrad} x1="24" y1="18" x2="76" y2="82" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFF2B8" />
          <stop offset="38%" stopColor="#F6C853" />
          <stop offset="78%" stopColor="#DB9B24" />
          <stop offset="100%" stopColor="#B97B12" />
        </linearGradient>

        <linearGradient id={dishGrad} x1="28" y1="22" x2="72" y2="78" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#C98818" />
          <stop offset="50%" stopColor="#F4C24B" />
          <stop offset="100%" stopColor="#FFE99E" />
        </linearGradient>

        <clipPath id={sheenClip}>
          <ellipse cx={cx} cy={cy} rx={rx - 1} ry={ry - 1} />
        </clipPath>
      </defs>

      <g transform={`rotate(${rotation} ${cx} ${cy})`}>
        {/* Soft ambient shadow */}
        <ellipse
          cx={cx + depth * 0.6}
          cy={cy + depthY + 5}
          rx={rx * 0.95}
          ry={ry * 0.95}
          fill="#784C07"
          fillOpacity="0.18"
        />

        {/* True 3D extruded coin edge */}
        <path d={wallPath} fill={`url(#${rimGrad})`} />

        {/* Subtle milled ridges on coin side wall */}
        {!isGround &&
          [-0.65, -0.35, 0, 0.35, 0.65].map((t) => {
            const yPos = cy + t * ry;
            const xEdge = cx + (depth > 0 ? rx * Math.sqrt(1 - t * t) : -rx * Math.sqrt(1 - t * t));
            return (
              <line
                key={t}
                x1={xEdge}
                y1={yPos}
                x2={xEdge + depth}
                y2={yPos}
                stroke="#FFF0B8"
                strokeOpacity="0.32"
                strokeWidth="1.1"
                strokeLinecap="round"
              />
            );
          })}

        {/* Front face outer ring */}
        <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={`url(#${faceGrad})`} />

        {/* Crisp chamfered outer highlight */}
        <ellipse
          cx={cx}
          cy={cy}
          rx={rx - 0.6}
          ry={ry - 0.6}
          stroke="#FFF9D6"
          strokeOpacity="0.7"
          strokeWidth="1"
        />

        {/* Recessed inner face */}
        <ellipse
          cx={cx}
          cy={cy}
          rx={rx * 0.77}
          ry={ry * 0.77}
          fill={`url(#${dishGrad})`}
          stroke="#9E650C"
          strokeOpacity="0.45"
          strokeWidth="1.2"
        />

        {/* Glossy diagonal light sheen */}
        <g clipPath={`url(#${sheenClip})`} opacity="0.28">
          <path
            d={`M ${cx - rx * 1.1} ${cy - ry * 0.2} L ${cx + rx * 0.4} ${cy - ry * 1.2} L ${cx + rx * 0.9} ${cy - ry * 0.9} L ${cx - rx * 0.6} ${cy + ry * 0.2} Z`}
            fill="#FFFFFF"
          />
        </g>

        {/* Perspective-projected embossed $ mark */}
        <g
          transform={`translate(${cx} ${cy}) scale(${perspectiveScaleX} ${perspectiveScaleY})`}
        >
          {/* Subtle emboss highlight offset */}
          <path
            d="M0 -13.5V13.5M4.8 -7.8C4.8 -10.2 2.7 -11.6 0 -11.6C-2.8 -11.6 -4.9 -10 -4.9 -7.7C-4.9 -5.3 -2.7 -4.2 0.2 -3.4C3.1 -2.6 5 -1.3 5 1.3C5 3.9 2.9 5.5 0 5.5C-3 5.5 -5.1 3.8 -5.1 1.4"
            transform="translate(0.9, 0.9)"
            stroke="#FFF2B8"
            strokeOpacity="0.5"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Engraved bronze-gold $ */}
          <path
            d="M0 -13.5V13.5M4.8 -7.8C4.8 -10.2 2.7 -11.6 0 -11.6C-2.8 -11.6 -4.9 -10 -4.9 -7.7C-4.9 -5.3 -2.7 -4.2 0.2 -3.4C3.1 -2.6 5 -1.3 5 1.3C5 3.9 2.9 5.5 0 5.5C-3 5.5 -5.1 3.8 -5.1 1.4"
            stroke="#8B5707"
            strokeOpacity="0.9"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      </g>
    </svg>
  );
}
