'use client';

import * as React from 'react';
import { useInView, useMotionValueEvent, useScroll } from 'framer-motion';
import s from './Showcase.module.css';
import { ASSET, SheetCell } from './ShowcaseParts';

// Placeholder projects and values: replace with real work.
const PROJECTS = [
  { title: ['Cliff', 'House'], value: 2140000, col: 0, row: 0,
    text: 'A modern coastal villa with panoramic sea views, natural textures and seamless indoor-outdoor living on a dramatic clifftop site.' },
  { title: ['Sun', 'Terrace'], value: 3480000, col: 1, row: 0,
    text: 'A low limestone house stepping down the headland, built around an infinity pool that faces the evening sun.' },
  { title: ['Olive', 'Steps'], value: 1760000, col: 0, row: 1,
    text: 'Two stacked whitewashed floors with deep shaded balconies, set among old olive trees and dry-stone terraces.' },
  { title: ['Cypress', 'Court'], value: 1290000, col: 1, row: 1,
    text: 'A quiet courtyard villa with blue-grey shutters and hand-laid stone walls, restored and extended for a family.' },
];
const money = (v: number) => '$' + v.toLocaleString('en-US');
const GLYPHS = '!<>-_\\/[]{}=+*^?#ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const SMALL = '(max-width: 820px), (orientation: portrait)';

/** Animate el's text over ms; frame(k) returns the nodes to show at progress k (0..1). Returns a cancel function. */
function play(el: HTMLElement, ms: number, frame: (k: number) => Node[]) {
  const start = performance.now();
  let raf = 0;
  const tick = (now: number) => {
    const k = Math.min(1, (now - start) / ms);
    el.replaceChildren(...frame(k));
    if (k < 1) raf = requestAnimationFrame(tick);
  };
  tick(start);
  return () => cancelAnimationFrame(raf);
}
const rand = (str: string) => str[Math.floor(Math.random() * str.length)];

// Title glitch: characters resolve left to right; unresolved ones are faint random glyphs.
function scrambleTitle(el: HTMLElement, lines: string[]) {
  const total = lines.join('').length;
  return play(el, 340, (k) => {
    let n = 0;
    el.style.textShadow = k < 1 ? `${(1 - k) * 3}px 0 rgba(242,238,232,.35)` : '';
    return lines.flatMap((line, li) => {
      const nodes: Node[] = [...line].map((ch) => {
        if (n++ / total < k * 1.15 - 0.1) return document.createTextNode(ch);
        const sp = document.createElement('span');
        sp.textContent = rand(GLYPHS);
        sp.style.opacity = '.55';
        return sp;
      });
      return li ? [document.createElement('br'), ...nodes] : nodes;
    });
  });
}
// Value count: digit i shows random digits until i/12 < k.
function countValue(el: HTMLElement, text: string) {
  return play(el, 1000, (k) => {
    let i = 0;
    return [document.createTextNode([...text].map((ch) => (/\d/.test(ch) && i++ / 12 >= k ? rand('0123456789') : ch)).join(''))];
  });
}

export default function Projects() {
  const secRef = React.useRef<HTMLElement>(null);
  const slides = React.useRef<(HTMLDivElement | null)[]>([]);
  const cards = React.useRef<(HTMLDivElement | null)[]>([]);
  const texts = React.useRef<(HTMLDivElement | null)[]>([]);
  const titles = React.useRef<(HTMLSpanElement | null)[]>([]);
  const values = React.useRef<(HTMLSpanElement | null)[]>([]);
  const progRef = React.useRef<HTMLElement>(null);
  const activeRef = React.useRef(-1);
  const [active, setActive] = React.useState(0);
  const inView = useInView(secRef, { amount: 0.3 });
  const { scrollYProgress } = useScroll({ target: secRef, offset: ['start start', 'end end'] });

  // Slides travel left; each card turns like a page as it leaves (style writes only, no React state per frame).
  const apply = React.useCallback((p: number) => {
    const vw = document.documentElement.clientWidth;
    const pitch = window.matchMedia(SMALL).matches ? vw : vw * 0.8;
    const x = -p * pitch * 3;
    PROJECTS.forEach((_, i) => {
      const slide = slides.current[i], card = cards.current[i], txt = texts.current[i];
      if (!slide || !card || !txt) return;
      const sx = i * pitch + x;
      slide.style.transform = `translate3d(${sx}px,0,0)`;
      const d = sx / vw; // card centre relative to its rest position, in screen widths
      const rot = clamp(d < 0 ? d * 120 : d * 70, -62, 32);
      card.style.transformOrigin = d < 0 ? '100% 50%' : '0% 50%';
      card.style.transform = `perspective(${vw * 0.9}px) rotateY(${rot}deg)`;
      txt.style.opacity = String(clamp(1 - Math.abs(sx / pitch) * 1.1, 0.12, 1));
    });
    if (progRef.current) progRef.current.style.transform = `scaleX(${p})`;
    const a = Math.round(p * 3);
    if (a !== activeRef.current) {
      activeRef.current = a;
      setActive(a);
    }
  }, []);
  useMotionValueEvent(scrollYProgress, 'change', apply);
  React.useEffect(() => {
    const run = () => apply(scrollYProgress.get());
    run();
    window.addEventListener('resize', run);
    return () => window.removeEventListener('resize', run);
  }, [apply, scrollYProgress]);

  // Fill titles/values once, then replay the glitch + count on the active slide whenever it changes in view.
  React.useEffect(() => {
    PROJECTS.forEach((p, i) => {
      const t = titles.current[i], v = values.current[i];
      if (t && !t.childNodes.length) t.replaceChildren(p.title[0], document.createElement('br'), p.title[1]);
      if (v && !v.childNodes.length) v.textContent = money(p.value);
    });
  }, []);
  React.useEffect(() => {
    const t = titles.current[active], v = values.current[active];
    if (!inView || !t || !v || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const stops = [scrambleTitle(t, PROJECTS[active].title), countValue(v, money(PROJECTS[active].value))];
    return () => stops.forEach((stop) => stop());
  }, [active, inView]);

  const go = (i: number) => {
    const sec = secRef.current;
    if (!sec) return;
    const top = sec.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + (clamp(i, 0, 3) / 3) * (sec.offsetHeight - window.innerHeight), behavior: 'smooth' });
  };

  return (
    <section
      ref={secRef}
      id="projects-section"
      data-crosshair-theme="dark"
      className={`${s.sec} ${s.dark} ${s.gallery} z-[25]`}
    >
      <div className={s.gstick}>
        <div className={`${s.gtitle} ${s.eyebrow}`}>Selected projects</div>
        {PROJECTS.map((p, i) => (
          <div key={p.title.join(' ')} ref={(el) => { slides.current[i] = el; }} className={s.slide}>
            <div ref={(el) => { texts.current[i] = el; }} className={s.txt}>
              <div className={s.eyebrow}>Project 0{i + 1} / 04</div>
              <h3>
                <span className="sr-only">{p.title.join(' ')}</span>
                <span aria-hidden="true" ref={(el) => { titles.current[i] = el; }} />
              </h3>
              <hr />
              <div className={s.eyebrow}>Project value</div>
              <div className={s.val}>
                <span className="sr-only">{money(p.value)}</span>
                <span aria-hidden="true" ref={(el) => { values.current[i] = el; }} />
              </div>
              <p>{p.text}</p>
              <a href="#contact-section" className={s.more}>Start a project like this →</a>
            </div>
            <div ref={(el) => { cards.current[i] = el; }} className={s.card} role="img" aria-label={`${p.title.join(' ')} photo`}>
              <SheetCell file={ASSET.gallery} col={p.col} row={p.row} />
            </div>
          </div>
        ))}
        <button type="button" aria-label="Previous project" onClick={() => go(active - 1)} className={s.arrow} style={{ left: '2vw' }}>
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M12.5 4 6.5 10l6 6" /></svg>
        </button>
        <button type="button" aria-label="Next project" onClick={() => go(active + 1)} className={s.arrow} style={{ right: '2vw' }}>
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M7.5 4l6 6-6 6" /></svg>
        </button>
        <div className={s.prog}><i ref={progRef} /></div>
      </div>
    </section>
  );
}
