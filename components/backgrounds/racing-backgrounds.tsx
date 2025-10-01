'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

// Checkered Flag Pattern Background
export function CheckeredFlagBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="checkerboard" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
              <rect x="0" y="0" width="20" height="20" fill="white" />
              <rect x="20" y="20" width="20" height="20" fill="white" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#checkerboard)" />
        </svg>
      </div>
      <motion.div
        className="absolute inset-0"
        animate={{
          backgroundPosition: ['0% 0%', '100% 100%'],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: 'linear',
        }}
        style={{
          background: 'radial-gradient(circle at 50% 50%, rgba(220, 38, 38, 0.1) 0%, transparent 70%)',
          backgroundSize: '200% 200%',
        }}
      />
    </div>
  );
}

// Speed Lines Animation
export function SpeedLinesBackground() {
  // Use deterministic positions based on index
  const limeLines = [...Array(20)].map((_, i) => ({
    top: `${(i * 5) % 100}%`,
    duration: 2 + (i % 3),
    delay: (i % 4) * 0.5,
  }));
  
  const cyanLines = [...Array(10)].map((_, i) => ({
    top: `${((i * 10) + 5) % 100}%`,
    duration: 1.5 + (i % 2),
    delay: (i % 3) * 0.7,
  }));

  return (
    <div className="absolute inset-0 overflow-hidden">
      {limeLines.map((line, i) => (
        <motion.div
          key={i}
          className="absolute h-[1px] bg-gradient-to-r from-transparent via-racing-red to-transparent opacity-30"
          style={{
            left: '-100%',
            top: line.top,
            width: '200%',
          }}
          animate={{
            x: ['0%', '200%'],
          }}
          transition={{
            duration: line.duration,
            repeat: Infinity,
            delay: line.delay,
            ease: 'linear',
          }}
        />
      ))}
      {cyanLines.map((line, i) => (
        <motion.div
          key={`cyan-${i}`}
          className="absolute h-[2px] bg-gradient-to-r from-transparent via-white to-transparent opacity-20"
          style={{
            left: '-100%',
            top: line.top,
            width: '150%',
          }}
          animate={{
            x: ['0%', '250%'],
          }}
          transition={{
            duration: line.duration,
            repeat: Infinity,
            delay: line.delay,
            ease: 'linear',
          }}
        />
      ))}
    </div>
  );
}

// Track Outline Animation
export function RaceTrackBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <svg
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 1000 600"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Kartodrom Albania serpentine track */}
        <defs>
          <path
            id="racetrack"
            d="M 200 100 L 700 100 Q 750 100 750 150 Q 750 200 700 200 L 300 200 Q 250 200 250 250 Q 250 300 300 300 L 700 300 Q 750 300 750 350 Q 750 400 700 400 L 300 400 Q 250 400 250 450 Q 250 500 300 500 L 700 500 Q 800 500 800 400 L 800 200 Q 800 100 700 100"
          />
        </defs>
        
        {/* Track surface */}
        <use
          href="#racetrack"
          fill="none"
          stroke="rgba(220, 38, 38, 0.2)"
          strokeWidth="40"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        
        {/* Animated outline */}
        <motion.use
          href="#racetrack"
          fill="none"
          stroke="rgba(220, 38, 38, 0.4)"
          strokeWidth="35"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: 'linear',
          }}
        />
        
        {/* Racing karts */}
        <motion.circle
          r="8"
          fill="#DC2626"
          filter="url(#glow)"
        >
          <animateMotion
            dur="8s"
            repeatCount="indefinite"
            rotate="auto"
          >
            <mpath href="#racetrack" />
          </animateMotion>
        </motion.circle>
        
        <motion.circle
          r="7"
          fill="#FFFFFF"
          opacity="0.9"
        >
          <animateMotion
            dur="8s"
            begin="2.7s"
            repeatCount="indefinite"
            rotate="auto"
          >
            <mpath href="#racetrack" />
          </animateMotion>
        </motion.circle>
        
        <motion.circle
          r="7"
          fill="#FF6B00"
          opacity="0.8"
        >
          <animateMotion
            dur="8s"
            begin="5.3s"
            repeatCount="indefinite"
            rotate="auto"
          >
            <mpath href="#racetrack" />
          </animateMotion>
        </motion.circle>
        
        <defs>
          <filter id="glow">
            <feGaussianBlur stdDeviation="4" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
      </svg>
    </div>
  );
}

// Particle Effects (Tire Smoke/Sparks) - Client-side only
export function ParticleEffectsBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (!isClient) return;
    
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      life: number;
      maxLife: number;
      color: string;
      size: number;
    }> = [];

    const colors = ['#DC2626', '#FFFFFF', '#FFFFFF'];
    let particleCounter = 0;

    function createParticle() {
      particleCounter++;
      const index = particleCounter % 3;
      return {
        x: (canvas.width / 4) * (1 + index),
        y: canvas.height + 10,
        vx: ((index - 1) * 0.5),
        vy: -2 - (index * 0.5),
        life: 0,
        maxLife: 90,
        color: colors[index],
        size: 2 + index,
      };
    }

    let frameCount = 0;
    function animate() {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      frameCount++;
      // Add new particles deterministically
      if (frameCount % 10 === 0) {
        particles.push(createParticle());
      }

      // Update and draw particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.life++;
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.02; // gravity

        const lifeRatio = p.life / p.maxLife;
        const opacity = 1 - lifeRatio;

        ctx.globalAlpha = opacity * 0.5;
        ctx.fillStyle = p.color;
        ctx.shadowBlur = 10;
        ctx.shadowColor = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * (1 - lifeRatio * 0.5), 0, Math.PI * 2);
        ctx.fill();

        if (p.life >= p.maxLife) {
          particles.splice(i, 1);
        }
      }

      requestAnimationFrame(animate);
    }

    animate();

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, [isClient]);

  if (!isClient) {
    return <div className="absolute inset-0 pointer-events-none" />;
  }

  return <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none" />;
}

// Grid Road Pattern
export function GridRoadBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <div className="absolute inset-0">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="50" height="50" patternUnits="userSpaceOnUse">
              <path d="M 50 0 L 0 0 0 50" fill="none" stroke="rgba(220, 38, 38, 0.1)" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>
      <motion.div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(180deg, transparent 0%, rgba(220, 38, 38, 0.05) 50%, transparent 100%)',
          backgroundSize: '100% 200%',
        }}
        animate={{
          backgroundPosition: ['0% 0%', '0% 100%'],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: 'linear',
        }}
      />
    </div>
  );
}

// Tire Marks Pattern
export function TireMarksBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden opacity-20">
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute"
          style={{
            left: `${20 + i * 15}%`,
            top: '-100%',
            width: '3px',
            height: '200%',
            background: `linear-gradient(180deg, 
              transparent 0%, 
              rgba(0, 0, 0, 0.5) 10%, 
              rgba(0, 0, 0, 0.8) 50%, 
              rgba(0, 0, 0, 0.5) 90%, 
              transparent 100%)`,
            transform: `rotate(${-10 + i * 5}deg)`,
          }}
          animate={{
            y: ['0%', '100%'],
          }}
          transition={{
            duration: 8 + i * 2,
            repeat: Infinity,
            ease: 'linear',
            delay: i * 0.5,
          }}
        />
      ))}
    </div>
  );
}

// Racing Dashboard Style Background
export function DashboardBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-black via-black/50 to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-black via-black/50 to-transparent" />
      
      {/* RPM Meter Animation */}
      <div className="absolute top-10 right-10 w-32 h-32 opacity-20">
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <circle
            cx="50"
            cy="50"
            r="45"
            fill="none"
            stroke="rgba(220, 38, 38, 0.3)"
            strokeWidth="2"
          />
          <motion.circle
            cx="50"
            cy="50"
            r="45"
            fill="none"
            stroke="#DC2626"
            strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray="283"
            initial={{ strokeDashoffset: 283 }}
            animate={{ strokeDashoffset: [283, 50, 283] }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        </svg>
      </div>

      {/* Speed Indicator */}
      <div className="absolute bottom-10 left-10 opacity-20">
        <motion.div
          className="text-racing-red font-mono text-4xl font-bold"
          animate={{
            opacity: [0.5, 1, 0.5],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <span className="text-6xl">180</span>
          <span className="text-2xl ml-2">km/h</span>
        </motion.div>
      </div>
    </div>
  );
}

// Animated Neon Grid (Tron-style)
export function NeonGridBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `
            linear-gradient(rgba(220, 38, 38, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(220, 38, 38, 0.1) 1px, transparent 1px),
            linear-gradient(rgba(0, 229, 255, 0.05) 2px, transparent 2px),
            linear-gradient(90deg, rgba(0, 229, 255, 0.05) 2px, transparent 2px)
          `,
          backgroundSize: '50px 50px, 50px 50px, 100px 100px, 100px 100px',
          backgroundPosition: '0 0, 0 0, 0 0, 0 0',
        }}
      />
      <motion.div
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse at center, transparent 0%, rgba(0, 0, 0, 0.8) 100%)',
        }}
        animate={{
          opacity: [0.5, 0.8, 0.5],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
    </div>
  );
}

// Export the accurate Kartodrom track
export { KartodromTrackBackground } from './kartodrom-track';

// Combined Racing Background Component
export function RacingBackground({ variant = 'speed-lines' }: { variant?: string }) {
  const backgrounds: Record<string, JSX.Element> = {
    'speed-lines': <SpeedLinesBackground />,
    'checkered': <CheckeredFlagBackground />,
    'race-track': <RaceTrackBackground />,
    'particles': <ParticleEffectsBackground />,
    'grid-road': <GridRoadBackground />,
    'tire-marks': <TireMarksBackground />,
    'dashboard': <DashboardBackground />,
    'neon-grid': <NeonGridBackground />,
  };

  return (
    <div className="absolute inset-0 pointer-events-none">
      {backgrounds[variant] || backgrounds['speed-lines']}
    </div>
  );
}