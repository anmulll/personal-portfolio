import React, { useEffect, useRef } from 'react';
import { contactLinks, personalInfo } from '../data/portfolio';

function hwfHex(hex: string): [number, number, number] | null {
  const m = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec((hex || '').trim());
  if (!m) return null;
  const h =
    m[1].length === 3
      ? m[1]
          .split('')
          .map((c) => c + c)
          .join('')
      : m[1];
  return [
    parseInt(h.slice(0, 2), 16),
    parseInt(h.slice(2, 4), 16),
    parseInt(h.slice(4, 6), 16)
  ];
}

function hwfRadius(coverage: number, gap: number) {
  const c = coverage < 0 ? 0 : coverage > 1 ? 1 : coverage;
  return Math.sqrt(c) * gap * 0.56;
}

function hwfStep(
  x: number,
  y: number,
  vx: number,
  vy: number,
  hx: number,
  hy: number,
  px: number,
  py: number,
  r: number
): [number, number, number, number] {
  const dx = x - px;
  const dy = y - py;
  const d2 = dx * dx + dy * dy;
  if (r > 0 && d2 < r * r) {
    const d = Math.sqrt(d2) + 0.001;
    const f = (1 - d / r) * 2.6;
    vx += (dx / d) * f;
    vy += (dy / d) * f;
  }
  vx = (vx + (hx - x) * 0.05) * 0.84;
  vy = (vy + (hy - y) * 0.05) * 0.84;
  return [x + vx, y + vy, vx, vy];
}

function hwfWarmth(x: number, y: number, hx: number, hy: number, span: number) {
  const d = Math.hypot(x - hx, y - hy);
  return span > 0 ? Math.min(1, d / span) : 0;
}

function hwfFitSize(measured: number, width: number) {
  return measured > 0 ? (width / measured) * 100 : 0;
}

export const FooterSection: React.FC = () => {
  const rootRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    if (!root || !canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const opts = {
      wordmark: 'namss',
      warm: '#e9762b',
      dotGap: 6,
      radius: 82,
      crop: 0.2,
      grain: 0.5,
      interactive: true,
      fontFamily: "'Inter Variable', Inter, -apple-system, sans-serif",
      fontWeight: 800
    };

    const getPalette = () => {
      const isDark = document.documentElement.classList.contains('dark');
      const background = isDark ? '#0c0c0b' : '#f5f5f7';
      const inkHex = isDark ? '#e9e4da' : '#141414';
      const ink = hwfHex(inkHex) || [233, 228, 218];
      const warm = hwfHex(opts.warm) || [233, 118, 43];
      return { background, inkHex, ink, warm };
    };

    let palette = getPalette();
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let w = 0;
    let h = 0;
    let dpr = 1;
    let px = -1e5;
    let py = -1e5;
    let raf = 0;
    let visible = true;
    let awake = true;
    let ring = { x: 0, y: 0, t: -1 };
    let dots = new Float32Array(0);
    let count = 0;
    let grainTile: HTMLCanvasElement | null = null;

    const layout = () => {
      const rect = root.getBoundingClientRect();
      w = Math.max(1, Math.round(rect.width));
      h = Math.max(1, Math.round(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);

      const mask = document.createElement('canvas');
      mask.width = w;
      mask.height = h;
      const m = mask.getContext('2d', { willReadFrequently: true });
      if (!m) return;

      const face = `${opts.fontWeight} 100px ${opts.fontFamily}`;
      m.font = face;
      const word = opts.wordmark || ' ';
      const fit = hwfFitSize(m.measureText(word).width, w * 1.02);
      m.font = `${opts.fontWeight} ${fit}px ${opts.fontFamily}`;
      const box = m.measureText(word);
      const cap = box.actualBoundingBoxAscent || fit * 0.72;
      const c = Math.max(0, Math.min(0.6, opts.crop));
      m.fillStyle = '#000';
      m.textBaseline = 'alphabetic';
      m.fillText(word, (w - box.width) / 2, h + cap * c);
      const img = m.getImageData(0, 0, w, h).data;

      const gap = Math.max(3, w < 520 ? 5 : opts.dotGap);
      const cols = Math.ceil(w / gap);
      const rows = Math.ceil(h / gap);
      const tmp: number[] = [];

      for (let gy = 0; gy < rows; gy++) {
        for (let gx = 0; gx < cols; gx++) {
          let sum = 0;
          for (let sy = 0; sy < 3; sy++) {
            for (let sx = 0; sx < 3; sx++) {
              const x = Math.min(w - 1, Math.floor(gx * gap + ((sx + 0.5) * gap) / 3));
              const y = Math.min(h - 1, Math.floor(gy * gap + ((sy + 0.5) * gap) / 3));
              sum += img[(y * w + x) * 4 + 3];
            }
          }
          const cov = sum / (9 * 255);
          if (cov < 0.06) continue;
          const hx = gx * gap + gap / 2;
          const hy = gy * gap + gap / 2;
          tmp.push(hx, hy, 0, 0, hx, hy, hwfRadius(cov, gap));
        }
      }
      dots = new Float32Array(tmp);
      count = tmp.length / 7;

      grainTile = document.createElement('canvas');
      grainTile.width = 256;
      grainTile.height = 256;
      const g = grainTile.getContext('2d');
      if (g) {
        const id = g.createImageData(256, 256);
        for (let i = 0; i < id.data.length; i += 4) {
          const v = Math.random() * 255;
          id.data[i] = id.data[i + 1] = id.data[i + 2] = v;
          id.data[i + 3] = Math.random() < 0.5 ? 0 : 255;
        }
        g.putImageData(id, 0, 0);
      }
      awake = true;
    };

    const draw = (now: number) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = palette.background;
      ctx.fillRect(0, 0, w, h);

      const r = opts.interactive && !reduced ? Math.max(0, opts.radius) : 0;
      const ringAge = ring.t < 0 ? 1e9 : now - ring.t;
      const ringR = ringAge * 0.9;
      let moving = false;

      const { ink, warm, inkHex } = palette;

      for (let i = 0; i < count; i++) {
        const j = i * 7;
        let x = dots[j];
        let y = dots[j + 1];
        let vx = dots[j + 2];
        let vy = dots[j + 3];
        const hx = dots[j + 4];
        const hy = dots[j + 5];

        if (!reduced) {
          if (ringAge < 900) {
            const dx = hx - ring.x;
            const dy = hy - ring.y;
            const d = Math.sqrt(dx * dx + dy * dy) + 0.001;
            const band = 1 - Math.min(1, Math.abs(d - ringR) / 26);
            if (band > 0) {
              const f = band * 3.2 * (1 - ringAge / 900);
              vx += (dx / d) * f;
              vy += (dy / d) * f;
            }
          }
          const s = hwfStep(x, y, vx, vy, hx, hy, px, py, r);
          x = s[0];
          y = s[1];
          vx = s[2];
          vy = s[3];
          if (
            Math.abs(vx) + Math.abs(vy) > 0.02 ||
            Math.abs(x - hx) + Math.abs(y - hy) > 0.05
          ) {
            moving = true;
          } else {
            x = hx;
            y = hy;
            vx = 0;
            vy = 0;
          }
          dots[j] = x;
          dots[j + 1] = y;
          dots[j + 2] = vx;
          dots[j + 3] = vy;
        }

        const k = hwfWarmth(x, y, hx, hy, 28);
        ctx.fillStyle =
          k > 0.02
            ? `rgb(${Math.round(ink[0] + (warm[0] - ink[0]) * k)},${Math.round(
                ink[1] + (warm[1] - ink[1]) * k
              )},${Math.round(ink[2] + (warm[2] - ink[2]) * k)})`
            : inkHex;
        ctx.beginPath();
        ctx.arc(x, y, dots[j + 6], 0, 6.2832);
        ctx.fill();
      }

      if (grainTile && opts.grain > 0) {
        ctx.globalAlpha = Math.min(1, opts.grain) * 0.09;
        ctx.globalCompositeOperation = 'overlay';
        const pattern = ctx.createPattern(grainTile, 'repeat');
        if (pattern) {
          ctx.fillStyle = pattern;
          ctx.fillRect(0, 0, w, h);
        }
        ctx.globalAlpha = 1;
        ctx.globalCompositeOperation = 'source-over';
      }

      awake = moving || ringAge < 900 || px > -1e4;
    };

    const loop = (now: number) => {
      raf = 0;
      if (!visible) return;
      draw(now);
      if (awake) raf = window.requestAnimationFrame(loop);
    };

    const wake = () => {
      awake = true;
      if (!raf && visible) raf = window.requestAnimationFrame(loop);
    };

    const toLocal = (e: PointerEvent): [number, number] => {
      const b = canvas.getBoundingClientRect();
      return [e.clientX - b.left, e.clientY - b.top];
    };

    const onMove = (e: PointerEvent) => {
      if (!opts.interactive) return;
      const p = toLocal(e);
      px = p[0];
      py = p[1];
      wake();
    };

    const onLeave = () => {
      px = -1e5;
      py = -1e5;
      wake();
    };

    const onDown = (e: PointerEvent) => {
      if (!opts.interactive || reduced) return;
      if ((e.target as HTMLElement | null)?.closest('a,button')) return;
      const p = toLocal(e);
      ring = { x: p[0], y: p[1], t: performance.now() };
      wake();
    };

    const themeObserver = new MutationObserver(() => {
      palette = getPalette();
      draw(performance.now());
      wake();
    });

    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class']
    });

    layout();
    draw(performance.now());
    wake();

    root.addEventListener('pointermove', onMove);
    root.addEventListener('pointerleave', onLeave);
    root.addEventListener('pointerdown', onDown);

    const ro = new ResizeObserver(() => {
      layout();
      wake();
    });
    ro.observe(root);

    const io = new IntersectionObserver((entries) => {
      visible = entries[0] ? entries[0].isIntersecting : true;
      if (visible) wake();
    });
    io.observe(root);

    let active = true;
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        if (!active) return;
        layout();
        wake();
      });
    }

    return () => {
      active = false;
      window.cancelAnimationFrame(raf);
      themeObserver.disconnect();
      ro.disconnect();
      io.disconnect();
      root.removeEventListener('pointermove', onMove);
      root.removeEventListener('pointerleave', onLeave);
      root.removeEventListener('pointerdown', onDown);
    };
  }, []);

  const linkClass =
    'inline-block text-inherit no-underline opacity-75 hover:opacity-100 bg-gradient-to-r from-current to-current bg-[length:0%_1px] hover:bg-[length:100%_1px] bg-no-repeat bg-left-bottom transition-[opacity,background-size] duration-300 focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-[3px] focus-visible:outline-current';

  return (
    <footer
      ref={rootRef}
      className="relative z-10 w-full h-[500px] sm:h-[560px] overflow-hidden isolate bg-[#f5f5f7] text-[#141414] dark:bg-[#0c0c0b] dark:text-[#e9e4da] border-t border-black/10 dark:border-white/10 antialiased select-none"
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="absolute inset-0 w-full h-full block max-w-none"
      />
      <span className="sr-only">namss</span>

      {/* Top Editorial Navigation Grid */}
      <div className="relative z-10 grid grid-cols-2 md:grid-cols-[minmax(0,1.25fr)_repeat(3,minmax(0,1fr))] gap-x-6 gap-y-5 px-[clamp(20px,3.4vw,44px)] pt-[clamp(24px,3.4vw,42px)] font-mono text-[10.5px] tracking-[0.18em] uppercase leading-[1.75]">
        <div className="col-span-2 md:col-span-1">
          <strong className="block font-medium">{personalInfo.displayName}</strong>
          <span className="opacity-45">
            ©2026 · {personalInfo.location}
          </span>
        </div>

        <nav aria-label="Explore">
          <h3 className="m-0 font-medium opacity-40">Explore</h3>
          <ul className="list-none m-0 p-0">
            <li>
              <a href="#hero" className={linkClass}>
                Home
              </a>
            </li>
            <li>
              <a href="#about" className={linkClass}>
                About
              </a>
            </li>
            <li>
              <a href="#works" className={linkClass}>
                Works
              </a>
            </li>
          </ul>
        </nav>

        <nav aria-label="Background">
          <h3 className="m-0 font-medium opacity-40">Background</h3>
          <ul className="list-none m-0 p-0">
            <li>
              <a href="#expertise" className={linkClass}>
                Expertise
              </a>
            </li>
            <li>
              <a href="#journey" className={linkClass}>
                Journey
              </a>
            </li>
            <li>
              <a href="#education" className={linkClass}>
                Education
              </a>
            </li>
          </ul>
        </nav>

        <nav aria-label="Contact" className="col-span-2 md:col-span-1">
          <h3 className="m-0 font-medium opacity-40">Contact</h3>
          <ul className="list-none m-0 p-0">
            {contactLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  target={link.isExternal ? '_blank' : undefined}
                  rel={link.isExternal ? 'noopener noreferrer' : undefined}
                  className={linkClass}
                >
                  {link.label === 'Email' ? 'anamullah.dev@gmail.com' : link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {/* Hairline Rule & Back to Top */}
      <div className="relative z-10 flex justify-end items-center gap-4 mx-[clamp(20px,3.4vw,44px)] mt-[clamp(18px,2.6vw,30px)] pt-3 border-t border-black/15 dark:border-[#e9e4da]/15 font-mono text-[10.5px] tracking-[0.18em] uppercase">
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className={`bg-transparent border-0 p-0 cursor-pointer font-mono text-[10.5px] tracking-[0.18em] uppercase ${linkClass}`}
        >
          Back to top ↑
        </button>
      </div>
    </footer>
  );
};
