'use client';

import * as React from 'react';
import s from './projects.module.css';
import { HERO_SLIDES } from './data';

/*
 * Cinematic hero for /projects.
 * - Three full-bleed slides, each with a giant gradient-faded title inside it, so the wipe reveals title and photo together.
 * - Slides change with a soft misty right-to-left wipe (a moving gradient mask + a blurred haze band on its edge),
 *   every 5.2 s or when a thumbnail is clicked. Never a plain crossfade.
 * - Drifting screen-blended clouds; scrolling lifts and swells them over the photo.
 * - A rail of round thumbnails on concentric rings; the lit one names the slide's project.
 * All per-frame work (wipe, Ken Burns, pointer parallax, scroll choreography) runs in one rAF loop that writes
 * styles to refs, and only while the hero is on screen.
 */

const CLOUD =
  'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261115_005635_6590354a-216c-40a2-9f84-93abe97dc7b1.png&w=2400&q=85';
const RAIL = [2, 1, 0]; // slide shown by each thumbnail, top to bottom
const WIPE_MS = 1250;
const AUTO_MS = 5200;
const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

type Box = { top: number; left: number; size: number };

/** Thumbnail column at x = 85.5% of the width; the lit thumbnail swells in place and the others shrink. */
function railLayout(vw: number, h: number, active: number) {
  const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
  const A = clamp(vw * 0.113, 96, 190);
  const B = clamp(vw * 0.054, 46, 92);
  const G = Math.max(8, vw * 0.009);
  const cx = vw * 0.855;
  let y = 74 + h * 0.085;
  const boxes: Record<number, Box> = {};
  for (const i of RAIL) {
    const size = i === active ? A : B;
    boxes[i] = { top: y, left: cx - size / 2, size };
    y += size + G;
  }
  const a = boxes[active];
  return { boxes, A, cy: a.top + A / 2, cx, aLeft: a.left, vw };
}

export default function ProjectsHero({ onOpen, children }: { onOpen: (slug: string) => void; children?: React.ReactNode }) {
  const heroRef = React.useRef<HTMLElement>(null);
  const stackRef = React.useRef<HTMLDivElement>(null);
  const slideRefs = React.useRef<(HTMLDivElement | null)[]>([]);
  const photoRefs = React.useRef<(HTMLDivElement | null)[]>([]);
  const mistRef = React.useRef<HTMLDivElement>(null);
  const bankRef = React.useRef<HTMLDivElement>(null);
  const topRef = React.useRef<HTMLDivElement>(null);
  const railRef = React.useRef<HTMLDivElement>(null);

  const [active, setActive] = React.useState(0);
  const [ready, setReady] = React.useState(false);
  const [capOn, setCapOn] = React.useState(false);
  const [size, setSize] = React.useState({ vw: 1440, h: 900 });

  // Imperative state shared by the wipe and the frame loop.
  const ctl = React.useRef({
    cur: 0,
    wipe: null as null | { from: number; to: number; t0: number },
    kb0: 0,
    px: 0,
    py: 0,
    tx: 0,
    ty: 0,
    reduce: false,
    visible: true,
    autoT: 0 as ReturnType<typeof setTimeout> | 0,
    capT: 0 as ReturnType<typeof setTimeout> | 0,
    go: (next: number) => void next,
  });

  // Measure; re-measure on resize.
  React.useEffect(() => {
    const measure = () => setSize({ vw: document.documentElement.clientWidth, h: heroRef.current?.clientHeight ?? innerHeight });
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);

  // Intro, frame loop, pointer, visibility.
  React.useEffect(() => {
    const c = ctl.current;
    c.reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const schedule = () => {
      clearTimeout(c.autoT);
      if (c.reduce) return;
      c.autoT = setTimeout(function tick() {
        // Wait while the hero is off screen or the tab is hidden.
        if (!c.visible || document.hidden || c.wipe) {
          c.autoT = setTimeout(tick, 1000);
          return;
        }
        c.go((c.cur + 1) % HERO_SLIDES.length);
      }, AUTO_MS);
    };
    c.go = (next: number) => {
      if (c.wipe || next === c.cur) return;
      const from = c.cur;
      c.cur = next;
      setActive(next);
      setCapOn(false);
      clearTimeout(c.capT);
      c.capT = setTimeout(() => setCapOn(true), 650);
      const inc = slideRefs.current[next]!;
      const out = slideRefs.current[from]!;
      inc.style.visibility = 'visible';
      inc.style.zIndex = '3';
      out.style.zIndex = '2';
      if (c.reduce) {
        out.style.visibility = 'hidden';
        inc.style.zIndex = '2';
        schedule();
        return;
      }
      inc.style.setProperty('-webkit-mask-image', 'linear-gradient(to left, transparent 0%, transparent 100%)');
      inc.style.setProperty('mask-image', 'linear-gradient(to left, transparent 0%, transparent 100%)');
      c.wipe = { from, to: next, t0: performance.now() };
    };
    const t1 = setTimeout(() => setReady(true), 250);
    const t2 = setTimeout(() => setCapOn(true), 1150);
    c.kb0 = performance.now();
    schedule();

    const onPointer = (e: PointerEvent) => {
      c.tx = (e.clientX / innerWidth) * 2 - 1;
      c.ty = (e.clientY / innerHeight) * 2 - 1;
    };
    window.addEventListener('pointermove', onPointer, { passive: true });

    let raf = 0;
    const frame = (now: number) => {
      raf = 0;
      const vh = innerHeight;
      const y = Math.min(scrollY, heroRef.current?.clientHeight ?? vh);
      const motion = !c.reduce;

      // Scroll choreography: the photo lags, the clouds rise and swell, the rail sinks and fades.
      if (stackRef.current) stackRef.current.style.transform = motion ? `translate3d(0, ${0.42 * y}px, 0)` : '';
      if (bankRef.current) bankRef.current.style.transform = motion ? `translate3d(0, ${-0.38 * y}px, 0) scale(${1 + (0.35 * y) / vh})` : '';
      if (topRef.current) {
        topRef.current.style.opacity = String(Math.min(1, y / (0.45 * vh)));
        topRef.current.style.transform = `translate3d(0, ${motion ? -0.15 * y : 0}px, 0) scaleY(-1)`;
      }
      if (railRef.current) {
        railRef.current.style.transform = motion ? `translate3d(0, ${0.2 * y}px, 0)` : '';
        railRef.current.style.opacity = String(Math.max(0, 1 - y / (0.5 * vh)));
      }

      // Pointer parallax, smoothed.
      c.px += (c.tx - c.px) * 0.06;
      c.py += (c.ty - c.py) * 0.06;

      const w = c.wipe;
      if (w) {
        const t = Math.min(1, (now - w.t0) / WIPE_MS);
        const p = easeInOutCubic(t);
        const e = p * 135;
        const inc = slideRefs.current[w.to]!;
        const mask = `linear-gradient(to left, #000 ${e - 35}%, rgba(0,0,0,.6) ${e - 17.5}%, transparent ${e}%)`;
        inc.style.setProperty('-webkit-mask-image', mask);
        inc.style.setProperty('mask-image', mask);
        photoRefs.current[w.to]!.style.transform = `translateX(${2 * (1 - p)}%) scale(${1.12 - 0.08 * p})`;
        photoRefs.current[w.from]!.style.transform = `translateX(${-2 * p}%) scale(${1.04 + 0.05 * p})`;
        if (mistRef.current) {
          mistRef.current.style.left = `${100 - (e - 17.5)}%`;
          mistRef.current.style.opacity = String(0.95 * Math.sin(Math.PI * t));
        }
        if (t >= 1) {
          inc.style.removeProperty('-webkit-mask-image');
          inc.style.removeProperty('mask-image');
          inc.style.zIndex = '2';
          const out = slideRefs.current[w.from]!;
          out.style.visibility = 'hidden';
          out.style.zIndex = '1';
          if (mistRef.current) mistRef.current.style.opacity = '0';
          c.wipe = null;
          c.kb0 = now;
          schedule();
        }
      } else if (motion) {
        // Very slow Ken Burns on the live photo, plus a small pointer parallax.
        const el = photoRefs.current[c.cur];
        const k = 1.04 + Math.min(12, (now - c.kb0) / 1000) * 0.0035;
        if (el) el.style.transform = `translate(${c.px * 0.6}%, ${c.py * 0.5}%) scale(${k})`;
      }
      if (c.visible) raf = requestAnimationFrame(frame);
    };
    const io = new IntersectionObserver(([e]) => {
      c.visible = e.isIntersecting;
      if (c.visible && !raf) raf = requestAnimationFrame(frame);
    });
    io.observe(heroRef.current!);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(c.autoT);
      clearTimeout(c.capT);
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener('pointermove', onPointer);
    };
  }, []);

  const L = railLayout(size.vw, size.h, active);
  const connW = Math.max(40, size.vw * 0.047);
  const connRight = L.aLeft - size.vw * 0.008;
  const ringIn = L.A + size.vw * 0.1;
  const ringOut = L.A + size.vw * 0.216;
  const slide = HERO_SLIDES[active];
  let wordN = 0;

  return (
    <section ref={heroRef} className={`${s.hero} ${ready ? s.ready : ''} ${capOn ? s.capOn : ''}`} aria-label="Featured projects">
      <h1 className="sr-only">Projects by Rudra Design</h1>
      <div ref={stackRef} className={s.stack}>
        {HERO_SLIDES.map((sl, i) => (
          <div
            key={sl.slug}
            ref={(el) => {
              slideRefs.current[i] = el;
            }}
            className={s.slide}
            style={{ zIndex: i === 0 ? 2 : 1, visibility: i === 0 ? 'visible' : 'hidden' }}
            aria-hidden={i !== active}
          >
            <div
              ref={(el) => {
                photoRefs.current[i] = el;
              }}
              className={s.photo}
              style={{ backgroundImage: `url(${sl.photo})`, backgroundPosition: sl.position }}
            />
            <div className={s.tint} />
            <p
              className={s.title}
              aria-hidden="true"
              style={
                {
                  fontSize: `var(--fs, ${sl.size}vw)`,
                  left: `${sl.left}vw`,
                  top: `calc(74px + ${sl.topVh}vh)`,
                  lineHeight: sl.title.length > 1 ? 0.95 : 0.9,
                } as React.CSSProperties
              }
            >
              {sl.title.map((line) => (
                <span key={line} className={s.line}>
                  {line.split(' ').map((word, wi) => (
                    <React.Fragment key={wi}>
                      {wi > 0 && ' '}
                      <span className={s.mask}>
                        <span className={s.word} style={{ transitionDelay: `${(i === 0 ? wordN++ : 0) * 90}ms` }}>
                          {word}
                        </span>
                      </span>
                    </React.Fragment>
                  ))}
                </span>
              ))}
            </p>
          </div>
        ))}
      </div>

      <div ref={mistRef} className={s.mist} />

      <div ref={topRef} className={s.topCloud} style={{ backgroundImage: `url(${CLOUD})` }} />
      <div ref={bankRef} className={s.bank}>
        <div className={`${s.cloud} ${s.cloudBack}`} style={{ backgroundImage: `url(${CLOUD})` }} />
        <div className={`${s.cloud} ${s.cloudFront}`} style={{ backgroundImage: `url(${CLOUD})` }} />
      </div>
      <div className={s.fade} />

      {/* Right rail: thumbnails on concentric rings, connector and caption */}
      <div ref={railRef} className={s.rail}>
        {[ringOut, ringIn].map((d, i) => (
          <span key={i} className={s.ring} style={{ width: d, height: d, left: L.cx - d / 2, top: L.cy - d / 2 }} />
        ))}
        <span className={s.connector} style={{ width: connW, left: connRight - connW, top: L.cy - 1.5 }} />
        <div className={s.caption} style={{ left: connRight - connW - 16, top: L.cy }}>
          <span className={s.bar} style={{ height: Math.max(84, size.vw * 0.065) }} />
          <div className={s.capText} key={active}>
            <h3>{slide.caption[0]}</h3>
            <p>{slide.caption[1]}</p>
            <button type="button" onClick={() => onOpen(slide.slug)}>
              View project →
            </button>
          </div>
        </div>
        {RAIL.map((i, order) => {
          const b = L.boxes[i];
          const sl = HERO_SLIDES[i];
          return (
            <button
              key={sl.slug}
              type="button"
              className={s.thumb}
              aria-label={i === active ? `${sl.caption[0]} (showing). Open project` : `Show ${sl.caption[0]}`}
              aria-pressed={i === active}
              onClick={() => (i === active ? onOpen(sl.slug) : ctl.current.go(i))}
              style={
                {
                  width: b.size,
                  height: b.size,
                  left: b.left,
                  top: b.top,
                  backgroundImage: `url(${sl.thumb})`,
                  '--d': `${0.35 + order * 0.14}s`,
                } as React.CSSProperties
              }
            >
              {i === active && <span className={s.halo} />}
            </button>
          );
        })}
      </div>

      {children}
    </section>
  );
}
