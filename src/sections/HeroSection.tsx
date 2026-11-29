import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowDown, ArrowUpRight, MapPin } from 'lucide-react';
import { HeroOrbit, type OrbitFocusMode } from '../components/HeroOrbit';
import { personalInfo } from '../data/portfolio';

interface HeroSectionProps {
  ready?: boolean;
}

const easeOutExpo = [0.16, 1, 0.3, 1] as const;

export const HeroSection: React.FC<HeroSectionProps> = ({ ready = true }) => {
  const [orbitMode, setOrbitMode] = useState<OrbitFocusMode>('idle');

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-between pt-8 pb-28 sm:py-24 overflow-hidden"
    >
      {/* Desktop/Tablet Full-Section Orbiting Circles */}
      <HeroOrbit focusMode={orbitMode} variant="desktop" />

      <div className="relative z-10 my-auto flex flex-col items-center text-center max-w-3xl mx-auto px-4 sm:px-6">
        {/* Mobile Dedicated Orbit Stage (no overlap with text) */}
        <div className="sm:hidden w-full mb-4">
          <HeroOrbit focusMode={orbitMode} variant="mobile" />
        </div>

        {/* Location & Status pill */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: 0.55, delay: 0.15, ease: easeOutExpo }}
          className="inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-1 px-3.5 py-1.5 rounded-full bg-[#F5F5F7]/90 dark:bg-[#1D1D1F]/90 backdrop-blur-md border border-[#E5E5EA] dark:border-[#333336] text-[11px] sm:text-xs text-[#86868B] dark:text-[#a1a1a6] mb-6 sm:mb-7"
        >
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="font-medium text-[#111111] dark:text-[#f5f5f7]">
            Available for Projects
          </span>
          <span className="text-[#86868B] dark:text-[#a1a1a6]">·</span>
          <span className="flex items-center gap-1">
            <MapPin className="w-3 h-3" />
            {personalInfo.location}
          </span>
        </motion.div>

        {/* Subtitle / Role Tag */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: 0.55, delay: 0.25, ease: easeOutExpo }}
          className="text-xs sm:text-sm font-semibold uppercase tracking-widest text-[#86868B] dark:text-[#a1a1a6] mb-4"
        >
          {personalInfo.specialization}
        </motion.p>

        {/* Interactive Hero Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 22 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 }}
          transition={{ duration: 0.7, delay: 0.32, ease: easeOutExpo }}
          className="text-3xl sm:text-6xl md:text-7xl font-bold tracking-tight text-[#111111] dark:text-[#f5f5f7] leading-[1.12] sm:leading-[1.08] mb-5 sm:mb-6"
        >
          Learning to Bridge{' '}
          <span
            role="button"
            tabIndex={0}
            onMouseEnter={() => setOrbitMode('design')}
            onMouseLeave={() => setOrbitMode('idle')}
            onFocus={() => setOrbitMode('design')}
            onBlur={() => setOrbitMode('idle')}
            onClick={() =>
              setOrbitMode((prev) => (prev === 'design' ? 'idle' : 'design'))
            }
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setOrbitMode((prev) => (prev === 'design' ? 'idle' : 'design'));
              }
            }}
            className={`relative inline-block cursor-pointer transition-all duration-300 underline decoration-2 underline-offset-4 sm:underline-offset-8 focus:outline-none ${
              orbitMode === 'design'
                ? 'text-[#111111] dark:text-white decoration-[#111111] dark:decoration-white scale-[1.03]'
                : 'decoration-[#111111]/25 dark:decoration-white/25 hover:decoration-[#111111]/70 dark:hover:decoration-white/70'
            }`}
          >
            Design
          </span>{' '}
          and{' '}
          <span
            role="button"
            tabIndex={0}
            onMouseEnter={() => setOrbitMode('code')}
            onMouseLeave={() => setOrbitMode('idle')}
            onFocus={() => setOrbitMode('code')}
            onBlur={() => setOrbitMode('idle')}
            onClick={() =>
              setOrbitMode((prev) => (prev === 'code' ? 'idle' : 'code'))
            }
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setOrbitMode((prev) => (prev === 'code' ? 'idle' : 'code'));
              }
            }}
            className={`relative inline-block cursor-pointer transition-all duration-300 underline decoration-2 underline-offset-4 sm:underline-offset-8 focus:outline-none ${
              orbitMode === 'code'
                ? 'text-[#111111] dark:text-white decoration-[#111111] dark:decoration-white scale-[1.03]'
                : 'decoration-[#111111]/25 dark:decoration-white/25 hover:decoration-[#111111]/70 dark:hover:decoration-white/70'
            }`}
          >
            Code
          </span>
        </motion.h1>

        {/* Supporting Statement */}
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
          transition={{ duration: 0.65, delay: 0.42, ease: easeOutExpo }}
          className="text-base sm:text-lg md:text-xl text-[#86868B] dark:text-[#a1a1a6] leading-relaxed max-w-2xl font-normal mb-10"
        >
          {personalInfo.heroSupportingText}
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: 0.6, delay: 0.52, ease: easeOutExpo }}
          className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 w-full sm:w-auto"
        >
          <motion.a
            href="#works"
            whileHover={{ scale: 1.03, y: -1 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 420, damping: 24 }}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 sm:px-7 sm:py-3.5 rounded-full bg-[#111111] text-white dark:bg-[#f5f5f7] dark:text-[#111111] text-xs sm:text-sm font-medium hover:opacity-90 transition-opacity shadow-sm"
          >
            <span>Explore My Work</span>
            <ArrowDown className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </motion.a>
          <motion.a
            href="#about"
            whileHover={{ scale: 1.03, y: -1 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 420, damping: 24 }}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 sm:px-7 sm:py-3.5 rounded-full bg-white/75 dark:bg-[#1D1D1F]/80 backdrop-blur-md text-[#111111] dark:text-[#f5f5f7] border border-[#E5E5EA] dark:border-[#333336] text-xs sm:text-sm font-medium hover:bg-[#F5F5F7] dark:hover:bg-[#2C2C2E] transition-colors"
          >
            <span>About Me</span>
            <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </motion.a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.6, delay: 0.7 }}
        className="relative z-10 hidden sm:flex items-center justify-center pt-8"
      >
        <a
          href="#about"
          className="flex flex-col items-center gap-2 text-xs text-[#86868B] dark:text-[#a1a1a6] hover:text-[#111111] dark:hover:text-[#f5f5f7] transition-colors"
        >
          <span className="tracking-widest uppercase text-[10px] font-medium">
            Scroll to explore
          </span>
          <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
        </a>
      </motion.div>
    </section>
  );
};
