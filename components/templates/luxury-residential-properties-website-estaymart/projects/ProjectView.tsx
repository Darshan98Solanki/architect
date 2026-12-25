'use client';

import * as React from 'react';
import {
  BedDouble, BookOpen, BrickWall, Building2, ChevronRight, DoorOpen, Flame, Heart, House, Lamp, Layers, Leaf, Minus,
  Mountain, Plus, Rotate3d, Sofa, Sun, Sunset, Trees, Waves, WavesLadder, Wind,
} from 'lucide-react';
import s from './projects.module.css';
import Panorama from './Panorama';
import { Picture, ProjectCard } from './parts';
import { shortDate, type Plan } from './Planner';
import { PROJECTS, type FeatureIcon, type Project } from './data';

const ICONS: Record<FeatureIcon, React.ComponentType<{ size?: number; strokeWidth?: number; 'aria-hidden'?: boolean }>> = {
  mountain: Mountain, waves: Waves, wall: BrickWall, sun: Sun, pool: WavesLadder, stairs: Layers, sunset: Sunset,
  roof: House, door: DoorOpen, leaf: Leaf, flame: Flame, bed: BedDouble, wind: Wind, trees: Trees, building: Building2,
  lamp: Lamp, book: BookOpen, sofa: Sofa,
};

// Detail blocks rise in one after another once the view opens.
const rise = (i: number): React.CSSProperties => ({ animationDelay: `${250 + i * 70}ms` });

/** The project detail view shown in the overlay on /projects (and at /projects/[slug]). */
export default function ProjectView({
  project,
  mainRef,
  landed,
  plan,
  setPlan,
  onHome,
  onOpen,
  onBook,
  saved,
  onSave,
}: {
  project: Project;
  mainRef: React.RefObject<HTMLDivElement | null>;
  landed: boolean;
  plan: Plan;
  setPlan: (p: Plan) => void;
  onHome: () => void;
  onOpen: (slug: string, from: HTMLElement | null) => void;
  onBook: () => void;
  saved: Set<string>;
  onSave: (slug: string) => void;
}) {
  const [shot, setShot] = React.useState(0);
  const [room, setRoom] = React.useState(0);
  const tourRef = React.useRef<HTMLElement>(null);
  const thumbs = project.images.map((im, i) => ({ im, i })).filter((t) => t.i !== shot);
  const extra = thumbs.length - 3;
  const pano = project.panoramas[room];
  const others = PROJECTS.filter((p) => p.slug !== project.slug).slice(0, 4);
  const isSaved = saved.has(project.slug);

  return (
    <div className="mx-auto w-full max-w-[1340px] px-[clamp(20px,6vw,90px)] pb-24 pt-[104px]">
      <nav aria-label="Breadcrumb" className={`${s.rise} flex flex-wrap items-center gap-1.5 text-[12.5px]`} style={rise(0)}>
        <button type="button" onClick={onHome} className="hover:underline">
          Home
        </button>
        <ChevronRight size={12} aria-hidden="true" />
        <button type="button" onClick={onHome} className="hover:underline">
          Projects
        </button>
        <ChevronRight size={12} aria-hidden="true" />
        <span className="text-[#7a6f73]" aria-current="page">
          {project.name}, {project.type}
        </span>
      </nav>

      <div className="mt-6 grid gap-[clamp(24px,4vw,56px)] min-[1001px]:grid-cols-[1.18fr_1fr]">
        {/* Left: main picture and three thumbnails */}
        <div className="min-w-0">
          <div
            ref={mainRef}
            className="relative aspect-[512/445] overflow-hidden rounded-[10px] bg-[#e9c9b6]"
            style={{ visibility: landed ? 'visible' : 'hidden' }}
          >
            <Picture image={project.images[shot]} eager />
            <span className="absolute left-3 top-3 rounded-md bg-white/85 px-2.5 py-1 text-[11.5px] font-semibold backdrop-blur-md">
              {project.status}
            </span>
            <button
              type="button"
              onClick={() => onSave(project.slug)}
              aria-pressed={isSaved}
              aria-label={isSaved ? `Remove ${project.name} from saved` : `Save ${project.name}`}
              className={`${s.heart} ${isSaved ? s.heartOn : ''}`}
              style={{ top: 12, right: 12, width: 36, height: 36 }}
            >
              <Heart size={17} fill={isSaved ? 'currentColor' : 'none'} aria-hidden="true" />
            </button>
          </div>
          <div className={`${s.rise} mt-4 grid grid-cols-3 gap-4`} style={rise(1)}>
            {thumbs.slice(0, 3).map(({ im, i }, k) => (
              <button
                key={i}
                type="button"
                onClick={() => setShot(i)}
                aria-label={`Show picture: ${im.alt}`}
                className="relative aspect-square overflow-hidden rounded-[10px] bg-[#e9c9b6] transition-transform duration-500 hover:-translate-y-1"
              >
                <Picture image={im} />
                {k === 2 && extra > 0 && (
                  <span className="absolute inset-0 grid place-items-center bg-black/45 text-[22px] font-semibold text-white">
                    +{extra}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Right: about, consultation card, facts, features */}
        <div className="min-w-0">
          <h2 id="project-title" className={`${s.rise} text-[clamp(30px,3vw,40px)] font-medium leading-[1.05] tracking-[-0.03em]`} style={rise(1)}>
            {project.name}
          </h2>
          <div className={`${s.rise} mt-3 flex items-center gap-2 text-[13.5px] text-[#5c5156]`} style={rise(2)}>
            Designed by
            <span className="grid h-5 w-5 place-items-center rounded-full bg-[#1d1a1c] text-[8px] font-bold text-white" aria-hidden="true">
              RD
            </span>
            <span className="font-semibold text-[#1d1a1c]">Rudra Design</span>
          </div>

          <h3 className={`${s.rise} mt-7 text-[20px] font-medium`} style={rise(3)}>
            About {project.name}
          </h3>
          <p className={`${s.rise} mt-2 text-[15px] leading-relaxed text-[#5c5156]`} style={rise(3)}>
            {project.description}
          </p>

          <div className={`${s.rise} mt-6 rounded-[18px] bg-white p-5 shadow-[0_18px_50px_rgba(120,70,60,0.14)]`} style={rise(4)}>
            <p className="text-[22px] font-medium tracking-[-0.02em]">Plan a home like this</p>
            <div className="mt-4 grid grid-cols-2 overflow-hidden rounded-[12px] bg-[#f4f1f2] text-[13px]">
              <div className="border-r border-black/5 p-3">
                <span className="block text-[#7a6f73]">Site visit</span>
                <span className="mt-0.5 block font-semibold">
                  {plan.date ? `${shortDate(plan.date)}, ${plan.date.getFullYear()}` : 'Pick in the search bar'}
                </span>
              </div>
              <div className="p-3">
                <span className="block text-[#7a6f73]">Home type</span>
                <span className="mt-0.5 block font-semibold">{plan.homeType || project.type}</span>
              </div>
            </div>
            <div className="mt-4 flex items-center justify-between text-[14px]">
              <span className="font-medium">Bedrooms</span>
              <span className="flex items-center gap-3">
                <button
                  type="button"
                  className={s.step}
                  disabled={plan.bedrooms <= 0}
                  onClick={() => setPlan({ ...plan, bedrooms: plan.bedrooms - 1 })}
                  aria-label="Fewer bedrooms"
                >
                  <Minus size={14} />
                </button>
                <span className="w-5 text-center font-semibold" aria-live="polite">
                  {plan.bedrooms}
                </span>
                <button
                  type="button"
                  className={s.step}
                  disabled={plan.bedrooms >= 12}
                  onClick={() => setPlan({ ...plan, bedrooms: plan.bedrooms + 1 })}
                  aria-label="More bedrooms"
                >
                  <Plus size={14} />
                </button>
              </span>
            </div>
            <button
              type="button"
              onClick={onBook}
              className="mt-5 w-full rounded-full bg-[#f39419] py-3.5 text-[15px] font-semibold text-[#1d1a1c] transition-colors hover:bg-[#f7a63f]"
            >
              Book a consultation
            </button>
          </div>

          <div className={`${s.rise} mt-6 flex flex-wrap items-center justify-between gap-3 border-y border-black/10 py-4 text-[13.5px]`} style={rise(5)}>
            <span>
              <b className="font-semibold">{project.status}</b>
              <span className="text-[#7a6f73]"> · {project.images.length} pictures · {project.panoramas.length} 360° {project.panoramas.length > 1 ? 'views' : 'view'}</span>
            </span>
            <button
              type="button"
              onClick={() => tourRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
              className="inline-flex items-center gap-1.5 rounded-full border-[1.4px] border-[#1d1a1c] px-4 py-1.5 font-medium transition-colors hover:bg-[#1d1a1c] hover:text-white"
            >
              <Rotate3d size={15} aria-hidden="true" /> View in 360°
            </button>
          </div>

          <h3 className={`${s.rise} mt-6 text-[20px] font-medium`} style={rise(6)}>
            Design features
          </h3>
          <ul className={`${s.rise} mt-4 grid grid-cols-2 gap-x-4 gap-y-4 text-[13.5px] sm:grid-cols-3`} style={rise(6)}>
            {project.features.map((f) => {
              const Icon = ICONS[f.icon];
              return (
                <li key={f.label} className="flex items-center gap-2.5">
                  <Icon size={20} strokeWidth={1.4} aria-hidden={true} />
                  {f.label}
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      {/* 360 view */}
      <section ref={tourRef} aria-labelledby="view-360" className={`${s.rise} mt-20 scroll-mt-24`} style={rise(7)}>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h3 id="view-360" className="text-[clamp(26px,2.45vw,36px)] font-medium tracking-[-0.02em]">
            360° view
          </h3>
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
                    i === room ? 'bg-[#1d1a1c] text-white' : 'border-[1.4px] border-[#1d1a1c]/25 hover:border-[#1d1a1c]'
                  }`}
                >
                  {pa.name}
                </button>
              ))}
            </div>
          )}
        </div>
        <div className="relative mt-5 h-[min(68vh,620px)] min-h-[320px] overflow-hidden rounded-[14px]">
          <Panorama src={pano.src} label={`${project.name}, ${pano.name}`} />
        </div>
        {pano.sample && (
          <p className="mt-3 text-[13px] text-[#7a6f73]">Sample 360 view of another building, shown until this project&apos;s own 360 view is added.</p>
        )}
      </section>

      {/* More projects */}
      <section aria-labelledby="similar" className="mt-20">
        <h3 id="similar" className="text-[clamp(26px,2.45vw,36px)] font-medium tracking-[-0.02em]">
          More projects
        </h3>
        <div className={`${s.grid} mt-6`}>
          {others.map((o, i) => (
            <ProjectCard key={o.slug} project={o} index={i} onOpen={onOpen} saved={saved.has(o.slug)} onSave={onSave} />
          ))}
        </div>
      </section>
    </div>
  );
}
