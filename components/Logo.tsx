import React from 'react';
import { motion } from 'framer-motion';

const Logo: React.FC<{ className?: string }> = ({ className = "" }) => {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <div className="relative w-12 h-12">
        <svg viewBox="0 0 100 100" className="w-full h-full filter drop-shadow-[0_0_8px_rgba(0,243,255,0.5)]">
          <defs>
            <linearGradient id="logoMainGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#00f3ff" /> {/* Electric Blue */}
              <stop offset="40%" stopColor="#bc13fe" /> {/* Purple */}
              <stop offset="70%" stopColor="#ff00ff" /> {/* Pink */}
              <stop offset="100%" stopColor="#ff4d00" /> {/* Orange */}
            </linearGradient>
            <filter id="glow">
              <feGaussianBlur stdDeviation="2.5" result="coloredBlur"/>
              <feMerge>
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
          </defs>
          
          {/* Motion Trails (Left side lines) */}
          <motion.path
            d="M 5 25 L 35 25"
            stroke="#00f3ff"
            strokeWidth="3"
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: [0, 1, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
          />
          <motion.path
            d="M 15 35 L 45 35"
            stroke="#00f3ff"
            strokeWidth="2"
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: [0, 1, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "linear", delay: 0.2 }}
          />
          <motion.path
            d="M 10 75 L 40 75"
            stroke="#ff4d00"
            strokeWidth="3"
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: [0, 1, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "linear", delay: 0.4 }}
          />
           <motion.path
            d="M 20 65 L 50 65"
            stroke="#ff00ff"
            strokeWidth="2"
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: [0, 1, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "linear", delay: 0.6 }}
          />

          {/* Main "D" Shape */}
          {/* Top horizontal, Curve right, Bottom horizontal back */}
          <motion.path
            d="M 30 20 L 60 20 Q 90 20 90 50 Q 90 80 60 80 L 30 80"
            fill="none"
            stroke="url(#logoMainGradient)"
            strokeWidth="8"
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
          />
          
          {/* Inner Accent */}
          <motion.path
            d="M 40 40 L 55 40 L 45 60 L 30 60 Z"
            fill="url(#logoMainGradient)"
            opacity="0.8"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 1, duration: 0.5, type: "spring" }}
          />

          {/* Particles */}
          <motion.circle cx="10" cy="50" r="1.5" fill="#00f3ff" animate={{ x: [0, 20, 0], opacity: [0, 1, 0] }} transition={{ duration: 2, repeat: Infinity }} />
          <motion.circle cx="15" cy="85" r="1" fill="#ff4d00" animate={{ x: [0, 30, 0], opacity: [0, 1, 0] }} transition={{ duration: 2.5, repeat: Infinity, delay: 0.5 }} />
          <motion.circle cx="5" cy="15" r="1" fill="#00f3ff" animate={{ x: [0, 25, 0], opacity: [0, 1, 0] }} transition={{ duration: 1.8, repeat: Infinity, delay: 0.2 }} />

        </svg>
      </div>
      <div className="flex flex-col">
        <span className="font-display font-black text-xl tracking-widest text-white leading-none">
          DINAMI<span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-blue via-neon-purple to-neon-orange">ADS</span>
        </span>
        <span className="text-[0.6rem] text-gray-400 tracking-[0.2em] uppercase">Motion Studio</span>
      </div>
    </div>
  );
};

export default Logo;