'use client';

import * as React from 'react';
import s from './Showcase.module.css';
import { FadeUp, Lines } from './ShowcaseParts';

// Placeholder figures: replace with the studio's real numbers.
const STATS = [
  ['$24M+', 'Value delivered'],
  ['140+', 'Homes completed'],
  ['22 yrs', 'In practice'],
  ['98%', 'On-time handover'],
];

export default function Proof() {
  return (
    <section id="proof-section" data-crosshair-theme="dark" className={`${s.sec} ${s.dark} ${s.proof} relative`}>
      <div className={s.top}>
        <h2 className={s.h2big}>
          <Lines
            lines={[
              'Designed, built,',
              <span key="t" className={s.dim}>
                and standing <span className={s.accent}>today.</span>
              </span>,
            ]}
          />
        </h2>
        <FadeUp as="p" className={s.lede}>
          A cross-section of recent Rudra Design work on the coast: private villas, terraced retreats and careful
          restorations. Every figure is the contract value as signed.
        </FadeUp>
      </div>
      <div className={s.stats}>
        {STATS.map(([value, label], k) => (
          <FadeUp key={label} className={s.stat} delay={k * 0.08 + 0.15}>
            <b>{value}</b>
            <span>{label}</span>
          </FadeUp>
        ))}
      </div>
    </section>
  );
}
