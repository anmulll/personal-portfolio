import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'motion/react';

export const CursorFollower: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isHoveringInteractive, setIsHoveringInteractive] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springX = useSpring(mouseX, { stiffness: 320, damping: 28, mass: 0.4 });
  const springY = useSpring(mouseY, { stiffness: 320, damping: 28, mass: 0.4 });

  useEffect(() => {
    if (shouldReduceMotion) return;
    // Only enable on devices with a fine pointer (desktop mouse/trackpad)
    const mediaQuery = window.matchMedia('(pointer: fine)');
    if (!mediaQuery.matches) return;

    const enableTimer = window.setTimeout(() => setEnabled(true), 0);

    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setIsVisible(true);

      const target = e.target as HTMLElement | null;
      const interactive = target?.closest(
        'a, button, [role="button"], input, textarea, select'
      );
      setIsHoveringInteractive(Boolean(interactive));
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.clearTimeout(enableTimer);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [mouseX, mouseY, shouldReduceMotion]);

  if (!enabled || shouldReduceMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{
        x: springX,
        y: springY
      }}
      animate={{
        opacity: isVisible ? 1 : 0,
        scale: isHoveringInteractive ? 1.6 : 1
      }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
      className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 w-7 h-7 rounded-full border border-[#111111]/25 dark:border-white/30 bg-[#111111]/[0.03] dark:bg-white/[0.04] pointer-events-none z-[60] hidden md:block"
    />
  );
};
