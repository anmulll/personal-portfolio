import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { personalInfo } from '../data/portfolio';

interface PreloaderProps {
  onExitStart?: () => void;
  onComplete?: () => void;
}

export const Preloader: React.FC<PreloaderProps> = ({ onExitStart, onComplete }) => {
  const shouldReduceMotion = useReducedMotion();
  const [progress, setProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(true);
  const displayProgress = shouldReduceMotion ? 100 : progress;

  useEffect(() => {
    // Lock body scroll while preloader is visible
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    if (shouldReduceMotion) {
      const timer = window.setTimeout(() => {
        onExitStart?.();
        setIsVisible(false);
        document.body.style.overflow = originalOverflow;
      }, 200);

      return () => {
        window.clearTimeout(timer);
        document.body.style.overflow = originalOverflow;
      };
    }

    let rafId = 0;
    let finishTimer = 0;
    const duration = 1250; // ms
    const startTime = performance.now();

    const animateProgress = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(elapsed / duration, 1);
      // Smooth ease-out-quart progression
      const eased = 1 - Math.pow(1 - t, 4);
      const nextValue = Math.round(eased * 100);

      setProgress(nextValue);

      if (t < 1) {
        rafId = window.requestAnimationFrame(animateProgress);
      } else {
        finishTimer = window.setTimeout(() => {
          onExitStart?.();
          setIsVisible(false);
          document.body.style.overflow = originalOverflow;
        }, 220);
      }
    };

    rafId = window.requestAnimationFrame(animateProgress);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(finishTimer);
      document.body.style.overflow = originalOverflow;
    };
  }, [shouldReduceMotion, onExitStart]);

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {isVisible && (
        <motion.div
          key="preloader"
          role="status"
          aria-live="polite"
          aria-label="Loading portfolio"
          initial={{ y: 0, opacity: 1 }}
          exit={
            shouldReduceMotion
              ? { opacity: 0, transition: { duration: 0.2 } }
              : {
                  y: '-100%',
                  transition: {
                    duration: 0.75,
                    ease: [0.76, 0, 0.24, 1]
                  }
                }
          }
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-white dark:bg-[#0A0A0A] text-[#111111] dark:text-[#f5f5f7] px-6 select-none"
        >
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={
              shouldReduceMotion
                ? { opacity: 0 }
                : {
                    opacity: 0,
                    y: -16,
                    transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1] }
                  }
            }
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-xs flex flex-col items-center"
          >
            {/* Brand mark */}
            <div className="overflow-hidden mb-2">
              <motion.div
                initial={shouldReduceMotion ? { y: 0 } : { y: '100%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="flex items-center gap-2.5"
              >
                <motion.span
                  initial={shouldReduceMotion ? { scale: 1 } : { scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{
                    duration: 0.45,
                    delay: 0.1,
                    ease: [0.16, 1, 0.3, 1]
                  }}
                  className="w-2.5 h-2.5 rounded-full bg-[#111111] dark:bg-[#f5f5f7]"
                />
                <span className="text-2xl sm:text-3xl font-bold tracking-tight">
                  Namss
                </span>
              </motion.div>
            </div>

            {/* Subtle tagline */}
            <div className="overflow-hidden mb-8">
              <motion.p
                initial={shouldReduceMotion ? { y: 0, opacity: 1 } : { y: '100%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{
                  duration: 0.55,
                  delay: 0.15,
                  ease: [0.16, 1, 0.3, 1]
                }}
                className="text-[11px] uppercase tracking-[0.2em] text-[#86868B] dark:text-[#a1a1a6] font-medium text-center"
              >
                {personalInfo.primaryTagline}
              </motion.p>
            </div>

            {/* Minimal progress bar */}
            <div className="w-full h-[1.5px] bg-[#E5E5EA] dark:bg-[#262629] rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-[#111111] dark:bg-[#f5f5f7] origin-left"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: displayProgress / 100 }}
                transition={{ duration: 0.1, ease: 'linear' }}
              />
            </div>

            {/* Percentage counter */}
            <div className="w-full flex items-center justify-between mt-3 text-[11px] font-medium text-[#86868B] dark:text-[#a1a1a6]">
              <span className="uppercase tracking-widest">Loading</span>
              <span className="tabular-nums text-[#111111] dark:text-[#f5f5f7]">
                {String(displayProgress).padStart(2, '0')}%
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
