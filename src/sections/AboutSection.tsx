import React, { useState } from 'react';
import { motion, useMotionTemplate, useMotionValue, useSpring } from 'motion/react';
import { Sparkles, User } from 'lucide-react';
import { SectionHeader } from '../components/SectionHeader';
import { AnimatedSection } from '../components/AnimatedSection';
import { personalInfo } from '../data/portfolio';

export const AboutSection: React.FC = () => {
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
    <AnimatedSection
      id="about"
      className="py-20 sm:py-28 bg-[#F5F5F7]/50 dark:bg-[#141416]/50 border-y border-[#E5E5EA] dark:border-[#262629]"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <SectionHeader
          label="02 — Biography"
          title="About Me"
          subtitle="Connecting visual sensitivity with engineering principles."
          align="center"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Portrait Column (5 cols on desktop) */}
          <div
            style={{ perspective: 900 }}
            className="lg:col-span-5 flex justify-center lg:block"
          >
            <motion.div
              onMouseMove={handlePortraitMove}
              onMouseLeave={handlePortraitLeave}
              style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
              className="group relative w-full max-w-sm aspect-[4/5] lg:max-w-none lg:aspect-auto lg:h-full rounded-3xl overflow-hidden bg-[#F5F5F7] dark:bg-[#1D1D1F] border border-[#E5E5EA] dark:border-[#333336] shadow-xl"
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
                    className={`w-full h-full object-cover object-top grayscale contrast-110 hover:grayscale-0 transition-all duration-700 ease-out ${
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
                </div>
              )}

              {/* Subtle overlay card */}
              <div className="absolute bottom-4 left-4 right-4 z-10 p-3.5 rounded-2xl bg-white/80 dark:bg-black/80 backdrop-blur-md border border-white/20 dark:border-white/10 text-left">
                <span className="text-[11px] font-semibold text-[#111111] dark:text-white block">
                  {personalInfo.displayName}
                </span>
                <span className="text-[10px] text-[#86868B] dark:text-[#a1a1a6] block truncate">
                  {personalInfo.primaryTagline}
                </span>
              </div>
            </motion.div>
          </div>

          {/* Editorial Text Column (7 cols on desktop) */}
          <div className="lg:col-span-7">
            <div className="space-y-5 text-base sm:text-lg text-[#111111]/85 dark:text-[#f5f5f7]/85 font-normal leading-relaxed text-justify sm:text-left">
              {personalInfo.biography.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            {/* Philosophy Statement Card */}
            <div className="mt-10 p-6 sm:p-7 rounded-2xl bg-white dark:bg-[#1D1D1F] border border-[#E5E5EA] dark:border-[#333336] shadow-sm">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#F5F5F7] dark:bg-[#2C2C2E] flex items-center justify-center shrink-0">
                  <Sparkles className="w-5 h-5 text-[#111111] dark:text-[#f5f5f7]" />
                </div>
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#86868B] dark:text-[#a1a1a6] block mb-1">
                    Design Philosophy
                  </span>
                  <blockquote className="text-base sm:text-lg font-medium text-[#111111] dark:text-[#f5f5f7] italic leading-snug">
                    "{personalInfo.designPhilosophy}"
                  </blockquote>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
};
