import React, { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  type MotionValue
} from 'motion/react';
import {
  Home,
  User,
  Folder,
  Sparkles,
  Briefcase,
  GraduationCap,
  Mail,
  Search,
  Sun,
  Moon
} from 'lucide-react';
import { ScrollProgress } from './ScrollProgress';
import { useTheme } from '../hooks/useTheme';

interface NavbarProps {
  activeSection: string;
  onOpenCommandPalette?: () => void;
}

interface DockItemConfig {
  id: string;
  label: string;
  icon: React.ReactNode;
  isActive?: boolean;
  onClick: () => void;
}

function useDockBaseSize() {
  const [baseSize, setBaseSize] = useState(() => {
    if (typeof window === 'undefined') return 44;
    if (window.innerWidth < 390) return 30;
    if (window.innerWidth < 640) return 34;
    return 44;
  });

  useEffect(() => {
    const updateSize = () => {
      if (window.innerWidth < 390) {
        setBaseSize(30);
      } else if (window.innerWidth < 640) {
        setBaseSize(34);
      } else {
        setBaseSize(44);
      }
    };

    window.addEventListener('resize', updateSize, { passive: true });
    return () => window.removeEventListener('resize', updateSize);
  }, []);

  return baseSize;
}

interface DockIconButtonProps {
  item: DockItemConfig;
  mouseX: MotionValue<number>;
  baseSize: number;
}

const DockIconButton: React.FC<DockIconButtonProps> = ({
  item,
  mouseX,
  baseSize
}) => {
  const ref = useRef<HTMLButtonElement>(null);
  const [hovered, setHovered] = useState(false);

  const isCompact = baseSize < 44;
  const maxScale = isCompact ? 1.32 : 1.5;
  const magneticDistance = isCompact ? 105 : 150;

  const distance = useTransform(mouseX, (val) => {
    const bounds = ref.current?.getBoundingClientRect();
    if (!bounds || val === Infinity) return Infinity;
    return val - (bounds.left + bounds.width / 2);
  });

  const targetScale = useTransform(distance, (d) => {
    const absD = Math.abs(d);
    if (absD >= magneticDistance) return 1;
    const factor = Math.cos((absD / magneticDistance) * (Math.PI / 2));
    return 1 + (maxScale - 1) * factor;
  });

  const scale = useSpring(targetScale, {
    mass: 0.12,
    stiffness: 220,
    damping: 16
  });

  const size = useTransform(scale, (s) => s * baseSize);
  const translateY = useTransform(scale, (s) => (s - 1) * (isCompact ? -8 : -12));

  return (
    <div
      className="relative flex flex-col items-center shrink-0"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Floating Tooltip */}
      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.92 }}
            transition={{ duration: 0.15, ease: 'easeOut' }}
            className="hidden sm:block absolute -top-11 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-lg bg-neutral-900/95 backdrop-blur-sm text-white text-xs font-medium whitespace-nowrap border border-white/10 shadow-xl pointer-events-none z-50"
          >
            {item.label}
            <div className="absolute left-1/2 -translate-x-1/2 -bottom-1 w-2 h-2 rotate-45 bg-neutral-900/95 border-r border-b border-white/10" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Magnetic Icon Button */}
      <motion.button
        ref={ref}
        type="button"
        onClick={item.onClick}
        aria-label={item.label}
        aria-current={item.isActive ? 'page' : undefined}
        style={{
          width: size,
          height: size,
          y: translateY
        }}
        whileTap={{ scale: 0.9 }}
        className={`relative flex items-center justify-center rounded-xl sm:rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]/40 dark:focus-visible:ring-white/50 origin-bottom will-change-transform ${
          item.isActive ? 'bg-black/5 dark:bg-white/10' : ''
        }`}
      >
        <div
          className={`relative w-full h-full rounded-xl sm:rounded-2xl overflow-hidden bg-gradient-to-b from-white to-neutral-100 dark:from-neutral-800 dark:to-neutral-900 backdrop-blur-sm border border-neutral-200/90 dark:border-neutral-700 flex items-center justify-center transition-shadow duration-200 ${
            hovered
              ? 'shadow-xl shadow-black/15 dark:shadow-black/40'
              : 'shadow-md shadow-black/5 dark:shadow-black/30'
          }`}
        >
          <div
            className={`w-[52%] h-[52%] flex items-center justify-center transition-colors duration-200 ${
              item.isActive || hovered
                ? 'text-[#111111] dark:text-white'
                : 'text-neutral-500 dark:text-neutral-300'
            }`}
          >
            {item.icon}
          </div>

          {/* Glossy shine overlay */}
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none transition-opacity duration-200"
            style={{
              opacity: hovered ? 0.9 : 0.5,
              background:
                'linear-gradient(135deg, rgba(255,255,255,0.45) 0%, transparent 50%, transparent 100%)'
            }}
          />
        </div>

        {/* Active Indicator Dot */}
        {item.isActive && (
          <motion.div
            layoutId="dock-active-dot"
            transition={{ type: 'spring', stiffness: 420, damping: 30 }}
            className="absolute -bottom-1.5 sm:-bottom-2 w-1 h-1 sm:w-1.5 sm:h-1.5 rounded-full bg-[#111111] dark:bg-white/90"
          />
        )}
      </motion.button>
    </div>
  );
};

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  onOpenCommandPalette
}) => {
  const mouseX = useMotionValue(Infinity);
  const baseSize = useDockBaseSize();
  const { theme, toggleTheme } = useTheme();

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  const navItems: DockItemConfig[] = [
    {
      id: 'hero',
      label: 'Home',
      icon: <Home strokeWidth={2.2} className="w-full h-full" />,
      isActive: activeSection === 'hero',
      onClick: () => scrollToSection('hero')
    },
    {
      id: 'about',
      label: 'About',
      icon: <User strokeWidth={2.2} className="w-full h-full" />,
      isActive: activeSection === 'about',
      onClick: () => scrollToSection('about')
    },
    {
      id: 'works',
      label: 'Works',
      icon: <Folder strokeWidth={2.2} className="w-full h-full" />,
      isActive: activeSection === 'works',
      onClick: () => scrollToSection('works')
    },
    {
      id: 'expertise',
      label: 'Expertise',
      icon: <Sparkles strokeWidth={2.2} className="w-full h-full" />,
      isActive: activeSection === 'expertise',
      onClick: () => scrollToSection('expertise')
    },
    {
      id: 'journey',
      label: 'Journey',
      icon: <Briefcase strokeWidth={2.2} className="w-full h-full" />,
      isActive: activeSection === 'journey',
      onClick: () => scrollToSection('journey')
    },
    {
      id: 'education',
      label: 'Education',
      icon: <GraduationCap strokeWidth={2.2} className="w-full h-full" />,
      isActive: activeSection === 'education',
      onClick: () => scrollToSection('education')
    },
    {
      id: 'contact',
      label: 'Contact',
      icon: <Mail strokeWidth={2.2} className="w-full h-full" />,
      isActive: activeSection === 'contact',
      onClick: () => scrollToSection('contact')
    }
  ];

  const actionItems: DockItemConfig[] = [
    ...(onOpenCommandPalette
      ? [
          {
            id: 'search',
            label: 'Search (⌘K)',
            icon: <Search strokeWidth={2.2} className="w-full h-full" />,
            onClick: onOpenCommandPalette
          }
        ]
      : []),
    {
      id: 'theme',
      label: theme === 'light' ? 'Dark Mode' : 'Light Mode',
      icon:
        theme === 'light' ? (
          <Moon strokeWidth={2.2} className="w-full h-full" />
        ) : (
          <Sun strokeWidth={2.2} className="w-full h-full" />
        ),
      onClick: toggleTheme
    }
  ];

  return (
    <>
      <ScrollProgress />

      <header
        className="fixed bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 z-40"
        style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
      >
        <nav
          aria-label="Main navigation dock"
          onMouseMove={(e) => mouseX.set(e.clientX)}
          onMouseLeave={() => mouseX.set(Infinity)}
          onTouchMove={(e) => {
            if (e.touches[0]) {
              mouseX.set(e.touches[0].clientX);
            }
          }}
          onTouchEnd={() => mouseX.set(Infinity)}
          className="inline-flex items-end gap-1 sm:gap-2 px-2 sm:px-3 py-2 sm:py-3 rounded-2xl sm:rounded-3xl bg-white/80 dark:bg-neutral-900/80 backdrop-blur-xl backdrop-saturate-150 border border-neutral-200/80 dark:border-neutral-800 shadow-2xl shadow-black/15 dark:shadow-black/50 transition-colors duration-300"
        >
          {navItems.map((item) => (
            <DockIconButton
              key={item.id}
              item={item}
              mouseX={mouseX}
              baseSize={baseSize}
            />
          ))}

          {/* Divider */}
          <div
            aria-hidden="true"
            className="w-px h-5 sm:h-7 bg-neutral-300/70 dark:bg-neutral-700/80 mx-0.5 sm:mx-1 self-center shrink-0"
          />

          {actionItems.map((item) => (
            <DockIconButton
              key={item.id}
              item={item}
              mouseX={mouseX}
              baseSize={baseSize}
            />
          ))}
        </nav>
      </header>
    </>
  );
};
