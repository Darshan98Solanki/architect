'use client';

import * as React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Heart, House } from 'lucide-react';
import cls from './projects.module.css';
import { SheetCell } from '../ShowcaseParts';
import type { Project, ProjectImage } from './data';

/** Fills its positioned parent with one project picture (a plain image or a cell of a 2x2 sheet). */
export function Picture({ image, eager = false }: { image: ProjectImage; eager?: boolean }) {
  if ('sheet' in image)
    return (
      <div role="img" aria-label={image.alt} className="absolute inset-0">
        <SheetCell file={image.sheet} col={image.col} row={image.row} />
      </div>
    );
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={image.src}
      alt={image.alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      referrerPolicy="no-referrer"
      className="absolute inset-0 h-full w-full object-cover"
    />
  );
}

export function StatusChip({ status }: { status: string }) {
  return (
    <span className="inline-flex items-center rounded-full bg-[#15120f]/80 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F2EEE8] backdrop-blur-md">
      {status}
    </span>
  );
}

export function ConsultBand() {
  return (
    <section className="bg-[#EDE3D8] px-4 py-20 text-[#2A211B] md:px-12 lg:px-16">
      <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-8 md:flex-row md:items-end">
        <div>
          <h2 className="text-[clamp(30px,4.4vw,56px)] font-medium leading-[1.05] tracking-[-0.03em]">
            Have a site in mind?
          </h2>
          <p className="mt-4 max-w-[460px] text-[17px] leading-relaxed text-[#5f564f]">
            Tell us about your land and the home you want. We will arrange a first meeting.
          </p>
        </div>
        <Link
          href="/#contact-section"
          className="inline-flex items-center gap-3 rounded-full bg-[#2A211B] py-2 pl-6 pr-2 text-[16px] font-medium text-white transition-colors hover:bg-[#3b2f27]"
        >
          Book a consultation
          <span className="grid h-10 w-10 place-items-center rounded-full bg-white text-[#2A211B]">
            <ArrowRight size={18} aria-hidden="true" />
          </span>
        </Link>
      </div>
    </section>
  );
}

/**
 * Portrait project card (cover, status pill, save heart, name and type). The card body is a real link to
 * /projects/[slug]; onOpen intercepts plain clicks so the cover can fly into the detail view.
 */
export function ProjectCard({
  project,
  onOpen,
  saved,
  onSave,
  index = 0,
}: {
  project: Project;
  onOpen: (slug: string, from: HTMLElement | null) => void;
  saved: boolean;
  onSave: (slug: string) => void;
  index?: number;
}) {
  const imgRef = React.useRef<HTMLDivElement>(null);
  return (
    // Framer animates the wrapper's entrance; the CSS hover lift lives on the inner card (never both on one element).
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: (index % 4) * 0.09 }}
    >
      <div className={cls.card}>
      <Link
        href={`/projects/${project.slug}`}
        className="absolute inset-0"
        onClick={(e) => {
          if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return; // new tab etc. stays a normal link
          e.preventDefault();
          onOpen(project.slug, imgRef.current);
        }}
      >
        <div ref={imgRef} className={cls.cardImg}>
          <Picture image={project.images[0]} />
        </div>
        <div className={cls.cardShade} />
        <span className={cls.pill}>{project.status}</span>
        <div className={cls.cardText}>
          <h3>{project.name}</h3>
          <div className={cls.cardMeta}>
            <House size={12} aria-hidden="true" /> {project.type}
          </div>
          <div className={cls.cardMeta}>
            {project.images.length} pictures · 360° view
          </div>
        </div>
      </Link>
      <button
        type="button"
        className={`${cls.heart} ${saved ? cls.heartOn : ''}`}
        aria-pressed={saved}
        aria-label={saved ? `Remove ${project.name} from saved` : `Save ${project.name}`}
        onClick={() => onSave(project.slug)}
      >
        <Heart size={15} fill={saved ? 'currentColor' : 'none'} aria-hidden="true" />
      </button>
      </div>
    </motion.div>
  );
}
