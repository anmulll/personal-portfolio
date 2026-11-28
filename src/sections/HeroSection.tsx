import React, { useState } from 'react';
import { motion, useMotionTemplate, useMotionValue, useSpring } from 'motion/react';
import { ArrowDown, ArrowUpRight, MapPin, User } from 'lucide-react';
import { personalInfo } from '../data/portfolio';

interface HeroSectionProps {
  ready?: boolean;
}

const easeOutExpo = [0.16, 1, 0.3, 1] as const;

export const HeroSection: React.FC<HeroSectionProps> = ({ ready = true }) => {
  const [imageError, setImageError] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  // Interactive 3D tilt & sheen for portrait card
  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const sheenX = useMotionValue(50);
  const sheenY = useMotionValue(50);

  const rotateX = useSpring(rawRotateX, { stiffness: 220, damping: 24 });
  const rotateY = useSpring(rawRotateY, { stiffness: 220, damping: 24 });
  const sheenBackground = useMotionTemplate`radial-gradient(circle at ${sheenX}% ${sheenY}%, rgba(255,255,255,0.22), transparent 60%)`;

  const handlePortraitMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const xPct = (e.clientX - rect.left) / rect.width;
    const yPct = (e.clientY - rect.top) / rect.height;

    rawRotateX.set((0.5 - yPct) * 10);
    rawRotateY.set((xPct - 0.5) * 10);
    sheenX.set(xPct * 100);
    sheenY.set(yPct * 100);
  };

  const handlePortraitLeave = () => {
    rawRotateX.set(0);
    rawRotateY.set(0);
    sheenX.set(50);
    sheenY.set(50);
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-between pt-12 pb-24 sm:py-20 max-w-6xl mx-auto px-4 sm:px-6"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center my-auto">
        {/* Text column (7 cols on desktop) */}
        <div className="lg:col-span-7 flex flex-col items-start text-left order-2 lg:order-1">
          {/* Location & Status pill */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            transition={{ duration: 0.55, delay: 0.15, ease: easeOutExpo }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#F5F5F7] dark:bg-[#1D1D1F] border border-[#E5E5EA] dark:border-[#333336] text-xs text-[#86868B] dark:text-[#a1a1a6] mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="font-medium text-[#111111] dark:text-[#f5f5f7]">Available for Projects</span>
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
            className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#86868B] dark:text-[#a1a1a6] mb-3"
          >
            {personalInfo.specialization}
          </motion.p>

          {/* Hero Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 }}
            transition={{ duration: 0.7, delay: 0.32, ease: easeOutExpo }}
            className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-[#111111] dark:text-[#f5f5f7] leading-[1.08] mb-6"
          >
            {personalInfo.heroHeadline}
          </motion.h1>

          {/* Supporting Statement */}
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
            transition={{ duration: 0.65, delay: 0.42, ease: easeOutExpo }}
            className="text-base sm:text-lg md:text-xl text-[#86868B] dark:text-[#a1a1a6] leading-relaxed max-w-xl font-normal mb-8"
          >
            {personalInfo.heroSupportingText}
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            transition={{ duration: 0.6, delay: 0.52, ease: easeOutExpo }}
            className="flex flex-wrap items-center gap-3 w-full sm:w-auto"
          >
            <motion.a
              href="#works"
              whileHover={{ scale: 1.03, y: -1 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 420, damping: 24 }}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#111111] text-white dark:bg-[#f5f5f7] dark:text-[#111111] text-sm font-medium hover:opacity-90 transition-opacity shadow-sm"
            >
              <span>Explore My Work</span>
              <ArrowDown className="w-4 h-4" />
            </motion.a>
            <motion.a
              href="#about"
              whileHover={{ scale: 1.03, y: -1 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 420, damping: 24 }}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-transparent text-[#111111] dark:text-[#f5f5f7] border border-[#E5E5EA] dark:border-[#333336] text-sm font-medium hover:bg-[#F5F5F7] dark:hover:bg-[#1D1D1F] transition-colors"
            >
              <span>About Me</span>
              <ArrowUpRight className="w-4 h-4" />
            </motion.a>
          </motion.div>
        </div>

        {/* Portrait Column (5 cols on desktop) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 24 }}
          animate={
            ready
              ? { opacity: 1, scale: 1, y: 0 }
              : { opacity: 0, scale: 0.94, y: 24 }
          }
          transition={{ duration: 0.8, delay: 0.3, ease: easeOutExpo }}
          style={{ perspective: 900 }}
          className="lg:col-span-5 flex justify-center order-1 lg:order-2"
        >
          <motion.div
            onMouseMove={handlePortraitMove}
            onMouseLeave={handlePortraitLeave}
            style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
            className="group relative w-full max-w-sm aspect-[4/5] rounded-3xl overflow-hidden bg-[#F5F5F7] dark:bg-[#1D1D1F] border border-[#E5E5EA] dark:border-[#333336] shadow-xl"
          >
            {/* Interactive light sheen */}
            <motion.div
              aria-hidden="true"
              style={{ background: sheenBackground }}
              className="pointer-events-none absolute inset-0 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            />
            {!imageError ? (
              <>
                {!imageLoaded && (
                  <div className="absolute inset-0 bg-[#E5E5EA]/60 dark:bg-[#2C2C2E]/60 animate-pulse" />
                )}
                <img
                  src="/images/profile.jpg"
                  alt={personalInfo.fullName}
                  loading="eager"
                  decoding="async"
                  fetchPriority="high"
                  onLoad={() => setImageLoaded(true)}
                  onError={() => setImageError(true)}
                  className={`w-full h-full object-cover grayscale contrast-110 hover:grayscale-0 transition-all duration-700 ease-out ${
                    imageLoaded ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </>
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center text-[#86868B] dark:text-[#a1a1a6]">
                <div className="w-20 h-20 rounded-full bg-white dark:bg-[#2C2C2E] border border-[#E5E5EA] dark:border-[#333336] flex items-center justify-center mb-4">
                  <User className="w-10 h-10 text-[#111111] dark:text-[#f5f5f7]" />
                </div>
                <h3 className="text-base font-semibold text-[#111111] dark:text-[#f5f5f7]">
                  {personalInfo.fullName}
                </h3>
                <p className="text-xs mt-1 text-[#86868B] dark:text-[#a1a1a6]">
                  {personalInfo.roleTitle}
                </p>
                <span className="mt-4 text-[10px] uppercase tracking-wider font-mono px-2 py-1 rounded bg-[#E5E5EA]/70 dark:bg-[#333336]/70">
                  public/images/profile.png
                </span>
              </div>
            )}

            {/* Subtle overlay card */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
              transition={{ duration: 0.6, delay: 0.6, ease: easeOutExpo }}
              className="absolute bottom-4 left-4 right-4 p-3.5 rounded-2xl bg-white/80 dark:bg-black/80 backdrop-blur-md border border-white/20 dark:border-white/10 text-left"
            >
              <span className="text-[11px] font-semibold text-[#111111] dark:text-white block">
                {personalInfo.displayName}
              </span>
              <span className="text-[10px] text-[#86868B] dark:text-[#a1a1a6] block truncate">
                {personalInfo.primaryTagline}
              </span>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.6, delay: 0.75 }}
        className="hidden sm:flex items-center justify-center pt-8"
      >
        <a
          href="#about"
          className="flex flex-col items-center gap-2 text-xs text-[#86868B] dark:text-[#a1a1a6] hover:text-[#111111] dark:hover:text-[#f5f5f7] transition-colors"
        >
          <span className="tracking-widest uppercase text-[10px] font-medium">Scroll to explore</span>
          <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
        </a>
      </motion.div>
    </section>
  );
};
