'use client';

import * as React from 'react';
import { cubicBezier, interpolate, useMotionValueEvent, useScroll } from 'framer-motion';

/*
 * Scroll-driven intro: "RUDRA | DESIGN" on white with a hairline between the words. Scrolling opens the line into a
 * slit, a circle, then a pill (a window onto the hero), which then grows to fill the screen.
 * The hero (children) is clipped to the pill. Pointer/scroll work writes styles directly: no React state per frame.
 */

const E1 = cubicBezier(0.5, 0, 0.3, 1);
const E2 = cubicBezier(0.45, 0, 0.3, 1);
const E3 = cubicBezier(0.4, 0, 0.2, 1);
const linear = (x: number) => x;
const OPEN_END = 0.6; // share of the scroll used to open the pill; the rest grows it to full screen

// Phase A keyframes (t = 0..1), from the reference reveal
const T = [0, 0.14, 0.3, 0.58, 1];
const pillWidth = interpolate(T, [0.012, 0.012, 0.16, 1.81, 3.62], { ease: [linear, E1, E2, E3] }); // x font size
const phoneHeight = interpolate(T, [0, 0, 0.1, 0.55, 1], { ease: [linear, E1, E2, E3] }); // x final height
// Hairline grows from the middle out; it starts part-drawn so the first screen already shows it as a cue to scroll.
const lineDraw = interpolate([0, 0.14], [0.35, 1], { ease: E1, clamp: true });
const lineFade = interpolate([0.14, 0.3], [1, 0], { clamp: true });
// Two words, not one: wider than the reference's 0.026 em so RUDRA and DESIGN never read as one word.
const gapDesktop = interpolate([0, 0.14, 0.58, 1], [0.12, 0.12, 0.1, 0.085]);
const gapPhone = interpolate([0, 0.14, 0.58, 1], [0.08, 0.08, 0.09, 0.1]);

export default function IntroReveal({ children }: { children: React.ReactNode }) {
  const trackRef = React.useRef<HTMLDivElement>(null);
  const heroRef = React.useRef<HTMLDivElement>(null);
  const lineRef = React.useRef<HTMLDivElement>(null);
  const firstRef = React.useRef<HTMLSpanElement>(null);
  const secondRef = React.useRef<HTMLSpanElement>(null);
  const hintRef = React.useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ['start start', 'end end'] });

  const apply = React.useCallback((p: number) => {
    const hero = heroRef.current, line = lineRef.current, a = firstRef.current, b = secondRef.current;
    if (!hero || !line || !a || !b) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      hero.style.clipPath = 'none';
      return;
    }
    const vw = document.documentElement.clientWidth, vh = window.innerHeight;
    const phone = vw <= 720;
    // One type unit: the biggest size where the whole composition fits.
    a.style.fontSize = b.style.fontSize = '100px';
    const wa = a.offsetWidth / 100, wb = b.offsetWidth / 100; // word widths in em
    const fs = phone
      ? Math.min((vw - 40) / Math.max(wa, wb), vh * 0.12)
      : Math.min((vw * 0.9) / (wa + wb + 3.62 + 0.17), vh * 0.196);
    a.style.fontSize = b.style.fontSize = `${fs}px`;

    const t = Math.min(p / OPEN_END, 1);
    const u = E3(Math.max(0, (p - OPEN_END) / (1 - OPEN_END))); // phase B: pill to full screen
    let w: number, h: number, gap: number;
    if (phone) {
      const W = vw - 40, H = W / 1.85;
      w = W * lineDraw(t);
      h = Math.max(1.5, H * phoneHeight(t));
      gap = gapPhone(t) * fs;
    } else {
      w = pillWidth(t) * fs;
      h = 1.81 * fs * lineDraw(t);
      gap = gapDesktop(t) * fs;
    }
    const r0 = Math.min(w, h) / 2;
    w += (vw - w) * u;
    h += (vh - h) * u;
    const r = r0 * (1 - u);

    // Hero clipped to the pill, centred on the screen.
    const top = (vh - h) / 2, left = (vw - w) / 2;
    hero.style.clipPath =
      p >= 1 ? 'none' : `inset(${top}px ${left}px ${hero.offsetHeight - top - h}px ${left}px round ${r}px)`;
    // Grey hairline over the pill, fading as the picture appears.
    Object.assign(line.style, {
      left: `${left}px`, top: `${top}px`, width: `${w}px`, height: `${h}px`, borderRadius: `${r}px`,
      opacity: String(lineFade(t)),
    });
    // Words pushed apart by the pill, then off screen as it fills the view.
    const cx = vw / 2, cy = vh / 2;
    if (phone) {
      a.style.transform = `translate(calc(${cx}px - 50%), calc(${cy - h / 2 - gap}px - 100%))`;
      b.style.transform = `translate(calc(${cx}px - 50%), ${cy + h / 2 + gap}px)`;
    } else {
      a.style.transform = `translate(calc(${cx - w / 2 - gap}px - 100%), calc(${cy}px - 50%))`;
      b.style.transform = `translate(${cx + w / 2 + gap}px, calc(${cy}px - 50%))`;
    }
    a.style.opacity = b.style.opacity = String(1 - Math.min(1, u * 2));
    if (hintRef.current) hintRef.current.style.opacity = String(Math.max(0, 1 - p * 10));
  }, []);

  useMotionValueEvent(scrollYProgress, 'change', apply);
  React.useEffect(() => {
    const run = () => apply(scrollYProgress.get());
    run();
    document.fonts?.ready.then(run); // word widths change once the font arrives
    window.addEventListener('resize', run);
    return () => window.removeEventListener('resize', run);
  }, [apply, scrollYProgress]);

  const word = 'absolute left-0 top-0 whitespace-nowrap font-bold text-[#1d1d1d] leading-[0.8] tracking-[-0.045em] select-none';
  return (
    <div ref={trackRef} className="relative h-[260svh] motion-reduce:h-auto">
      <div className="sticky top-0 bg-white">
        {/* Hidden until the first layout pass, so the hero never flashes unclipped */}
        <div ref={heroRef} style={{ clipPath: 'inset(50% 50%)' }} className="motion-reduce:![clip-path:none]">
          {children}
        </div>
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-svh overflow-hidden pointer-events-none motion-reduce:hidden">
          <div ref={lineRef} className="absolute bg-[#b9b9b9]" style={{ opacity: 0 }} />
          <span ref={firstRef} className={word} style={{ opacity: 0 }}>RUDRA</span>
          <span ref={secondRef} className={word} style={{ opacity: 0 }}>DESIGN</span>
          <div
            ref={hintRef}
            className="absolute bottom-8 left-1/2 -translate-x-1/2 text-[12px] uppercase tracking-[0.3em] text-[#3a3a3a]"
          >
            Scroll
          </div>
        </div>
      </div>
    </div>
  );
}
