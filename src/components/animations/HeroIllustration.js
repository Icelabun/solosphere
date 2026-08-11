import React from 'react';
import { Box } from '@mui/material';

const HeroIllustration = () => (
  <Box sx={{ width: '100%', minHeight: 320, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
    <svg viewBox="0 0 420 320" width="100%" height="100%" preserveAspectRatio="xMidYMid meet">
      <defs>
        <linearGradient id="hero-grad" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stopColor="#4F46E5" />
          <stop offset="100%" stopColor="#3B82F6" />
        </linearGradient>
        <linearGradient id="card-grad" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stopColor="#0f172a" />
          <stop offset="100%" stopColor="#1e3a8a" />
        </linearGradient>
      </defs>

      <rect x="0" y="0" width="420" height="320" rx="32" fill="rgba(255,255,255,0.06)" />
      <rect x="20" y="24" width="380" height="272" rx="28" fill="url(#card-grad)" opacity="0.95" />
      <rect x="36" y="54" width="160" height="24" rx="12" fill="url(#hero-grad)" opacity="0.95" />
      <rect x="36" y="94" width="320" height="12" rx="6" fill="#94a3b8" opacity="0.6" />
      <rect x="36" y="116" width="280" height="12" rx="6" fill="#94a3b8" opacity="0.45" />
      <rect x="36" y="138" width="240" height="12" rx="6" fill="#94a3b8" opacity="0.3" />

      <g transform="translate(42, 180)">
        <rect x="0" y="0" width="116" height="76" rx="16" fill="#2563eb" opacity="0.95" />
        <rect x="14" y="18" width="88" height="12" rx="6" fill="#bfdbfe" />
        <rect x="14" y="38" width="66" height="12" rx="6" fill="#bfdbfe" />
      </g>

      <g transform="translate(194, 170)">
        <rect x="0" y="0" width="110" height="90" rx="20" fill="#1e3a8a" opacity="0.9" />
        <circle cx="54" cy="36" r="14" fill="#7dd3fc" />
        <path d="M26 64h56" stroke="#93c5fd" strokeWidth="8" strokeLinecap="round" />
      </g>

      <g transform="translate(324, 92)">
        <circle cx="30" cy="28" r="18" fill="#60a5fa" opacity="0.85" />
        <circle cx="24" cy="20" r="5" fill="#fff" opacity="0.8" />
        <circle cx="38" cy="36" r="4" fill="#bfdbfe" opacity="0.75" />
      </g>

      <path d="M64 250 C 110 230 170 220 220 228 C 270 236 320 248 356 224" stroke="#60a5fa" strokeWidth="6" fill="none" opacity="0.55" strokeLinecap="round" />
      <circle cx="82" cy="242" r="8" fill="#38bdf8" opacity="0.85" />
      <circle cx="210" cy="238" r="6" fill="#60a5fa" opacity="0.75" />
      <circle cx="326" cy="216" r="10" fill="#93c5fd" opacity="0.8" />
    </svg>
  </Box>
);

export default HeroIllustration;
