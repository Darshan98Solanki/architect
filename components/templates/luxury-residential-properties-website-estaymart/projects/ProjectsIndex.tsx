'use client';

import * as React from 'react';
import Link from 'next/link';
import { motion, MotionConfig } from 'framer-motion';
import { ArrowUpRight, Compass, Layers, PenTool, Route } from 'lucide-react';
import SiteNav from '../SiteNav';
import Footer from '../Footer';
import Panorama from './Panorama';
import { ConsultBand, Picture, StatusChip } from './parts';
import { PROJECTS } from './data';

// ponytail: copy written from what the site already says about the studio; the studio should confirm it.
const REASONS = [
  { icon: Route, title: 'One studio, start to finish', text: 'The same team takes your home from the first sketch to handover.' },
  { icon: Layers, title: 'A clear process', text: 'Four stages: design, structure, build and handover. You always know what comes next.' },
  { icon: Compass, title: 'See it before it is built', text: 'Renders and 360° views let you walk through your home before work starts on site.' },
  { icon: PenTool, title: 'Designed for your site', text: 'Every plan starts from your land, its light and its views, not from a catalogue.' },
];

const rise = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.7, ease: [0.2, 0.8, 0.2, 1] as const },
};

export default function ProjectsIndex() {
  const [tour, setTour] = React.useState(0);
  const p = PROJECTS[tour];

  return (
    <MotionConfig reducedMotion="user">
      <SiteNav onHome={false} active="/projects" />
      <main className="bg-[#15120f] text-[#F2EEE8]" style={{ fontFamily: 'var(--font-dm-sans), sans-serif' }}>
        {/* Intro */}
        <header className="mx-auto max-w-[1328px] px-4 pb-16 pt-32 md:px-12 md:pt-40 lg:px-16">
          <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-[#C07A58]">Projects</p>
          <h1 className="mt-5 max-w-[860px] text-[clamp(40px,6.4vw,88px)] font-medium leading-[1] tracking-[-0.04em]">
            Houses, from first sketch to <span className="text-[#C07A58]">finished home.</span>
          </h1>
          <p className="mt-6 max-w-[560px] text-[18px] leading-relaxed text-[#F2EEE8]/75">
            Open a project to see its pictures and walk through it in 360°. The projects shown here are concepts.
          </p>
        </header>

        {/* Why choose us */}
        <section aria-labelledby="why-us" className="bg-[#EDE3D8] px-4 py-20 text-[#2A211B] md:px-12 lg:px-16">
          <div className="mx-auto max-w-[1200px]">
            <h2 id="why-us" className="text-[clamp(30px,4.4vw,56px)] font-medium leading-[1.05] tracking-[-0.03em]">
              Why choose us
            </h2>
            <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {REASONS.map((r, i) => (
                <motion.li key={r.title} {...rise} transition={{ ...rise.transition, delay: i * 0.08 }} className="rounded-[20px] bg-white/70 p-6">
                  <r.icon size={26} className="text-[#C07A58]" aria-hidden="true" />
                  <h3 className="mt-6 text-[20px] font-semibold tracking-[-0.02em]">{r.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-[#5f564f]">{r.text}</p>
                </motion.li>
              ))}
            </ul>
          </div>
        </section>

        {/* Project list */}
        <section aria-labelledby="all-projects" className="mx-auto max-w-[1328px] px-4 py-20 md:px-12 lg:px-16">
          <h2 id="all-projects" className="text-[clamp(30px,4.4vw,56px)] font-medium leading-[1.05] tracking-[-0.03em]">
            Selected projects
          </h2>
          <ul className="mt-12 grid gap-x-6 gap-y-12 md:grid-cols-2">
            {PROJECTS.map((pr, i) => (
              <motion.li key={pr.slug} {...rise} transition={{ ...rise.transition, delay: (i % 2) * 0.1 }}>
                <Link href={`/projects/${pr.slug}`} className="group block">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-[20px] bg-[#221d19]">
                    <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-[1.04]">
                      <Picture image={pr.images[0]} />
                    </div>
                    <div className="absolute left-4 top-4">
                      <StatusChip status={pr.status} />
                    </div>
                  </div>
                  <div className="mt-5 flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-[24px] font-medium tracking-[-0.02em]">{pr.name}</h3>
                      <p className="mt-1.5 text-[15px] leading-relaxed text-[#F2EEE8]/70">{pr.summary}</p>
                      <p className="mt-3 text-[13px] text-[#F2EEE8]/55">
                        {pr.images.length} pictures · 360° view
                      </p>
                    </div>
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-[#F2EEE8]/20 transition-colors group-hover:border-[#C07A58] group-hover:bg-[#C07A58]">
                      <ArrowUpRight size={18} aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </motion.li>
            ))}
          </ul>
        </section>

        {/* 360 walk-through: pick a project */}
        <section aria-labelledby="tour" className="mx-auto max-w-[1328px] px-4 pb-24 md:px-12 lg:px-16">
          <h2 id="tour" className="text-[clamp(30px,4.4vw,56px)] font-medium leading-[1.05] tracking-[-0.03em]">
            Walk through in 360°
          </h2>
          <div role="tablist" aria-label="Project" className="mt-8 flex gap-2 overflow-x-auto pb-2 scrollbar-none">
            {PROJECTS.map((pr, i) => (
              <button
                key={pr.slug}
                type="button"
                role="tab"
                aria-selected={i === tour}
                onClick={() => setTour(i)}
                className={`shrink-0 rounded-full px-4 py-2 text-[14px] transition-colors ${
                  i === tour ? 'bg-[#F2EEE8] text-[#2A211B] font-medium' : 'border border-[#F2EEE8]/20 text-[#F2EEE8]/80 hover:border-[#F2EEE8]/50'
                }`}
              >
                {pr.name}
              </button>
            ))}
          </div>
          <div className="relative mt-5 h-[min(70vh,640px)] min-h-[340px] overflow-hidden rounded-[20px]">
            <Panorama src={p.panoramas[0].src} label={`${p.name}, ${p.panoramas[0].name}`} />
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-[14px] text-[#F2EEE8]/70">
            <span>
              {p.name} · {p.panoramas[0].name}
              {p.panoramas[0].sample && ' · sample 360 view, not this project'}
            </span>
            <Link href={`/projects/${p.slug}`} className="font-medium text-[#F2EEE8] underline decoration-[#C07A58] underline-offset-4">
              Open {p.name}
            </Link>
          </div>
        </section>

        <ConsultBand />
      </main>
      <Footer />
    </MotionConfig>
  );
}
