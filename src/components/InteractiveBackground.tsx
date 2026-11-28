import React, { useEffect, useRef } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring
} from 'motion/react';

interface Ripple {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
}

export const InteractiveBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const shouldReduceMotion = useReducedMotion();

  // Smooth spring-driven ambient cursor spotlight
  const rawX = useMotionValue(-400);
  const rawY = useMotionValue(-400);
  const smoothX = useSpring(rawX, { stiffness: 90, damping: 24, mass: 0.6 });
  const smoothY = useSpring(rawY, { stiffness: 90, damping: 24, mass: 0.6 });

  const lightGlow = useMotionTemplate`radial-gradient(620px circle at ${smoothX}px ${smoothY}px, rgba(17, 17, 17, 0.055), transparent 70%)`;
  const darkGlow = useMotionTemplate`radial-gradient(620px circle at ${smoothX}px ${smoothY}px, rgba(255, 255, 255, 0.075), transparent 70%)`;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let isDark = document.documentElement.classList.contains('dark');

    const mouse = { x: -1000, y: -1000, active: false };
    const ripples: Ripple[] = [];

    const SPACING = 40;
    const INTERACTION_RADIUS = 150;
    const LINK_RADIUS = 95;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      const cols = Math.ceil(width / SPACING) + 1;
      const rows = Math.ceil(height / SPACING) + 1;
      const offsetX = (width - (cols - 1) * SPACING) / 2;
      const offsetY = (height - (rows - 1) * SPACING) / 2;

      const baseRgb = isDark ? '245, 245, 247' : '17, 17, 17';
      const activePoints: { x: number; y: number; intensity: number }[] = [];

      // Update ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
        const r = ripples[i];
        r.radius += 7.5;
        r.alpha = Math.max(0, 1 - r.radius / r.maxRadius);
        if (r.radius >= r.maxRadius) {
          ripples.splice(i, 1);
        }
      }

      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          const baseX = offsetX + col * SPACING;
          const baseY = offsetY + row * SPACING;

          let x = baseX;
          let y = baseY;
          let radius = 1.1;
          let alpha = isDark ? 0.14 : 0.13;
          let intensity = 0;

          // Mouse magnetic displacement & highlight
          if (mouse.active && !shouldReduceMotion) {
            const dx = baseX - mouse.x;
            const dy = baseY - mouse.y;
            const dist = Math.hypot(dx, dy);

            if (dist < INTERACTION_RADIUS && dist > 0.001) {
              const force = (1 - dist / INTERACTION_RADIUS) ** 2;
              const push = force * 14;
              x += (dx / dist) * push;
              y += (dy / dist) * push;
              radius += force * 1.9;
              alpha += force * (isDark ? 0.55 : 0.48);
              intensity = force;

              if (dist < LINK_RADIUS) {
                activePoints.push({ x, y, intensity: force });
              }
            }
          }

          // Click ripple wave displacement & highlight
          if (!shouldReduceMotion) {
            for (const ripple of ripples) {
              const rdx = baseX - ripple.x;
              const rdy = baseY - ripple.y;
              const rDist = Math.hypot(rdx, rdy);
              const waveDiff = Math.abs(rDist - ripple.radius);

              if (waveDiff < 48 && rDist > 0.001) {
                const waveStrength = (1 - waveDiff / 48) * ripple.alpha;
                x += (rdx / rDist) * waveStrength * 10;
                y += (rdy / rDist) * waveStrength * 10;
                radius += waveStrength * 1.8;
                alpha += waveStrength * (isDark ? 0.5 : 0.42);
              }
            }
          }

          ctx.beginPath();
          ctx.arc(x, y, radius, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${baseRgb}, ${Math.min(alpha, 0.85)})`;
          ctx.fill();

          if (intensity > 0.25) {
            ctx.beginPath();
            ctx.moveTo(x, y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.strokeStyle = `rgba(${baseRgb}, ${intensity * (isDark ? 0.18 : 0.14)})`;
            ctx.lineWidth = 0.75;
            ctx.stroke();
          }
        }
      }

      // Connect nearby active dots around cursor for subtle constellation mesh
      if (activePoints.length > 1 && !shouldReduceMotion) {
        ctx.lineWidth = 0.7;
        for (let i = 0; i < activePoints.length; i++) {
          for (let j = i + 1; j < activePoints.length; j++) {
            const p1 = activePoints[i];
            const p2 = activePoints[j];
            const d = Math.hypot(p1.x - p2.x, p1.y - p2.y);
            if (d < SPACING * 1.55) {
              const lineAlpha =
                Math.min(p1.intensity, p2.intensity) * (isDark ? 0.28 : 0.2);
              ctx.beginPath();
              ctx.moveTo(p1.x, p1.y);
              ctx.lineTo(p2.x, p2.y);
              ctx.strokeStyle = `rgba(${baseRgb}, ${lineAlpha})`;
              ctx.stroke();
            }
          }
        }
      }

      if (!shouldReduceMotion) {
        animationFrameId = window.requestAnimationFrame(drawFrame);
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
      rawX.set(e.clientX);
      rawY.set(e.clientY);
    };

    const handleMouseLeave = () => {
      mouse.active = false;
    };

    const handleClick = (e: MouseEvent) => {
      if (shouldReduceMotion) return;
      ripples.push({
        x: e.clientX,
        y: e.clientY,
        radius: 0,
        maxRadius: Math.min(Math.max(width, height) * 0.42, 420),
        alpha: 1
      });
    };

    const themeObserver = new MutationObserver(() => {
      isDark = document.documentElement.classList.contains('dark');
      if (shouldReduceMotion) {
        drawFrame();
      }
    });

    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class']
    });

    resize();
    drawFrame();

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('click', handleClick, { passive: true });

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      themeObserver.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('click', handleClick);
    };
  }, [rawX, rawY, shouldReduceMotion]);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden"
    >
      {/* Slowly drifting ambient gradient orbs */}
      <motion.div
        animate={
          shouldReduceMotion
            ? undefined
            : {
                x: [0, 40, -25, 0],
                y: [0, -30, 25, 0],
                scale: [1, 1.08, 0.96, 1]
              }
        }
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: 'easeInOut'
        }}
        className="absolute -top-32 -left-24 w-[420px] h-[420px] sm:w-[560px] sm:h-[560px] rounded-full bg-gradient-to-br from-neutral-200/70 via-slate-200/40 to-transparent dark:from-white/[0.06] dark:via-slate-400/[0.04] dark:to-transparent blur-3xl"
      />
      <motion.div
        animate={
          shouldReduceMotion
            ? undefined
            : {
                x: [0, -35, 30, 0],
                y: [0, 35, -20, 0],
                scale: [1, 0.94, 1.06, 1]
              }
        }
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: 'easeInOut'
        }}
        className="absolute -bottom-36 -right-24 w-[440px] h-[440px] sm:w-[600px] sm:h-[600px] rounded-full bg-gradient-to-tl from-neutral-300/50 via-zinc-200/35 to-transparent dark:from-white/[0.05] dark:via-neutral-400/[0.03] dark:to-transparent blur-3xl"
      />

      {/* Interactive dot-matrix & click-ripple canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 block w-full h-full" />

      {/* Cursor-following atmospheric spotlight */}
      <motion.div
        style={{ background: lightGlow }}
        className="absolute inset-0 dark:hidden"
      />
      <motion.div
        style={{ background: darkGlow }}
        className="absolute inset-0 hidden dark:block"
      />
    </div>
  );
};
