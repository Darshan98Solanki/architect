'use client';

import * as React from 'react';
import { motion } from 'framer-motion';
import s from './Showcase.module.css';

// Assets from the "Cliff House Build" spec, served through the Higgsfield image proxy.
const CDN = 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/';
export const ASSET = {
  plate: 'hf_20261211_091429_cd32b187-b886-487e-a3bd-445c4f4c09cf.png', // sketch, first frame of the build clip
  gallery: 'hf_20261211_091400_d96c2f2d-88e6-4e09-8dca-34af356060e3.png', // 2x2 sheet of finished villas
  process: 'hf_20261211_091403_907c1310-d2e2-4d83-9f67-623cd096170e.png', // 2x2 sheet, cliff house at four moments
};
export const BUILD_CLIP = CDN + 'hf_20261211_103652_486a9bb0-be56-46eb-802b-06dc5a156977.mp4';
export const img = (file: string, w: number) =>
  `https://images.higgs.ai/?default=1&output=webp&url=${encodeURIComponent(CDN + file)}&w=${w}&q=85`;

const EASE = [0.2, 0.8, 0.2, 1] as const;

/** One cell of a 2x2 sheet, cover-cropped (CSS container units do the maths). Fills its positioned parent. */
export function SheetCell({ file, col, row }: { file: string; col: number; row: number }) {
  return (
    <div className={s.cellBox}>
      <div
        className={s.cellImg}
        style={{ backgroundImage: `url(${img(file, 1600)})`, '--c': col, '--r': row } as React.CSSProperties}
      />
    </div>
  );
}

/** Lines that slide up out of a mask once, when scrolled into view. */
export function Lines({ lines, className }: { lines: React.ReactNode[]; className?: string }) {
  return (
    <>
      {lines.map((line, i) => (
        // Observe the mask, not the line: the hidden line is clipped away, so it would never count as in view.
        <motion.span
          key={i}
          className={`${s.ln} ${className ?? ''}`}
          initial="hide"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
        >
          <motion.span
            variants={{ hide: { y: '105%' }, show: { y: 0 } }}
            transition={{ duration: 0.9, ease: EASE, delay: i * 0.05 }}
          >
            {line}
          </motion.span>
        </motion.span>
      ))}
    </>
  );
}

/** Fades and lifts in once, when scrolled into view. */
export function FadeUp({
  children,
  delay = 0.1,
  className,
  as = 'div',
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  as?: 'div' | 'p' | 'ul';
}) {
  const M = motion[as];
  return (
    <M
      className={className}
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.45, ease: EASE, delay }}
    >
      {children}
    </M>
  );
}
