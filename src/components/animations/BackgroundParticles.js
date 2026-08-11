import React from 'react';
import { Box } from '@mui/material';

const Particle = ({ cx, cy, r, delay, fill }) => (
  <circle cx={cx} cy={cy} r={r} fill={fill} style={{ opacity: 0.08 }}>
    <animate attributeName="r" values={`${r};${r * 1.6};${r}`} dur="6s" repeatCount="indefinite" begin={`${delay}s`} />
    <animate attributeName="opacity" values="0.06;0.18;0.06" dur="6s" repeatCount="indefinite" begin={`${delay}s`} />
  </circle>
);

const BackgroundParticles = () => (
  <Box sx={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 0 }} aria-hidden>
    <svg width="100%" height="100%" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="g1" cx="30%" cy="30%">
          <stop offset="0%" stopColor="#4CAAFF" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#4CAAFF" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="g2" cx="70%" cy="70%">
          <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0" />
        </radialGradient>
      </defs>

      <g>
        <circle cx="12%" cy="18%" r="220" fill="url(#g1)"></circle>
        <circle cx="88%" cy="78%" r="180" fill="url(#g2)"></circle>
      </g>

      <g>
        <Particle cx="20%" cy="40%" r="6" delay={0} fill="#4CAAFF" />
        <Particle cx="35%" cy="20%" r="4" delay={1.2} fill="#8B5CF6" />
        <Particle cx="60%" cy="30%" r="5" delay={2.4} fill="#22C55E" />
        <Particle cx="75%" cy="55%" r="7" delay={0.8} fill="#F97316" />
        <Particle cx="50%" cy="70%" r="5" delay={1.6} fill="#4CAAFF" />
      </g>
    </svg>
  </Box>
);

export default BackgroundParticles;
