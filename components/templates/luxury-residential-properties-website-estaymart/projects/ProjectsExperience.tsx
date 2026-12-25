'use client';

import * as React from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { motion, MotionConfig } from 'framer-motion';
import { Compass, Layers, PenTool, Route } from 'lucide-react';
import SiteNav from '../SiteNav';
import Footer from '../Footer';
import s from './projects.module.css';
import ProjectsHero from './ProjectsHero';
import Planner, { EMPTY_PLAN, planToContact, type Plan } from './Planner';
import ProjectView from './ProjectView';
import Panorama from './Panorama';
import { ConsultBand, ProjectCard } from './parts';
import { PROJECTS, getProject } from './data';

// ponytail: copy written from what the site already says about the studio; the studio should confirm it.
const REASONS = [
  { icon: Route, title: 'One studio, start to finish', text: 'The same team takes your home from the first sketch to handover.' },
  { icon: Layers, title: 'A clear process', text: 'Four stages: design, structure, build and handover. You always know what comes next.' },
  { icon: Compass, title: 'See it before it is built', text: 'Renders and 360° views let you walk through your home before work starts on site.' },
  { icon: PenTool, title: 'Designed for your site', text: 'Every plan starts from your land, its light and its views, not from a catalogue.' },
];

const FLIGHT_MS = 900;
const FADE_MS = 550;
const pathFor = (slug: string | null) => (slug ? `/projects/${slug}` : '/projects');

/**
 * /projects and /projects/[slug]. The detail view is an overlay on the projects page with its own URL, so a card's
 * cover can fly into place (shared-element transition) and Back/Forward still work.
 */
export default function ProjectsExperience({ initialSlug }: { initialSlug?: string }) {
  const router = useRouter();
  const pathname = usePathname();
  const [plan, setPlan] = React.useState<Plan>(EMPTY_PLAN);
  const [openSlug, setOpenSlug] = React.useState<string | null>(initialSlug ?? null);
  const [shown, setShown] = React.useState(Boolean(initialSlug));
  const [landed, setLanded] = React.useState(true);
  const [saved, setSaved] = React.useState<Set<string>>(() => new Set());
  const [tour, setTour] = React.useState(0);
  const overlayRef = React.useRef<HTMLDivElement>(null);
  const mainRef = React.useRef<HTMLDivElement>(null);
  const closeT = React.useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const project = openSlug ? getProject(openSlug) : undefined;

  const onSave = (slug: string) =>
    setSaved((cur) => {
      const next = new Set(cur);
      if (!next.delete(slug)) next.add(slug);
      return next;
    });

  const open = (slug: string, from: HTMLElement | null, push = true) => {
    clearTimeout(closeT.current);
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    // Take the flying copy now: the source card may unmount when the view changes.
    let flight: HTMLDivElement | null = null;
    if (from && !reduce) {
      const r = from.getBoundingClientRect();
      flight = document.createElement('div');
      flight.className = s.flight;
      Object.assign(flight.style, { left: `${r.left}px`, top: `${r.top}px`, width: `${r.width}px`, height: `${r.height}px`, borderRadius: '12px' });
      const copy = from.cloneNode(true) as HTMLElement;
      copy.style.transform = 'none';
      flight.appendChild(copy);
      document.body.appendChild(flight);
    }
    setOpenSlug(slug);
    setShown(true);
    setLanded(!flight);
    if (push && location.pathname !== pathFor(slug)) history.pushState(null, '', pathFor(slug));
    if (!flight) return;
    const f = flight;
    // Two frames: the overlay is rendered and laid out, so the target can be measured.
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        overlayRef.current?.scrollTo({ top: 0 });
        const t = mainRef.current?.getBoundingClientRect();
        if (!t) {
          f.remove();
          setLanded(true);
          return;
        }
        const anim = f.animate(
          [
            { left: f.style.left, top: f.style.top, width: f.style.width, height: f.style.height, borderRadius: '12px' },
            { left: `${t.left}px`, top: `${t.top}px`, width: `${t.width}px`, height: `${t.height}px`, borderRadius: '10px' },
          ],
          { duration: FLIGHT_MS, easing: 'cubic-bezier(.65,0,.35,1)', fill: 'forwards' },
        );
        anim.onfinish = () => {
          setLanded(true);
          requestAnimationFrame(() => f.remove());
        };
      }),
    );
  };

  const close = (push = true) => {
    setShown(false);
    clearTimeout(closeT.current);
    closeT.current = setTimeout(() => setOpenSlug(null), FADE_MS);
    if (push && location.pathname !== '/projects') history.pushState(null, '', '/projects');
  };

  const book = (projectName?: string) => {
    planToContact(plan, projectName);
    router.push('/#contact-section');
  };

  // Back / Forward between /projects and /projects/[slug]: Next keeps usePathname in step with history, so follow it
  // (state adjusted during render when the URL changes, React's pattern for syncing state to a changing value).
  const [seenPath, setSeenPath] = React.useState(pathname);
  if (pathname !== seenPath) {
    setSeenPath(pathname);
    const m = pathname.match(/^\/projects\/([^/]+)$/);
    const slug = m && getProject(m[1]) ? m[1] : null;
    if (slug && slug !== openSlug) {
      setOpenSlug(slug);
      setShown(true);
      setLanded(true);
    } else if (!slug && pathname === '/projects' && openSlug && shown) {
      setShown(false);
      setOpenSlug(null);
    }
  }

  // While the view is open: the page behind does not scroll, Escape closes, focus moves into the view.
  React.useEffect(() => {
    if (!openSlug) return;
    const root = document.documentElement;
    const prev = root.style.overflow;
    root.style.overflow = 'hidden';
    overlayRef.current?.focus({ preventScroll: true });
    const key = (e: KeyboardEvent) => e.key === 'Escape' && close();
    window.addEventListener('keydown', key);
    return () => {
      root.style.overflow = prev;
      window.removeEventListener('keydown', key);
    };
  }, [openSlug]);

  const tp = PROJECTS[tour];

  return (
    <MotionConfig reducedMotion="user">
      <SiteNav onHome={false} active="/projects" />
      <main className={s.page}>
        <ProjectsHero onOpen={(slug) => open(slug, null)}>
          <Planner plan={plan} setPlan={setPlan} onSend={() => book()} />
        </ProjectsHero>

        {/* Project grid, pulled up into the hero's peach fade */}
        <section id="projects-grid" aria-labelledby="grid-title" className="relative z-10 -mt-[8vh] px-[var(--pad)] min-[641px]:-mt-[17vh]">
          <div className="flex items-center justify-between gap-4">
            <h2 id="grid-title" className="text-[clamp(26px,2.45vw,36px)] font-medium tracking-[-0.02em]">
              Selected projects
            </h2>
            <button
              type="button"
              onClick={() => book()}
              className="shrink-0 rounded-[20px] border-[1.4px] border-[#1d1a1c] px-4 py-1.5 text-[14px] font-medium transition-colors hover:bg-[#1d1a1c] hover:text-white"
            >
              Book a consultation
            </button>
          </div>
          <p className="mt-2 max-w-[560px] text-[15px] text-[#5c5156]">
            Open a project to see its pictures and walk through it in 360°. All projects shown are concepts.
          </p>
          <div className={`${s.grid} mt-7`}>
            {PROJECTS.map((p, i) => (
              <ProjectCard key={p.slug} project={p} index={i} onOpen={open} saved={saved.has(p.slug)} onSave={onSave} />
            ))}
          </div>
        </section>

        {/* Why choose us */}
        <section aria-labelledby="why-us" className="px-[var(--pad)] pt-24">
          <h2 id="why-us" className="text-[clamp(26px,2.45vw,36px)] font-medium tracking-[-0.02em]">
            Why choose us
          </h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 min-[1001px]:grid-cols-4">
            {REASONS.map((r, i) => (
              <motion.li
                key={r.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: i * 0.08 }}
                className="rounded-[18px] bg-white/70 p-6 shadow-[0_12px_30px_rgba(110,60,50,0.08)]"
              >
                <r.icon size={24} strokeWidth={1.5} className="text-[#c0603a]" aria-hidden="true" />
                <h3 className="mt-5 text-[18px] font-semibold tracking-[-0.01em]">{r.title}</h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-[#5c5156]">{r.text}</p>
              </motion.li>
            ))}
          </ul>
        </section>

        {/* 360 walk-through with a project picker */}
        <section aria-labelledby="tour" className="px-[var(--pad)] pb-24 pt-24">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 id="tour" className="text-[clamp(26px,2.45vw,36px)] font-medium tracking-[-0.02em]">
              Walk through in 360°
            </h2>
            <button
              type="button"
              onClick={() => open(tp.slug, null)}
              className="text-[14px] font-medium underline decoration-[#f39419] decoration-2 underline-offset-4"
            >
              Open {tp.name}
            </button>
          </div>
          <div role="tablist" aria-label="Project" className="mt-6 flex gap-2 overflow-x-auto pb-1 scrollbar-none">
            {PROJECTS.map((p, i) => (
              <button
                key={p.slug}
                type="button"
                role="tab"
                aria-selected={i === tour}
                onClick={() => setTour(i)}
                className={`shrink-0 rounded-full px-4 py-2 text-[14px] transition-colors ${
                  i === tour ? 'bg-[#1d1a1c] text-white' : 'border-[1.4px] border-[#1d1a1c]/25 hover:border-[#1d1a1c]'
                }`}
              >
                {p.name}
              </button>
            ))}
          </div>
          <div className="relative mt-5 h-[min(68vh,620px)] min-h-[320px] overflow-hidden rounded-[14px]">
            <Panorama src={tp.panoramas[0].src} label={`${tp.name}, ${tp.panoramas[0].name}`} />
          </div>
          {tp.panoramas[0].sample && (
            <p className="mt-3 text-[13px] text-[#7a6f73]">Sample 360 view of another building, shown until the project&apos;s own 360 view is added.</p>
          )}
        </section>

        <ConsultBand />
      </main>
      <Footer />

      {project && (
        <div
          ref={overlayRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-title"
          tabIndex={-1}
          className={`${s.overlay} outline-none`}
          style={{ opacity: shown ? 1 : 0 }}
        >
          <ProjectView
            key={project.slug}
            project={project}
            mainRef={mainRef}
            landed={landed}
            plan={plan}
            setPlan={setPlan}
            onHome={() => close()}
            onOpen={open}
            onBook={() => book(project.name)}
            saved={saved}
            onSave={onSave}
          />
        </div>
      )}
    </MotionConfig>
  );
}
