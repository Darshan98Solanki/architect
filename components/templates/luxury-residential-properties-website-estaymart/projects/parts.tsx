'use client';

import * as React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { SheetCell } from '../ShowcaseParts';
import type { ProjectImage } from './data';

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
