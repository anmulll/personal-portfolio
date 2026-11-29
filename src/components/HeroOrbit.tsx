import React, { useEffect, useRef, useState } from 'react';
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useTransform,
  type MotionValue
} from 'motion/react';

export type OrbitFocusMode = 'idle' | 'design' | 'code';

export interface HeroOrbitProps {
  focusMode: OrbitFocusMode;
  variant?: 'mobile' | 'desktop';
}

interface OrbitNode {
  id: string;
  label: string;
  angleOffset: number; // degrees
  icon: React.ReactNode;
}

const designNodes: OrbitNode[] = [
  {
    id: 'figma',
    label: 'Figma',
    angleOffset: 0,
    icon: (
      <svg viewBox="0 0 200 300" className="w-5 h-5 sm:w-6 sm:h-6" aria-hidden="true">
        <path
          fill="#0acf83"
          d="M50 300c27.6 0 50-22.4 50-50v-50H50c-27.6 0-50 22.4-50 50s22.4 50 50 50z"
        />
        <path
          fill="#a259ff"
          d="M0 150c0-27.6 22.4-50 50-50h50v100H50c-27.6 0-50-22.4-50-50z"
        />
        <path
          fill="#f24e1e"
          d="M0 50C0 22.4 22.4 0 50 0h50v100H50C22.4 100 0 77.6 0 50z"
        />
        <path
          fill="#ff7262"
          d="M100 0h50c27.6 0 50 22.4 50 50s-22.4 50-50 50h-50V0z"
        />
        <path
          fill="#1abcfe"
          d="M200 150c0 27.6-22.4 50-50 50s-50-22.4-50-50 22.4-50 50-50 50 22.4 50 50z"
        />
      </svg>
    )
  },
  {
    id: 'photoshop',
    label: 'Photoshop',
    angleOffset: 120,
    icon: (
      <span className="flex items-center justify-center w-6 h-6 sm:w-7 sm:h-7 rounded-lg bg-[#001E36] text-[#31A8FF] text-[11px] sm:text-xs font-bold tracking-tight border border-[#31A8FF]/30">
        Ps
      </span>
    )
  },
  {
    id: 'illustrator',
    label: 'Illustrator',
    angleOffset: 240,
    icon: (
      <span className="flex items-center justify-center w-6 h-6 sm:w-7 sm:h-7 rounded-lg bg-[#330000] text-[#FF9A00] text-[11px] sm:text-xs font-bold tracking-tight border border-[#FF9A00]/30">
        Ai
      </span>
    )
  }
];

const codeNodes: OrbitNode[] = [
  {
    id: 'react',
    label: 'React',
    angleOffset: 0,
    icon: (
      <svg viewBox="-11.5 -10.232 23 20.463" className="w-6 h-6 sm:w-7 sm:h-7" aria-hidden="true">
        <circle cx="0" cy="0" r="2.05" fill="#61dafb" />
        <g stroke="#61dafb" strokeWidth="1" fill="none">
          <ellipse rx="11" ry="4.2" />
          <ellipse rx="11" ry="4.2" transform="rotate(60)" />
          <ellipse rx="11" ry="4.2" transform="rotate(120)" />
        </g>
      </svg>
    )
  },
  {
    id: 'nextjs',
    label: 'Next.js',
    angleOffset: 90,
    icon: (
      <svg viewBox="0 0 64 64" className="w-6 h-6 sm:w-7 sm:h-7 text-[#111111] dark:text-white" aria-hidden="true">
        <circle cx="32" cy="32" r="26" fill="none" stroke="currentColor" strokeWidth="4" />
        <path
          d="M23 44V21l23 29M41 21v14"
          fill="none"
          stroke="currentColor"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    )
  },
  {
    id: 'laravel',
    label: 'Laravel',
    angleOffset: 180,
    icon: (
      <span className="flex items-center justify-center w-6 h-6 sm:w-7 sm:h-7 rounded-lg bg-[#dc2626]/15 text-[#ef4444] border border-[#ef4444]/30">
        <svg
          viewBox="0 0 24 24"
          className="w-4 h-4"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M4 7l4-2 4 2v8l4-2 4 2v4l-8 4-8-4V7z" />
          <path d="M8 5v10l4 2" />
        </svg>
      </span>
    )
  },
  {
    id: 'github',
    label: 'GitHub',
    angleOffset: 270,
    icon: (
      <svg
        className="w-6 h-6 sm:w-7 sm:h-7 text-[#111111] dark:text-white"
        viewBox="0 0 438.549 438.549"
        aria-hidden="true"
      >
        <path
          fill="currentColor"
          d="M409.132 114.573c-19.608-33.596-46.205-60.194-79.798-79.8-33.598-19.607-70.277-29.408-110.063-29.408-39.781 0-76.472 9.804-110.063 29.408-33.596 19.605-60.192 46.204-79.8 79.8C9.803 148.168 0 184.854 0 224.63c0 47.78 13.94 90.745 41.827 128.906 27.884 38.164 63.906 64.572 108.063 79.227 5.14.954 8.945.283 11.419-1.996 2.475-2.282 3.711-5.14 3.711-8.562 0-.571-.049-5.708-.144-15.417a2549.81 2549.81 0 01-.144-25.406l-6.567 1.136c-4.187.767-9.469 1.092-15.846 1-6.374-.089-12.991-.757-19.842-1.999-6.854-1.231-13.229-4.086-19.13-8.559-5.898-4.473-10.085-10.328-12.56-17.556l-2.855-6.57c-1.903-4.374-4.899-9.233-8.992-14.559-4.093-5.331-8.232-8.945-12.419-10.848l-1.999-1.431c-1.332-.951-2.568-2.098-3.711-3.429-1.142-1.331-1.997-2.663-2.568-3.997-.572-1.335-.098-2.43 1.427-3.289 1.525-.859 4.281-1.276 8.28-1.276l5.708.853c3.807.763 8.516 3.042 14.133 6.851 5.614 3.806 10.229 8.754 13.846 14.842 4.38 7.806 9.657 13.754 15.846 17.847 6.184 4.093 12.419 6.136 18.699 6.136 6.28 0 11.704-.476 16.274-1.423 4.565-.952 8.848-2.383 12.847-4.285 1.713-12.758 6.377-22.559 13.988-29.41-10.848-1.14-20.601-2.857-29.264-5.14-8.658-2.286-17.605-5.996-26.835-11.14-9.235-5.137-16.896-11.516-22.985-19.126-6.09-7.614-11.088-17.61-14.987-29.979-3.901-12.374-5.852-26.648-5.852-42.826 0-23.035 7.52-42.637 22.557-58.817-7.044-17.318-6.379-36.732 1.997-58.24 5.52-1.715 13.706-.428 24.554 3.853 10.85 4.283 18.794 7.952 23.84 10.994 5.046 3.041 9.089 5.618 12.135 7.708 17.705-4.947 35.976-7.421 54.818-7.421s37.117 2.474 54.823 7.421l10.849-6.849c7.419-4.57 16.18-8.758 26.262-12.565 10.088-3.805 17.802-4.853 23.134-3.138 8.562 21.509 9.325 40.922 2.279 58.24 15.036 16.18 22.559 35.787 22.559 58.817 0 16.178-1.958 30.497-5.853 42.966-3.9 12.471-8.941 22.457-15.125 29.979-6.191 7.521-13.901 13.85-23.131 18.986-9.232 5.14-18.182 8.85-26.84 11.136-8.662 2.286-18.415 4.004-29.263 5.146 9.894 8.562 14.842 22.077 14.842 40.539v60.237c0 3.422 1.19 6.279 3.572 8.562 2.379 2.279 6.136 2.95 11.276 1.995 44.163-14.653 80.185-41.062 108.068-79.226 27.88-38.161 41.825-81.126 41.825-128.906-.01-39.771-9.818-76.454-29.414-110.049z"
        />
      </svg>
    )
  }
];

interface OrbitingIconProps {
  node: OrbitNode;
  ringAngle: MotionValue<number>;
  radius: number;
  isHighlighted: boolean;
  isDimmed: boolean;
  accentClass: string;
}

const OrbitingIcon: React.FC<OrbitingIconProps> = ({
  node,
  ringAngle,
  radius,
  isHighlighted,
  isDimmed,
  accentClass
}) => {
  const x = useTransform(ringAngle, (deg) => {
    const rad = ((deg + node.angleOffset) * Math.PI) / 180;
    return Math.cos(rad) * radius;
  });

  const y = useTransform(ringAngle, (deg) => {
    const rad = ((deg + node.angleOffset) * Math.PI) / 180;
    return Math.sin(rad) * radius;
  });

  return (
    <motion.div
      style={{ x, y }}
      animate={{
        scale: isHighlighted ? 1.28 : isDimmed ? 0.85 : 1,
        opacity: isDimmed ? 0.22 : isHighlighted ? 1 : 0.82
      }}
      transition={{ type: 'spring', stiffness: 280, damping: 22 }}
      className="absolute left-1/2 top-1/2 -ml-[18px] -mt-[18px] sm:-ml-6 sm:-mt-6 w-9 h-9 sm:w-12 sm:h-12 flex items-center justify-center"
    >
      <div
        className={`w-full h-full rounded-xl sm:rounded-2xl flex items-center justify-center backdrop-blur-md border transition-all duration-300 ${
          isHighlighted
            ? `${accentClass} scale-105`
            : 'bg-white/75 dark:bg-[#161618]/80 border-black/10 dark:border-white/10 shadow-sm'
        }`}
      >
        {node.icon}
      </div>
    </motion.div>
  );
};

export const HeroOrbit: React.FC<HeroOrbitProps> = ({
  focusMode,
  variant = 'desktop'
}) => {
  const shouldReduceMotion = useReducedMotion();
  const isMobileVariant = variant === 'mobile';
  const [radii, setRadii] = useState(
    isMobileVariant ? { inner: 54, outer: 94 } : { inner: 300, outer: 455 }
  );

  const designAngle = useMotionValue(0);
  const codeAngle = useMotionValue(35);

  const designSpeedRef = useRef(14); // deg/sec
  const codeSpeedRef = useRef(-10); // deg/sec (reverse)

  useEffect(() => {
    if (isMobileVariant) {
      setRadii({ inner: 54, outer: 94 });
      return;
    }

    const updateRadii = () => {
      if (window.innerWidth < 768) {
        setRadii({ inner: 185, outer: 270 });
      } else if (window.innerWidth < 1024) {
        setRadii({ inner: 265, outer: 400 });
      } else {
        setRadii({ inner: 300, outer: 455 });
      }
    };

    updateRadii();
    window.addEventListener('resize', updateRadii, { passive: true });
    return () => window.removeEventListener('resize', updateRadii);
  }, [isMobileVariant]);

  useAnimationFrame((_, delta) => {
    if (shouldReduceMotion) return;
    const dt = Math.min(delta, 50) / 1000;

    // Smoothly interpolate angular velocity based on hovered headline word
    const targetDesignSpeed =
      focusMode === 'design' ? 58 : focusMode === 'code' ? 4 : 14;
    const targetCodeSpeed =
      focusMode === 'code' ? -52 : focusMode === 'design' ? -3 : -10;

    designSpeedRef.current += (targetDesignSpeed - designSpeedRef.current) * 0.08;
    codeSpeedRef.current += (targetCodeSpeed - codeSpeedRef.current) * 0.08;

    designAngle.set((designAngle.get() + designSpeedRef.current * dt) % 360);
    codeAngle.set((codeAngle.get() + codeSpeedRef.current * dt) % 360);
  });

  const isDesignActive = focusMode === 'design';
  const isCodeActive = focusMode === 'code';

  return (
    <div
      aria-hidden="true"
      className={
        isMobileVariant
          ? 'pointer-events-none relative mx-auto flex h-[224px] w-full max-w-[320px] items-center justify-center overflow-visible'
          : 'pointer-events-none absolute inset-0 hidden sm:flex items-center justify-center overflow-hidden -z-0'
      }
    >
      {/* Center emblem for mobile orbit stage */}
      {isMobileVariant && (
        <div className="relative z-10 flex items-center justify-center w-11 h-11 rounded-full bg-white/90 dark:bg-[#161618]/90 border border-black/10 dark:border-white/15 shadow-sm backdrop-blur-md">
          <span className="text-[11px] font-semibold tracking-tight text-[#111111] dark:text-white">
            {isDesignActive ? 'UI' : isCodeActive ? '</>' : 'N.'}
          </span>
        </div>
      )}
      {/* Subtle monochrome center aura */}
      <motion.div
        animate={{
          opacity: focusMode === 'idle' ? 0.14 : 0.28,
          scale: focusMode === 'idle' ? 0.94 : 1.06
        }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="absolute w-[420px] h-[420px] sm:w-[680px] sm:h-[680px] rounded-full blur-3xl bg-gradient-to-tr from-black/[0.06] via-transparent to-transparent dark:from-white/[0.07] dark:via-white/[0.03] dark:to-transparent"
      />

      {/* Orbit Ring Paths */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="pointer-events-none absolute inset-0 size-full"
      >
        {/* Inner Ring (Design) */}
        <circle
          cx="50%"
          cy="50%"
          r={radii.inner}
          fill="none"
          className={`transition-all duration-500 ${
            isDesignActive
              ? 'stroke-[#111111]/45 dark:stroke-white/50 stroke-[1.5]'
              : isCodeActive
                ? 'stroke-black/[0.05] dark:stroke-white/[0.05] stroke-1'
                : 'stroke-black/15 dark:stroke-white/15 stroke-1'
          }`}
          strokeDasharray={isDesignActive ? '6 6' : undefined}
        />

        {/* Outer Ring (Code) */}
        <circle
          cx="50%"
          cy="50%"
          r={radii.outer}
          fill="none"
          className={`transition-all duration-500 ${
            isCodeActive
              ? 'stroke-[#111111]/45 dark:stroke-white/50 stroke-[1.5]'
              : isDesignActive
                ? 'stroke-black/[0.05] dark:stroke-white/[0.05] stroke-1'
                : 'stroke-black/15 dark:stroke-white/15 stroke-1'
          }`}
          strokeDasharray={isCodeActive ? '6 6' : undefined}
        />
      </svg>

      {/* Inner Ring Icons — Design */}
      {designNodes.map((node) => (
        <OrbitingIcon
          key={node.id}
          node={node}
          ringAngle={designAngle}
          radius={radii.inner}
          isHighlighted={isDesignActive}
          isDimmed={isCodeActive}
          accentClass="bg-white/95 dark:bg-[#1D1D1F]/95 border-[#111111]/45 dark:border-white/50 shadow-lg shadow-black/15 dark:shadow-white/15"
        />
      ))}

      {/* Outer Ring Icons — Code */}
      {codeNodes.map((node) => (
        <OrbitingIcon
          key={node.id}
          node={node}
          ringAngle={codeAngle}
          radius={radii.outer}
          isHighlighted={isCodeActive}
          isDimmed={isDesignActive}
          accentClass="bg-white/95 dark:bg-[#1D1D1F]/95 border-[#111111]/45 dark:border-white/50 shadow-lg shadow-black/15 dark:shadow-white/15"
        />
      ))}
    </div>
  );
};
