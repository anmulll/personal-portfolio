import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring
} from 'motion/react';

interface PreloaderProps {
  onExitStart?: () => void;
  onComplete?: () => void;
}

const DISCIPLINES = [
  'Visual Design',
  'UI/UX Systems',
  'Web Engineering',
  'Design × Code'
] as const;

const LETTERS = ['N', 'A', 'M', 'S', 'S'] as const;
const CINEMA_EASE = [0.76, 0, 0.24, 1] as const;
const EXPO_EASE = [0.16, 1, 0.3, 1] as const;

export const Preloader: React.FC<PreloaderProps> = ({
  onExitStart,
  onComplete
}) => {
  const shouldReduceMotion = useReducedMotion();
  const [progress, setProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(true);
  const exitedRef = useRef(false);

  const displayProgress = shouldReduceMotion ? 100 : progress;

  // Interactive cursor spotlight inside preloader
  const rawX = useMotionValue(-300);
  const rawY = useMotionValue(-300);
  const smoothX = useSpring(rawX, { stiffness: 120, damping: 24 });
  const smoothY = useSpring(rawY, { stiffness: 120, damping: 24 });

  const lightSpotlight = useMotionTemplate`radial-gradient(460px circle at ${smoothX}px ${smoothY}px, rgba(17,17,17,0.08), transparent 70%)`;
  const darkSpotlight = useMotionTemplate`radial-gradient(460px circle at ${smoothX}px ${smoothY}px, rgba(255,255,255,0.11), transparent 70%)`;

  const triggerExit = useCallback(() => {
    if (exitedRef.current) return;
    exitedRef.current = true;
    onExitStart?.();
    setIsVisible(false);
    document.body.style.overflow = '';
  }, [onExitStart]);

  useEffect(() => {
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    if (shouldReduceMotion) {
      const timer = window.setTimeout(() => {
        triggerExit();
      }, 220);

      return () => {
        window.clearTimeout(timer);
        document.body.style.overflow = originalOverflow;
      };
    }

    let rafId = 0;
    let finishTimer = 0;
    const duration = 1850; // Cinematic pacing
    const startTime = performance.now();

    const animateProgress = (now: number) => {
      if (exitedRef.current) return;
      const elapsed = now - startTime;
      const t = Math.min(elapsed / duration, 1);
      // Smooth cubic-quart blend for cinematic deceleration near 100%
      const eased = 1 - Math.pow(1 - t, 3.4);
      const nextValue = Math.round(eased * 100);

      setProgress(nextValue);

      if (t < 1) {
        rafId = window.requestAnimationFrame(animateProgress);
      } else {
        finishTimer = window.setTimeout(() => {
          triggerExit();
        }, 280);
      }
    };

    rafId = window.requestAnimationFrame(animateProgress);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ' || e.key === 'Escape') {
        e.preventDefault();
        triggerExit();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(finishTimer);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [shouldReduceMotion, triggerExit]);

  const disciplineIndex =
    displayProgress < 30 ? 0 : displayProgress < 65 ? 1 : displayProgress < 96 ? 2 : 3;

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    rawX.set(e.clientX);
    rawY.set(e.clientY);
  };

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {isVisible && (
        <motion.div
          key="preloader-root"
          role="status"
          aria-live="polite"
          aria-label="Loading portfolio"
          onPointerMove={handlePointerMove}
          onClick={triggerExit}
          className="fixed inset-0 z-50 cursor-pointer select-none overflow-hidden text-[#111111] dark:text-[#f5f5f7]"
        >
          {/* Top Cinematic Shutter */}
          <motion.div
            initial={{ y: 0 }}
            exit={
              shouldReduceMotion
                ? { opacity: 0, transition: { duration: 0.25 } }
                : {
                    y: '-100%',
                    transition: { duration: 0.85, ease: CINEMA_EASE }
                  }
            }
            className="absolute inset-x-0 top-0 h-1/2 bg-white dark:bg-[#0A0A0A] border-b border-black/[0.06] dark:border-white/[0.08]"
          />

          {/* Bottom Cinematic Shutter */}
          <motion.div
            initial={{ y: 0 }}
            exit={
              shouldReduceMotion
                ? { opacity: 0, transition: { duration: 0.25 } }
                : {
                    y: '100%',
                    transition: { duration: 0.85, ease: CINEMA_EASE }
                  }
            }
            className="absolute inset-x-0 bottom-0 h-1/2 bg-white dark:bg-[#0A0A0A] border-t border-black/[0.06] dark:border-white/[0.08]"
          />

          {/* Subtle dotted texture + Interactive Cursor Spotlight */}
          <motion.div
            exit={{ opacity: 0, transition: { duration: 0.25 } }}
            className="pointer-events-none absolute inset-0"
          >
            <div
              className="absolute inset-0 opacity-60 dark:hidden"
              style={{
                backgroundImage:
                  'radial-gradient(rgba(17,17,17,0.14) 0.85px, transparent 0.85px)',
                backgroundSize: '14px 14px'
              }}
            />
            <div
              className="absolute inset-0 hidden opacity-60 dark:block"
              style={{
                backgroundImage:
                  'radial-gradient(rgba(255,255,255,0.1) 0.85px, transparent 0.85px)',
                backgroundSize: '14px 14px'
              }}
            />
            <motion.div
              style={{ background: lightSpotlight }}
              className="absolute inset-0 dark:hidden"
            />
            <motion.div
              style={{ background: darkSpotlight }}
              className="absolute inset-0 hidden dark:block"
            />
          </motion.div>

          {/* Cinematic 4-Corner Viewfinder HUD */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.25 } }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="pointer-events-none absolute inset-0 flex flex-col justify-between p-5 sm:p-8 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-[#86868B] dark:text-[#a1a1a6]"
          >
            {/* Top HUD Row */}
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#111111] dark:bg-white animate-pulse" />
                <span className="text-[#111111] dark:text-[#f5f5f7] font-medium">
                  NAMSS // 2026
                </span>
              </div>
              <span className="hidden sm:inline">05.14° S · 119.43° E</span>
              <span className="sm:hidden">MAKASSAR, ID</span>
            </div>

            {/* Bottom HUD Row */}
            <div className="flex items-center justify-between gap-4">
              <span>PORTFOLIO EXPERIENCE</span>
              <span className="text-[#111111]/70 dark:text-white/70">
                Tap or click to enter →
              </span>
            </div>
          </motion.div>

          {/* Centerpiece Stage */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={
              shouldReduceMotion
                ? { opacity: 0, transition: { duration: 0.2 } }
                : {
                    opacity: 0,
                    scale: 1.05,
                    filter: 'blur(8px)',
                    transition: { duration: 0.35, ease: EXPO_EASE }
                  }
            }
            transition={{ duration: 0.6, ease: EXPO_EASE }}
            className="relative z-10 flex h-full w-full flex-col items-center justify-center px-6"
          >
            {/* Letter-by-letter masked brand mark */}
            <div className="mb-3 flex items-center gap-1.5 sm:gap-2 overflow-hidden">
              {LETTERS.map((char, idx) => (
                <motion.span
                  key={idx}
                  initial={shouldReduceMotion ? { y: 0 } : { y: '115%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{
                    duration: 0.6,
                    delay: 0.08 + idx * 0.055,
                    ease: EXPO_EASE
                  }}
                  className="inline-block text-xs sm:text-sm font-semibold tracking-[0.28em] text-[#86868B] dark:text-[#a1a1a6]"
                >
                  {char}
                </motion.span>
              ))}
            </div>

            {/* Monumental Cinematic Counter */}
            <div className="relative flex items-baseline justify-center">
              <span className="text-7xl sm:text-9xl font-bold tracking-tighter tabular-nums leading-none text-[#111111] dark:text-white">
                {String(displayProgress).padStart(2, '0')}
              </span>
              <span className="ml-1 text-xl sm:text-2xl font-medium text-[#86868B] dark:text-[#a1a1a6]">
                %
              </span>
            </div>

            {/* Cycling Discipline Ticker */}
            <div className="mt-4 h-5 overflow-hidden flex items-center justify-center">
              <AnimatePresence mode="wait">
                <motion.span
                  key={DISCIPLINES[disciplineIndex]}
                  initial={{ y: 14, opacity: 0, filter: 'blur(4px)' }}
                  animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
                  exit={{ y: -14, opacity: 0, filter: 'blur(4px)' }}
                  transition={{ duration: 0.28, ease: EXPO_EASE }}
                  className="text-[11px] sm:text-xs font-mono uppercase tracking-[0.22em] text-[#86868B] dark:text-[#a1a1a6]"
                >
                  {DISCIPLINES[disciplineIndex]}
                </motion.span>
              </AnimatePresence>
            </div>

            {/* Razor-thin Horizon Progress Line */}
            <div className="mt-8 w-full max-w-[260px] sm:max-w-xs">
              <div className="relative h-px w-full bg-black/10 dark:bg-white/15 overflow-visible">
                <motion.div
                  className="relative h-full bg-[#111111] dark:bg-white origin-left"
                  style={{ width: `${displayProgress}%` }}
                >
                  {/* Leading luminous tip */}
                  <span className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 w-1.5 h-1.5 rounded-full bg-[#111111] dark:bg-white shadow-[0_0_10px_rgba(17,17,17,0.5)] dark:shadow-[0_0_10px_rgba(255,255,255,0.85)]" />
                </motion.div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
