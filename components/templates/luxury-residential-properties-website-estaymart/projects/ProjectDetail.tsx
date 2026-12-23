'use client';

import * as React from 'react';
import Link from 'next/link';
import { AnimatePresence, motion, MotionConfig } from 'framer-motion';
import { ArrowLeft, ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import SiteNav from '../SiteNav';
import Footer from '../Footer';
import Panorama from './Panorama';
import { ConsultBand, Picture, StatusChip } from './parts';
import { PROJECTS, type Project } from './data';

export default function ProjectDetail({ project }: { project: Project }) {
  const [shot, setShot] = React.useState(0);
  const [room, setRoom] = React.useState(0);
  const n = project.images.length;
  const step = (d: number) => setShot((s) => (s + d + n) % n);
  const pano = project.panoramas[room];
  const others = PROJECTS.filter((p) => p.slug !== project.slug).slice(0, 3);

  return (
    <MotionConfig reducedMotion="user">
      <SiteNav onHome={false} active="/projects" />
      <main className="bg-[#15120f] text-[#F2EEE8]" style={{ fontFamily: 'var(--font-dm-sans), sans-serif' }}>
        <header className="mx-auto max-w-[1328px] px-4 pb-10 pt-28 md:px-12 md:pt-36 lg:px-16">
          <Link href="/projects" className="inline-flex items-center gap-2 text-[14px] text-[#F2EEE8]/70 transition-colors hover:text-[#F2EEE8]">
            <ArrowLeft size={16} aria-hidden="true" /> All projects
          </Link>
          <div className="mt-8">
            <StatusChip status={project.status} />
          </div>
          <h1 className="mt-4 text-[clamp(40px,6.4vw,88px)] font-medium leading-[1] tracking-[-0.04em]">{project.name}</h1>
          <p className="mt-5 max-w-[620px] text-[18px] leading-relaxed text-[#F2EEE8]/75">{project.summary}</p>
        </header>

        {/* Pictures */}
        <section aria-label="Pictures" className="mx-auto grid max-w-[1328px] gap-8 px-4 md:px-12 lg:grid-cols-12 lg:px-16">
          <div className="min-w-0 lg:col-span-8">
            <div className="relative aspect-[16/10] overflow-hidden rounded-[20px] bg-[#221d19]">
              <AnimatePresence initial={false}>
                <motion.div
                  key={shot}
                  className="absolute inset-0"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4 }}
                >
                  <Picture image={project.images[shot]} eager />
                </motion.div>
              </AnimatePresence>
              {n > 1 && (
                <div className="absolute inset-x-3 bottom-3 flex items-center justify-between">
                  <span className="rounded-full bg-black/55 px-3 py-1.5 text-[12px] text-white backdrop-blur-md" aria-live="polite">
                    {shot + 1} / {n}
                  </span>
                  <div className="flex gap-2">
                    <button type="button" onClick={() => step(-1)} aria-label="Previous picture" className="grid h-10 w-10 place-items-center rounded-full bg-black/55 text-white backdrop-blur-md hover:bg-black/75">
                      <ChevronLeft size={18} />
                    </button>
                    <button type="button" onClick={() => step(1)} aria-label="Next picture" className="grid h-10 w-10 place-items-center rounded-full bg-black/55 text-white backdrop-blur-md hover:bg-black/75">
                      <ChevronRight size={18} />
                    </button>
                  </div>
                </div>
              )}
            </div>
            {n > 1 && (
              <div className="mt-3 flex gap-2 overflow-x-auto pb-1 scrollbar-none">
                {project.images.map((im, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setShot(i)}
                    aria-label={`Show picture ${i + 1}: ${im.alt}`}
                    aria-pressed={i === shot}
                    className={`relative h-16 w-24 shrink-0 overflow-hidden rounded-[10px] ring-2 transition-[box-shadow,opacity] sm:h-20 sm:w-32 ${
                      i === shot ? 'ring-[#C07A58]' : 'ring-transparent opacity-60 hover:opacity-100'
                    }`}
                  >
                    <Picture image={im} />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="lg:col-span-4">
            <h2 className="text-[13px] font-semibold uppercase tracking-[0.18em] text-[#C07A58]">About the project</h2>
            <p className="mt-4 text-[17px] leading-relaxed text-[#F2EEE8]/85">{project.description}</p>
            <dl className="mt-8 divide-y divide-[#F2EEE8]/10 border-y border-[#F2EEE8]/10 text-[15px]">
              <div className="flex justify-between gap-4 py-3">
                <dt className="text-[#F2EEE8]/60">Status</dt>
                <dd>{project.status}</dd>
              </div>
              {project.facts.map((f) => (
                <div key={f.label} className="flex justify-between gap-4 py-3">
                  <dt className="text-[#F2EEE8]/60">{f.label}</dt>
                  <dd className="text-right">{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* 360 view */}
        <section aria-labelledby="view-360" className="mx-auto max-w-[1328px] px-4 py-20 md:px-12 lg:px-16">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 id="view-360" className="text-[clamp(30px,4.4vw,56px)] font-medium leading-[1.05] tracking-[-0.03em]">
              360° view
            </h2>
            {project.panoramas.length > 1 && (
              <div role="tablist" aria-label="Room" className="flex gap-2 overflow-x-auto scrollbar-none">
                {project.panoramas.map((pa, i) => (
                  <button
                    key={pa.src + i}
                    type="button"
                    role="tab"
                    aria-selected={i === room}
                    onClick={() => setRoom(i)}
                    className={`shrink-0 rounded-full px-4 py-2 text-[14px] transition-colors ${
                      i === room ? 'bg-[#F2EEE8] font-medium text-[#2A211B]' : 'border border-[#F2EEE8]/20 text-[#F2EEE8]/80 hover:border-[#F2EEE8]/50'
                    }`}
                  >
                    {pa.name}
                  </button>
                ))}
              </div>
            )}
          </div>
          <div className="relative mt-6 h-[min(72vh,660px)] min-h-[340px] overflow-hidden rounded-[20px]">
            <Panorama src={pano.src} label={`${project.name}, ${pano.name}`} />
          </div>
          {pano.sample && (
            <p className="mt-3 text-[13px] text-[#F2EEE8]/60">Sample 360 view of another building, shown until this project&apos;s own 360 view is added.</p>
          )}
        </section>

        {/* More projects */}
        <section aria-labelledby="more" className="mx-auto max-w-[1328px] px-4 pb-24 md:px-12 lg:px-16">
          <h2 id="more" className="text-[24px] font-medium tracking-[-0.02em]">
            More projects
          </h2>
          <ul className="mt-6 grid gap-6 sm:grid-cols-3">
            {others.map((o) => (
              <li key={o.slug}>
                <Link href={`/projects/${o.slug}`} className="group block">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-[16px] bg-[#221d19]">
                    <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-[1.04]">
                      <Picture image={o.images[0]} />
                    </div>
                  </div>
                  <p className="mt-3 flex items-center justify-between text-[17px] font-medium">
                    {o.name} <ArrowUpRight size={16} aria-hidden="true" className="text-[#C07A58]" />
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <ConsultBand />
      </main>
      <Footer />
    </MotionConfig>
  );
}
