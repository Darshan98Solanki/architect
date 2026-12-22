'use client';

import * as React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';

/*
 * Navigation that is reachable from every section: a fixed pill that appears once the hero (with its own nav)
 * has scrolled away. Highlights the section in view. Below 1100px it collapses into a menu button and a panel.
 */

const HERO = 'estaymart-header-container';
const LINKS = [
  { label: 'About', id: 'about-us-section' },
  { label: 'Projects', id: 'projects-section' },
  { label: 'Properties', id: 'catalog-section' },
  { label: 'Services', id: 'services-section' },
  { label: 'Process', id: 'process-section' },
  { label: 'Gallery', id: 'step360-section' },
];
// Sections that light up a link (story sections map to the nearest link).
const OWNER: Record<string, string> = {
  'build-section': 'about-us-section',
  'proof-section': 'projects-section',
  'book-property-section': 'catalog-section',
};
const EASE = [0.2, 0.8, 0.2, 1] as const;

export default function SiteNav() {
  const [shown, setShown] = React.useState(false);
  const [open, setOpen] = React.useState(false);
  const [active, setActive] = React.useState('');

  // Show once the hero is (almost) out of view; it has its own nav.
  React.useEffect(() => {
    const hero = document.getElementById(HERO);
    if (!hero) return;
    const io = new IntersectionObserver(
      ([e]) => {
        setShown(!e.isIntersecting);
        if (e.isIntersecting) setOpen(false);
      },
      { rootMargin: '-80px 0px 0px 0px' },
    );
    io.observe(hero);
    return () => io.disconnect();
  }, []);

  // The section crossing the middle of the screen is the active one.
  React.useEffect(() => {
    const ids = [...LINKS.map((l) => l.id), ...Object.keys(OWNER), 'contact-section'];
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries.find((e) => e.isIntersecting);
        if (hit) setActive(OWNER[hit.target.id] ?? hit.target.id);
      },
      { rootMargin: '-50% 0px -50% 0px' },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  // Panel: Escape closes it.
  React.useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const linkCls = (id: string) =>
    `rounded-full px-[13px] py-[7px] transition-colors ${active === id ? 'bg-white/10 text-[#F2EEE8]' : 'text-[#F2EEE8]/75 hover:text-[#F2EEE8]'}`;

  return (
    // Positioning (incl. the centring translate) lives on this wrapper; Framer animates only the inner nav.
    <div className="fixed top-3 lg:top-[18px] inset-x-3 min-[1100px]:inset-x-auto min-[1100px]:left-1/2 min-[1100px]:-translate-x-1/2 z-[60] pointer-events-none">
    <AnimatePresence>
      {shown && (
        <motion.nav
          aria-label="Site"
          data-crosshair-theme="dark"
          initial={{ y: -90, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -90, opacity: 0 }}
          transition={{ duration: 0.45, ease: EASE }}
          className="pointer-events-auto text-[13px]"
          style={{ fontFamily: 'var(--font-dm-sans), sans-serif' }}
        >
          <div className="flex items-center gap-1 rounded-full border border-[#F2EEE8]/15 bg-[#1e1915]/90 backdrop-blur-md py-[5px] pl-4 pr-[5px] shadow-[0_10px_30px_rgba(0,0,0,0.25)] whitespace-nowrap">
            <a href={`#${HERO}`} onClick={go(HERO)} className="mr-auto min-[1100px]:mr-3 font-semibold tracking-[-0.02em] text-[15px] text-[#F2EEE8]">
              Rudra Design
            </a>
            <div className="hidden min-[1100px]:flex items-center gap-0.5">
              {LINKS.map((l) => (
                <a key={l.id} href={`#${l.id}`} onClick={go(l.id)} aria-current={active === l.id ? 'true' : undefined} className={linkCls(l.id)}>
                  {l.label}
                </a>
              ))}
            </div>
            <a
              href="#contact-section"
              onClick={go('contact-section')}
              className="ml-2 rounded-full bg-[#F2EEE8] px-[15px] py-[7px] font-medium text-[#2A211B] transition-colors hover:bg-white"
            >
              Get a quote
            </a>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="site-nav-panel"
              aria-label={open ? 'Close menu' : 'Open menu'}
              className="min-[1100px]:hidden ml-1 grid h-9 w-9 place-items-center rounded-full text-[#F2EEE8] hover:bg-white/10 transition-colors"
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>

          <AnimatePresence>
            {open && (
              <motion.div
                id="site-nav-panel"
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: EASE }}
                className="min-[1100px]:hidden mt-2 rounded-3xl border border-[#F2EEE8]/15 bg-[#1e1915]/95 backdrop-blur-md p-2 shadow-[0_20px_40px_rgba(0,0,0,0.35)]"
              >
                {[{ label: 'Home', id: HERO }, ...LINKS, { label: 'Contact', id: 'contact-section' }].map((l) => (
                  <a
                    key={l.id}
                    href={`#${l.id}`}
                    onClick={go(l.id)}
                    aria-current={active === l.id ? 'true' : undefined}
                    className={`flex items-center justify-between rounded-2xl px-4 py-3 text-[16px] transition-colors ${
                      active === l.id ? 'bg-white/10 text-[#F2EEE8]' : 'text-[#F2EEE8]/80 hover:bg-white/5'
                    }`}
                  >
                    {l.label}
                    {active === l.id && <span className="h-1.5 w-1.5 rounded-full bg-[#C07A58]" aria-hidden="true" />}
                  </a>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.nav>
      )}
    </AnimatePresence>
    </div>
  );
}
