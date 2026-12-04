import React from 'react';

export default function Logo({ variant = 'default', height = 48, className = '' }) {
  const isLight = variant === 'light';

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`} style={{ height: `${height}px` }}>
      <svg
        viewBox="0 0 340 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ height: '100%', width: 'auto', display: 'block' }}
      >
        <defs>
          {/* Burgundy Gradient for Left Arch & PRAS */}
          <linearGradient id="prasBurgundy" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#A62B2B" />
            <stop offset="60%" stopColor="#8C2020" />
            <stop offset="100%" stopColor="#661212" />
          </linearGradient>

          {/* Gold Gradient for Right Arch & inc. */}
          <linearGradient id="prasGold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F3BA45" />
            <stop offset="50%" stopColor="#D99E2B" />
            <stop offset="100%" stopColor="#B07C18" />
          </linearGradient>

          {/* Shadow Filter */}
          <filter id="logoShadow" x="-10%" y="-10%" width="120%" height="120%">
            <feDropShadow dx="1" dy="2" stdDeviation="2" floodOpacity="0.15" />
          </filter>
        </defs>

        {/* EMBLEM 'P' ICON */}
        <g filter="url(#logoShadow)">
          {/* Left Main Arch (Burgundy) */}
          <path
            d="M 28 80 C 12 80 8 64 8 40 C 8 20 18 10 32 10 L 32 80 Z"
            fill="url(#prasBurgundy)"
          />
          {/* Right Top Curve (Gold) */}
          <path
            d="M 36 10 C 56 10 66 22 66 38 C 66 52 54 62 36 62 L 36 10 Z"
            fill="url(#prasGold)"
          />
          {/* Bottom Left Amber Dot */}
          <circle cx="48" cy="74" r="9" fill="url(#prasGold)" />
        </g>

        {/* TYPOGRAPHY: PRAS */}
        <text
          x="88"
          y="56"
          fontFamily="'Outfit', 'Plus Jakarta Sans', sans-serif"
          fontWeight="800"
          fontSize="48"
          letterSpacing="-1"
          fill="url(#prasBurgundy)"
        >
          PRAS
        </text>

        {/* TYPOGRAPHY: inc. */}
        <text
          x="222"
          y="56"
          fontFamily="'Outfit', 'Plus Jakarta Sans', sans-serif"
          fontWeight="700"
          fontSize="42"
          letterSpacing="-0.5"
          fill="url(#prasGold)"
        >
          inc.
        </text>

        {/* TAGLINE: Devoted to You */}
        <text
          x="214"
          y="84"
          textAnchor="end"
          fontFamily="'Plus Jakarta Sans', sans-serif"
          fontWeight="500"
          fontSize="17"
          letterSpacing="1.2"
          fill={isLight ? "#E2E8F0" : "#222222"}
        >
          Devoted to You
        </text>
      </svg>
    </div>
  );
}
