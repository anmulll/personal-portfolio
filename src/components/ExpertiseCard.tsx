import React, { useEffect, useId, useRef, useState } from 'react';
import { motion } from 'motion/react';
import type { ExpertiseItem } from '../data/portfolio';

interface ExpertiseCardProps {
  expertise: ExpertiseItem;
  index: number;
}

interface FolderTile {
  label: string;
  matchTags: string[];
  gradient: string;
  renderIcon: (size?: string) => React.ReactNode;
}

function pathL(w: number, h: number, r: number, d: number, tw: number, s: number) {
  return `M0 ${r}A${r} ${r} 0 0 1 ${r} 0L${tw} 0C${tw + s * 0.55} 0 ${tw + s * 0.45} ${d} ${tw + s} ${d}L${w - r} ${d}A${r} ${r} 0 0 1 ${w} ${d + r}L${w} ${h - r}A${r} ${r} 0 0 1 ${w - r} ${h}L${r} ${h}A${r} ${r} 0 0 1 0 ${h - r}Z`;
}

function pathR(w: number, h: number, r: number, d: number, tw: number, s: number) {
  const x = w - tw;
  return `M0 ${d + r}A${r} ${r} 0 0 1 ${r} ${d}L${x - s} ${d}C${x - s * 0.45} ${d} ${x - s * 0.55} 0 ${x} 0L${w - r} 0A${r} ${r} 0 0 1 ${w} ${r}L${w} ${h - r}A${r} ${r} 0 0 1 ${w - r} ${h}L${r} ${h}A${r} ${r} 0 0 1 0 ${h - r}Z`;
}

const folderTilesByCategory: Record<string, FolderTile[]> = {
  'visual-design': [
    {
      label: 'Adobe Photoshop',
      matchTags: ['Adobe Photoshop', 'Graphic Design'],
      gradient: 'linear-gradient(135deg, #00294d, #00162b)',
      renderIcon: (size = '64%') => (
        <svg viewBox="0 0 64 64" width={size} height={size} aria-hidden="true">
          <text
            x="50%"
            y="55%"
            textAnchor="middle"
            dominantBaseline="middle"
            fill="#31A8FF"
            fontFamily="Inter, system-ui, sans-serif"
            fontWeight="700"
            fontSize="30"
            letterSpacing="-1"
          >
            Ps
          </text>
        </svg>
      )
    },
    {
      label: 'Adobe Illustrator',
      matchTags: ['Adobe Illustrator', 'Graphic Design'],
      gradient: 'linear-gradient(135deg, #3d1200, #220800)',
      renderIcon: (size = '64%') => (
        <svg viewBox="0 0 64 64" width={size} height={size} aria-hidden="true">
          <text
            x="50%"
            y="55%"
            textAnchor="middle"
            dominantBaseline="middle"
            fill="#FF9A00"
            fontFamily="Inter, system-ui, sans-serif"
            fontWeight="700"
            fontSize="30"
            letterSpacing="-1"
          >
            Ai
          </text>
        </svg>
      )
    },
    {
      label: 'Visual Communication',
      matchTags: ['Visual Communication'],
      gradient: 'linear-gradient(135deg, #f43f5e, #be123c)',
      renderIcon: (size = '52%') => (
        <svg
          viewBox="0 0 24 24"
          width={size}
          height={size}
          fill="none"
          stroke="#ffffff"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M12 19l7-7 3 3-7 7-3-3z" />
          <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" />
          <path d="M2 2l7.586 7.586" />
          <circle cx="11" cy="11" r="2" />
        </svg>
      )
    },
    {
      label: 'Layout & Composition',
      matchTags: ['Layout & Composition'],
      gradient: 'linear-gradient(135deg, #334155, #0f172a)',
      renderIcon: (size = '52%') => (
        <svg
          viewBox="0 0 24 24"
          width={size}
          height={size}
          fill="none"
          stroke="#e2e8f0"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <path d="M3 9h18" />
          <path d="M9 21V9" />
        </svg>
      )
    }
  ],
  'ui-ux-design': [
    {
      label: 'Figma',
      matchTags: ['Figma'],
      gradient: 'linear-gradient(135deg, #2c2c2c, #141414)',
      renderIcon: (size = '46%') => (
        <svg viewBox="0 0 200 300" width={size} height={size} aria-hidden="true">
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
      label: 'Wireframing',
      matchTags: ['Wireframing', 'Information Architecture'],
      gradient: 'linear-gradient(135deg, #0ea5e9, #0369a1)',
      renderIcon: (size = '52%') => (
        <svg
          viewBox="0 0 24 24"
          width={size}
          height={size}
          fill="none"
          stroke="#ffffff"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="3" y="3" width="7" height="7" rx="1.5" />
          <rect x="14" y="3" width="7" height="7" rx="1.5" />
          <rect x="14" y="14" width="7" height="7" rx="1.5" />
          <rect x="3" y="14" width="7" height="7" rx="1.5" />
        </svg>
      )
    },
    {
      label: 'Prototyping',
      matchTags: ['Prototyping', 'User Flow'],
      gradient: 'linear-gradient(135deg, #8b5cf6, #5b21b6)',
      renderIcon: (size = '52%') => (
        <svg
          viewBox="0 0 24 24"
          width={size}
          height={size}
          fill="none"
          stroke="#ffffff"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <polygon points="5 3 19 12 5 21 5 3" fill="rgba(255,255,255,0.22)" />
        </svg>
      )
    },
    {
      label: 'Visual Hierarchy',
      matchTags: ['Visual Hierarchy'],
      gradient: 'linear-gradient(135deg, #10b981, #047857)',
      renderIcon: (size = '52%') => (
        <svg
          viewBox="0 0 24 24"
          width={size}
          height={size}
          fill="none"
          stroke="#ffffff"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <polygon points="12 2 2 7 12 12 22 7 12 2" />
          <polyline points="2 17 12 22 22 17" />
          <polyline points="2 12 12 17 22 12" />
        </svg>
      )
    }
  ],
  'web-dev': [
    {
      label: 'React',
      matchTags: ['React', 'JavaScript'],
      gradient: 'linear-gradient(135deg, #0b2533, #07131a)',
      renderIcon: (size = '60%') => (
        <svg viewBox="-11.5 -10.232 23 20.463" width={size} height={size} aria-hidden="true">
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
      label: 'Next.js',
      matchTags: ['Next.js', 'REST API'],
      gradient: 'linear-gradient(135deg, #27272a, #09090b)',
      renderIcon: (size = '56%') => (
        <svg viewBox="0 0 64 64" width={size} height={size} aria-hidden="true">
          <circle cx="32" cy="32" r="26" fill="none" stroke="#ffffff" strokeWidth="3.5" />
          <path
            d="M23 44V21l23 29M41 21v14"
            fill="none"
            stroke="#ffffff"
            strokeWidth="3.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )
    },
    {
      label: 'Laravel',
      matchTags: ['Laravel', 'PHP'],
      gradient: 'linear-gradient(135deg, #ff4b3a, #c81e1e)',
      renderIcon: (size = '54%') => (
        <svg
          viewBox="0 0 24 24"
          width={size}
          height={size}
          fill="none"
          stroke="#ffffff"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M4 7l4-2 4 2v8l4-2 4 2v4l-8 4-8-4V7z" />
          <path d="M8 5v10l4 2" />
        </svg>
      )
    },
    {
      label: 'JavaScript',
      matchTags: ['JavaScript', 'HTML', 'CSS', 'Git'],
      gradient: 'linear-gradient(135deg, #fde047, #eab308)',
      renderIcon: (size = '64%') => (
        <svg viewBox="0 0 64 64" width={size} height={size} aria-hidden="true">
          <text
            x="52%"
            y="58%"
            textAnchor="middle"
            dominantBaseline="middle"
            fill="#111111"
            fontFamily="Inter, system-ui, sans-serif"
            fontWeight="800"
            fontSize="28"
            letterSpacing="-1"
          >
            JS
          </text>
        </svg>
      )
    }
  ]
};

export const ExpertiseCard: React.FC<ExpertiseCardProps> = ({ expertise, index }) => {
  const gradientId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const frontRef = useRef<HTMLDivElement>(null);
  const backRef = useRef<HTMLDivElement>(null);

  const [isOpen, setIsOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [highlightedIdx, setHighlightedIdx] = useState<number | null>(null);
  const [frontPath, setFrontPath] = useState('');
  const [backPath, setBackPath] = useState('');
  const [spread, setSpread] = useState(58);

  const tiles =
    folderTilesByCategory[expertise.categoryKey] ?? folderTilesByCategory['web-dev'];

  useEffect(() => {
    const rootEl = rootRef.current;
    const frontEl = frontRef.current;
    const backEl = backRef.current;
    if (!rootEl || !frontEl || !backEl) return;

    const updateShapes = () => {
      const fw = frontEl.offsetWidth;
      const fh = frontEl.offsetHeight;
      const bw = backEl.offsetWidth;
      const bh = backEl.offsetHeight;

      if (fw > 0 && fh > 0) {
        setFrontPath(pathL(fw, fh, 22, 22, Math.round(fw * 0.42), 42));
        setSpread(Math.min(64, Math.max(46, Math.round(fw * 0.165))));
      }
      if (bw > 0 && bh > 0) {
        setBackPath(pathR(bw, bh, 22, 22, Math.round(bw * 0.4), 42));
      }
    };

    const ro = new ResizeObserver(updateShapes);
    ro.observe(rootEl);
    ro.observe(frontEl);
    ro.observe(backEl);
    updateShapes();

    return () => ro.disconnect();
  }, []);

  const wide = isOpen || isHovered;
  const total = tiles.length;
  const rs = total > 1 ? 24 / (total - 1) : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{
        duration: 0.55,
        delay: index * 0.1,
        ease: [0.16, 1, 0.3, 1]
      }}
      className="flex justify-center"
    >
      <div
        ref={rootRef}
        role="button"
        tabIndex={0}
        aria-expanded={isOpen}
        aria-label={`${expertise.title}: ${expertise.skills.join(', ')}`}
        onClick={(e) => {
          if (!(e.target as HTMLElement).closest('.tile-target')) {
            setIsOpen((prev) => !prev);
          }
        }}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setIsOpen((prev) => !prev);
          }
        }}
        onPointerEnter={(e) => {
          if (e.pointerType === 'mouse') {
            setIsHovered(true);
          }
        }}
        onPointerLeave={() => {
          setIsHovered(false);
          setHighlightedIdx(null);
        }}
        className="relative isolate h-[288px] w-full max-w-[390px] cursor-pointer select-none outline-none [-webkit-tap-highlight-color:transparent] focus-visible:rounded-3xl focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-[#111111]/40 dark:focus-visible:outline-white/40 transition-transform duration-700 [transition-timing-function:cubic-bezier(0.2,0.8,0.2,1)]"
        style={{
          zIndex: wide ? 10 : 1,
          transform: wide ? 'translateY(-6px) scale(1.02)' : 'none'
        }}
      >
        {/* Soft radial glow behind the folder */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-[8%] right-[8%] top-10 -z-10 h-[200px] rounded-full opacity-75 blur-[20px] bg-[radial-gradient(closest-side,rgba(17,17,17,0.1),transparent)] dark:bg-[radial-gradient(closest-side,rgba(255,255,255,0.11),transparent)]"
        />

        {/* Back Plate */}
        <div
          ref={backRef}
          className="absolute inset-x-0 bottom-0 top-[14px] z-0 bg-gradient-to-b from-black/[0.06] to-black/[0.015] dark:from-white/[0.035] dark:to-white/[0.008]"
          style={{
            clipPath: backPath ? `path('${backPath}')` : undefined
          }}
        >
          <svg
            className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
            aria-hidden="true"
          >
            {backPath && (
              <path
                d={backPath}
                fill="none"
                className="stroke-black/10 dark:stroke-white/[0.08]"
                strokeWidth="2"
              />
            )}
          </svg>
        </div>

        {/* Fanned Icons Layer (no z-index on wrapper so individual icons can sit behind OR pop in front of the z-10 glass pocket) */}
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          {tiles.map((tile, i) => {
            const k = i - (total - 1) / 2;
            const gap = wide ? spread * 1.15 : spread;
            const y = k * k * 9 - (wide ? 4 : 0);
            const rot = k * rs * (wide ? 1.2 : 1);
            const isHighlighted = highlightedIdx === i;
            const isDimmed = highlightedIdx !== null && highlightedIdx !== i;

            return (
              <div
                key={tile.label}
                className="absolute left-1/2 top-[46px] sm:top-[42px] -ml-[39px] h-[78px] w-[78px] sm:-ml-[49px] sm:h-[98px] sm:w-[98px] rounded-[20px] sm:rounded-[24px] [backface-visibility:hidden] transition-[transform,opacity] duration-600 [transition-timing-function:cubic-bezier(0.2,0.8,0.2,1)]"
                style={{
                  zIndex: isHighlighted ? 20 : 1,
                  transform: `translate3d(${k * gap}px, ${y}px, 0) rotate(${rot}deg)`,
                  transitionDelay: wide ? `${i * 0.04}s` : `${0.08 + i * 0.04}s`
                }}
              >
                <div
                  className="tile-target pointer-events-auto relative h-full w-full rounded-[inherit] transition-[transform,filter] duration-450 [transition-timing-function:cubic-bezier(0.2,0.8,0.2,1)]"
                  onPointerEnter={(e) => {
                    if (e.pointerType === 'mouse') {
                      setHighlightedIdx(i);
                    }
                  }}
                  onPointerLeave={() => {
                    setHighlightedIdx((prev) => (prev === i ? null : prev));
                  }}
                  onClick={(e) => {
                    e.stopPropagation();
                    setHighlightedIdx((prev) => (prev === i ? null : i));
                    setIsOpen(true);
                  }}
                  style={{
                    transform: isHighlighted
                      ? `translateY(-26px) rotate(${-rot}deg) scale(1.1)`
                      : isDimmed
                        ? 'scale(0.96)'
                        : 'none',
                    filter: isDimmed ? 'saturate(0.75) brightness(0.85)' : 'none'
                  }}
                >
                  <div
                    className="grid h-full w-full place-items-center overflow-hidden rounded-[inherit]"
                    style={{
                      background: tile.gradient,
                      boxShadow:
                        '0 18px 40px rgba(0,0,0,0.52), 0 0 0 1px rgba(255,255,255,0.14)'
                    }}
                  >
                    {tile.renderIcon()}
                  </div>

                  {/* Floating Tile Label Pill */}
                  <span
                    className="pointer-events-none absolute bottom-full left-1/2 mb-2.5 whitespace-nowrap rounded-full border border-white/15 bg-black/75 px-2.5 py-1 text-xs font-medium leading-4 text-white backdrop-blur-[8px] transition-[opacity,transform] duration-300"
                    style={{
                      opacity: isHighlighted ? 1 : 0,
                      transform: isHighlighted
                        ? 'translateX(-50%) translateY(0px)'
                        : 'translateX(-50%) translateY(6px)'
                    }}
                  >
                    {tile.label}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Glass Front Pocket (z-10: sits IN FRONT of tucked z-1 icons, BEHIND hovered z-20 icon) */}
        <div
          ref={frontRef}
          className="absolute inset-x-0 bottom-0 z-10 h-[184px] overflow-hidden backdrop-blur-[18px] backdrop-saturate-150 transition-transform duration-600 [transition-timing-function:cubic-bezier(0.2,0.8,0.2,1)] bg-[linear-gradient(160deg,rgba(255,255,255,0.78),rgba(245,245,247,0.68)_60%)] dark:bg-[linear-gradient(160deg,rgba(255,255,255,0.09),rgba(255,255,255,0.015)_55%),linear-gradient(rgba(12,12,12,0.74),rgba(12,12,12,0.74))]"
          style={{
            clipPath: frontPath ? `path('${frontPath}')` : undefined,
            transform: wide ? 'translateY(6px)' : 'none'
          }}
        >
          <svg
            className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="currentColor" stopOpacity="0.38" />
                <stop offset="0.35" stopColor="currentColor" stopOpacity="0.1" />
                <stop offset="1" stopColor="currentColor" stopOpacity="0" />
              </linearGradient>
            </defs>
            {frontPath && (
              <path
                d={frontPath}
                fill="none"
                stroke={`url(#${gradientId})`}
                strokeWidth="2"
                className="text-black dark:text-white"
              />
            )}
          </svg>

          <h3 className="m-0 px-4 sm:px-[18px] pt-[30px] sm:pt-[34px] text-lg sm:text-xl font-semibold tracking-tight leading-[26px] text-[#111111] dark:text-white">
            {expertise.title}
          </h3>

          {/* Skill Tags */}
          <div className="mx-4 sm:mx-[18px] mt-3 sm:mt-3.5 flex flex-wrap gap-1.5 max-h-[60px] overflow-hidden">
            {expertise.skills.slice(0, 5).map((skill) => {
              const isTagHighlighted =
                highlightedIdx !== null &&
                tiles[highlightedIdx]?.matchTags.includes(skill);

              return (
                <span
                  key={skill}
                  className={`h-6 whitespace-nowrap rounded-full border px-2.5 py-0.5 text-[11px] font-medium leading-[18px] backdrop-blur-[7px] transition-colors duration-200 ${
                    isTagHighlighted
                      ? 'border-[#111111]/45 bg-[#111111]/10 text-[#111111] dark:border-white/45 dark:bg-white/15 dark:text-white'
                      : 'border-black/10 bg-white/65 text-[#555558] dark:border-[#282828] dark:bg-[#242424]/70 dark:text-[#9f9f9f]'
                  }`}
                >
                  {skill}
                </span>
              );
            })}
            {expertise.skills.length > 5 && (
              <span className="h-6 whitespace-nowrap rounded-full border border-black/10 bg-white/65 px-2.5 py-0.5 text-[11px] font-medium leading-[18px] text-[#86868B] dark:border-[#282828] dark:bg-[#242424]/70 dark:text-[#9f9f9f]">
                +{expertise.skills.length - 5}
              </span>
            )}
          </div>

          {/* Mini Icon Pill at Bottom Right */}
          <span
            className="absolute bottom-3.5 right-3.5 flex h-[32px] items-center gap-1.5 rounded-full border border-black/10 bg-white/75 px-1.5 backdrop-blur-md dark:border-white/10 dark:bg-black/55"
            aria-hidden="true"
          >
            {tiles.map((tile) => (
              <span
                key={tile.label}
                className="block h-[22px] w-[22px] overflow-hidden rounded-[7px]"
              >
                <span
                  className="grid h-full w-full place-items-center"
                  style={{ background: tile.gradient }}
                >
                  {tile.renderIcon('62%')}
                </span>
              </span>
            ))}
          </span>
        </div>
      </div>
    </motion.div>
  );
};
