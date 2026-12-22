'use client';

import * as React from 'react';
import { motion } from 'framer-motion';
import s from './Showcase.module.css';
import { ASSET, FadeUp, Lines, SheetCell } from './ShowcaseParts';

const STAGES = [
  { label: 'Design', heading: ['It starts on paper,', 'not on the cliff.'], col: 0, row: 0, caption: ['Cliff House', 'Site survey 2022'],
    text: 'Surveys, structure and permits come first. We draw the house around the rock, the wind and the view before a single stake goes in.',
    items: ['Site survey', 'Design & permits', 'Fixed price'] },
  { label: 'Structure', heading: ['We get the bones', 'right first.'], col: 1, row: 0, caption: ['Cliff House', 'Shell complete 2023'],
    text: 'Foundations anchored into the limestone, a concrete frame poured in stages and inspected at every floor.',
    items: ['Foundations', 'Concrete frame', 'Roof & shell'] },
  { label: 'Build', heading: ['From foundation', 'to final detail.'], col: 0, row: 1, caption: ['Cliff House', 'Completed 2024'],
    text: 'We manage every stage with precision and care, from site preparation and structural work to finishes that bring your home to life.',
    items: ['Structure & shell', 'Interiors & finishes', 'Final handover'] },
  { label: 'Handover', heading: ['Done means', 'signed off.'], col: 1, row: 1, caption: ['Cliff House', 'Handed over 2024'],
    text: 'Snagging closed, certificates filed, keys handed over, and a ten-year structural warranty that starts the day you move in.',
    items: ['Snagging & sign-off', 'Certificates & docs', 'Warranty & aftercare'] },
];

export default function Process() {
  const stageRefs = React.useRef<(HTMLDivElement | null)[]>([]);
  // Photo layers: the newest wipes in over the previous one, which is dropped once covered.
  const [layers, setLayers] = React.useState([{ id: 0, stage: 0 }]);
  const current = layers[layers.length - 1].stage;

  // The active stage is the one crossing the middle of the screen. On small screens each stage box starts with a 44vh
  // gap above its text, so the line sits at 55%: the stage whose text is readable under the pinned photo.
  React.useEffect(() => {
    const small = window.matchMedia('(max-width: 820px), (orientation: portrait)').matches;
    const line = small ? 55 : 50;
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries.find((e) => e.isIntersecting);
        if (!hit) return;
        const stage = stageRefs.current.indexOf(hit.target as HTMLDivElement);
        setLayers((ls) => (ls[ls.length - 1].stage === stage ? ls : [...ls, { id: ls[ls.length - 1].id + 1, stage }]));
      },
      { rootMargin: `-${line}% 0px -${100 - line}% 0px` },
    );
    stageRefs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  const cap = STAGES[current].caption;
  return (
    <section id="process-section" data-crosshair-theme="dark" className={`${s.sec} ${s.dark} ${s.process} relative z-[35]`}>
      <div className={s.intro}>
        <h2 className={s.h2mid}>
          <Lines
            lines={[
              'A sketch becomes a home,',
              <span key="d" className={s.dim}>
                one careful <span className={s.accent}>stage at a time.</span>
              </span>,
            ]}
          />
        </h2>
        <FadeUp as="p" className={s.lede}>
          We plan, design and build in-house, so every stage is handed to the next by the same people who will hand you
          the keys.
        </FadeUp>
      </div>

      <div className={s.proc}>
        <div>
          {STAGES.map((st, i) => (
            <div key={st.label} ref={(el) => { stageRefs.current[i] = el; }} className={s.stage}>
              <FadeUp className={s.badgeRow}>
                <b className={s.badge}>0{i + 1}</b>
                <span className={s.eyebrow}>Stage / {st.label}</span>
              </FadeUp>
              <h3>
                <Lines lines={st.heading} />
              </h3>
              <FadeUp as="p">{st.text}</FadeUp>
              <FadeUp as="ul" delay={0.2}>
                {st.items.map((it) => (
                  <li key={it}>{it}</li>
                ))}
              </FadeUp>
            </div>
          ))}
        </div>

        <div className={s.pcol}>
          <div className={s.pcard} role="img" aria-label={`${cap[0]}, ${cap[1]}`}>
            {layers.map((l, i) => (
              <motion.div
                key={l.id}
                className="absolute inset-0"
                initial={i === 0 ? false : { clipPath: 'inset(0 0 0 100%)' }}
                animate={{ clipPath: 'inset(0 0 0 0%)' }}
                transition={{ duration: 0.36, ease: [0.65, 0, 0.35, 1] }}
                onAnimationComplete={() => setLayers((ls) => ls.filter((x) => x.id >= l.id))}
              >
                <SheetCell file={ASSET.process} col={STAGES[l.stage].col} row={STAGES[l.stage].row} />
              </motion.div>
            ))}
            <div className={s.cap}>
              {cap[0]}
              <br />
              {cap[1]}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
