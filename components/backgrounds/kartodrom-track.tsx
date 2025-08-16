'use client';

import { motion } from 'framer-motion';

// Simplified Kartodrom Albania Track - Optimized for performance
export function KartodromTrackBackground() {
  // Simplified path - keeping the essential serpentine shape
  const trackPath = `
    M 200 100
    L 700 100
    Q 750 100, 750 150
    Q 750 200, 700 200
    L 300 200
    Q 250 200, 250 250
    Q 250 300, 300 300
    L 700 300
    Q 750 300, 750 350
    Q 750 400, 700 400
    L 300 400
    Q 250 400, 250 450
    Q 250 500, 300 500
    L 700 500
    Q 750 500, 750 450
    L 750 150
    Q 750 100, 700 100
    L 200 100
    Q 150 100, 150 150
    L 150 450
    Q 150 500, 200 500
  `;

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <svg
        className="absolute inset-0 w-full h-full opacity-20"
        viewBox="0 0 900 600"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          <path
            id="track"
            d={trackPath}
          />
        </defs>

        {/* Simple track outline */}
        <use
          href="#track"
          fill="none"
          stroke="rgba(220, 38, 38, 0.3)"
          strokeWidth="40"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Animated pulse - simple and fast */}
        <motion.use
          href="#track"
          fill="none"
          stroke="rgba(220, 38, 38, 0.5)"
          strokeWidth="38"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{
            duration: 3,
            ease: "linear",
            repeat: Infinity,
          }}
        />

        {/* Single animated kart for performance */}
        <motion.circle
          r="6"
          fill="#DC2626"
        >
          <animateMotion
            dur="10s"
            repeatCount="indefinite"
            rotate="auto"
          >
            <mpath href="#track" />
          </animateMotion>
        </motion.circle>
      </svg>
    </div>
  );
}