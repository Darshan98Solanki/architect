'use client';

import * as React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';

/*
 * Navigation that is reachable from every section: a fixed pill that appears once the hero (with its own nav)
 * has scrolled away. Highlights the section in view. Below 1100px it collapses into a menu button and a panel.
 * On other pages (onHome={false}, e.g. /projects) it is always shown and section links go back to the home page.
 */

const HERO = 'estaymart-header-container';
type NavLink = { label: string; id?: string; href?: string }; // id = section on the home page, href = another page
const LINKS: NavLink[] = [
  { label: 'Services', id: 'services-section' },
  { label: 'Process', id: 'process-section' },
  { label: 'Projects', href: '/projects' },
  { label: 'About', id: 'about-us-section' },
  { label: 'Contact', id: 'contact-section' },
];
const EASE = [0.2, 0.8, 0.2, 1] as const;

const keyOf = (l: NavLink) => l.id ?? l.href!;

export default function SiteNav({ onHome = true, active: pageActive = '' }: { onHome?: boolean; active?: string }) {
  const [shown, setShown] = React.useState(!onHome);
  const [open, setOpen] = React.useState(false);
  const [active, setActive] = React.useState(pageActive);

  // Show once the hero is (almost) out of view; it has its own nav.
  React.useEffect(() => {
    if (!onHome) return;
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
  }, [onHome]);

  // The section crossing the middle of the screen is the active one.
  React.useEffect(() => {
    if (!onHome) return;
    const ids = [...LINKS.flatMap((l) => (l.id ? [l.id] : [])), 'build-section', 'site-footer'];
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries.find((e) => e.isIntersecting);
        if (hit) setActive(hit.target.id === 'site-footer' ? 'contact-section' : hit.target.id);
      },
      { rootMargin: '-50% 0px -50% 0px' },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [onHome]);

  // Panel: Escape closes it.
  React.useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  // Home-page sections scroll smoothly; everything else is a normal link.
  const hrefOf = (l: NavLink) => l.href ?? (onHome ? `#${l.id}` : `/#${l.id}`);
  const go = (l: NavLink) => (e: React.MouseEvent) => {
    setOpen(false);
    if (!onHome || !l.id) return;
    e.preventDefault();
    document.getElementById(l.id)?.scrollIntoView({ behavior: 'smooth' });
  };
  const HOME: NavLink = onHome ? { label: 'Home', id: HERO } : { label: 'Home', href: '/' };
  const CONTACT: NavLink = { label: 'Contact', id: 'contact-section' };

  const linkCls = (id: string) =>
    `relative rounded-full px-[13px] py-[7px] transition-colors ${active === id ? 'text-white font-medium' : 'text-[#F2EEE8]/70 hover:text-[#F2EEE8]'}`;
  const current = LINKS.find((l) => keyOf(l) === active)?.label;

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
            <div className="mr-auto min-[1100px]:mr-3 flex min-w-0 flex-col leading-tight">
              <Link href={hrefOf(HOME)} onClick={go(HOME)} className="font-semibold tracking-[-0.02em] text-[15px] text-[#F2EEE8]">
                Rudra Design
              </Link>
              {/* Small screens: the links sit behind the menu button, so name the section in view under the logo. */}
              {current && (
                <span aria-hidden="true" className="min-[1100px]:hidden flex items-center gap-1.5 text-[11px] text-[#F2EEE8]/75">
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#C07A58]" />
                  {current}
                </span>
              )}
            </div>
            <div className="hidden min-[1100px]:flex items-center gap-0.5">
              {LINKS.map((l) => (
                <Link key={keyOf(l)} href={hrefOf(l)} onClick={go(l)} aria-current={active === keyOf(l) ? 'true' : undefined} className={linkCls(keyOf(l))}>
                  {active === keyOf(l) && (
                    // Slides from the previous item to the new one.
                    <motion.span
                      layoutId="site-nav-active"
                      className="absolute inset-0 rounded-full bg-[#F2EEE8]/[0.16] ring-1 ring-[#F2EEE8]/20"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    >
                      <span className="absolute left-1/2 bottom-[3px] h-1 w-1 -translate-x-1/2 rounded-full bg-[#C07A58]" />
                    </motion.span>
                  )}
                  <span className="relative">{l.label}</span>
                </Link>
              ))}
            </div>
            <Link
              href={hrefOf(CONTACT)}
              onClick={go(CONTACT)}
              className="ml-2 shrink-0 rounded-full bg-[#F2EEE8] px-[15px] py-[7px] font-medium text-[#2A211B] transition-colors hover:bg-white"
            >
              <span className="max-[399px]:hidden">Book a consultation</span>
              <span className="min-[400px]:hidden">Consultation</span>
            </Link>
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
                {[HOME, ...LINKS].map((l) => (
                  <Link
                    key={keyOf(l)}
                    href={hrefOf(l)}
                    onClick={go(l)}
                    aria-current={active === keyOf(l) ? 'true' : undefined}
                    className={`flex items-center justify-between rounded-2xl px-4 py-3 text-[16px] transition-colors ${
                      active === keyOf(l) ? 'bg-white/10 text-[#F2EEE8]' : 'text-[#F2EEE8]/80 hover:bg-white/5'
                    }`}
                  >
                    {l.label}
                    {active === keyOf(l) && <span className="h-1.5 w-1.5 rounded-full bg-[#C07A58]" aria-hidden="true" />}
                  </Link>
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
