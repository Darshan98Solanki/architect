'use client';

import * as React from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { RollingText } from './Header';

// Sent with Netlify Forms: public/__forms.html registers the "consultation" form at deploy time, and each
// submission is stored in Netlify and emailed to the address set under Forms → Notifications.
const FIELDS = [
  { name: 'name', label: 'Name', type: 'text', autoComplete: 'name', required: true },
  { name: 'phone', label: 'Phone', type: 'tel', autoComplete: 'tel', required: false },
  { name: 'email', label: 'Email', type: 'email', autoComplete: 'email', required: true },
  { name: 'location', label: 'Site location', type: 'text', autoComplete: 'off', required: false },
  { name: 'budget', label: 'Budget (approx.)', type: 'text', autoComplete: 'off', required: false },
] as const;

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] } },
};

const inputCls =
  'w-full bg-white rounded-[14px] px-4 py-3 text-[15px] text-[#322720] border border-[#322720]/15 focus:border-[#322720]/60 focus:outline-none transition-colors';
const labelCls = 'text-[12px] text-[#5f564f] font-bold uppercase tracking-wider';

export default function Contact() {
  const sectionRef = React.useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { amount: 0.2, once: true });
  const [status, setStatus] = React.useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const formRef = React.useRef<HTMLFormElement>(null);

  // Answers from the /projects "plan your home" bar arrive once, through sessionStorage.
  React.useEffect(() => {
    let data: { location?: string; message?: string } | null = null;
    try {
      data = JSON.parse(sessionStorage.getItem('consult-prefill') ?? 'null');
      sessionStorage.removeItem('consult-prefill');
    } catch {
      return;
    }
    const f = formRef.current;
    if (!data || !f) return;
    const set = (name: string, v?: string) => {
      const el = f.elements.namedItem(name) as HTMLInputElement | HTMLTextAreaElement | null;
      if (el && v && !el.value) el.value = v;
    };
    set('location', data.location);
    set('message', data.message);
  }, []);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus('sending');
    try {
      const body = new URLSearchParams(new FormData(form) as unknown as Record<string, string>).toString();
      const res = await fetch('/__forms.html', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body,
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  }

  return (
    <div
      ref={sectionRef}
      id="contact-section"
      className="relative z-[45] w-full min-h-svh flex items-center justify-center bg-[#F5F2EE] py-16 md:py-24 px-4 md:px-12 lg:px-16 selection:bg-[#322720] selection:text-white"
      style={{ fontFamily: 'var(--font-dm-sans), sans-serif' }}
    >
      <motion.div
        variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }}
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
        className="w-full max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start"
      >
        <motion.div variants={itemVariants} className="lg:col-span-5 flex flex-col gap-6">
          <span className="text-[12px] text-[#5f564f] font-bold tracking-[0.15em] uppercase">Contact</span>
          <h2 className="text-[36px] sm:text-[44px] lg:text-[52px] font-bold leading-[1.1] tracking-tighter text-[#322720]">
            Book a consultation
          </h2>
          <p className="text-[16px] leading-relaxed max-w-[380px] text-[#5f564f]">
            Tell us about your site and the home you want to build. We will get back to you to arrange a first meeting.
          </p>
        </motion.div>

        <motion.form
          variants={itemVariants}
          ref={formRef}
          name="consultation"
          onSubmit={onSubmit}
          className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 min-w-0"
        >
          <input type="hidden" name="form-name" value="consultation" />
          {/* Spam trap: hidden from people, bots fill it in and Netlify drops the entry. */}
          <p className="hidden">
            <label>
              Leave this empty <input name="bot-field" tabIndex={-1} autoComplete="off" />
            </label>
          </p>

          {FIELDS.map((f) => (
            <div key={f.name} className={'flex flex-col gap-2 min-w-0' + (f.name === 'budget' ? ' sm:col-span-2' : '')}>
              <label htmlFor={`contact-${f.name}`} className={labelCls}>
                {f.label}
                {f.required && <span aria-hidden="true"> *</span>}
              </label>
              <input
                id={`contact-${f.name}`}
                name={f.name}
                type={f.type}
                autoComplete={f.autoComplete}
                required={f.required}
                className={inputCls}
              />
            </div>
          ))}

          <div className="flex flex-col gap-2 sm:col-span-2">
            <label htmlFor="contact-message" className={labelCls}>
              Message<span aria-hidden="true"> *</span>
            </label>
            <textarea id="contact-message" name="message" rows={4} required className={inputCls + ' resize-y'} />
          </div>

          <div className="sm:col-span-2 flex flex-col gap-3">
            <motion.button
              type="submit"
              disabled={status === 'sending'}
              initial="initial"
              whileHover="hover"
              className="w-full bg-[#121212] hover:bg-[#2a2a2a] disabled:opacity-60 text-white rounded-full p-2 pl-6 flex items-center justify-between transition-colors cursor-pointer overflow-hidden"
            >
              <RollingText
                text={status === 'sending' ? 'Sending…' : 'Send request'}
                style={{ color: '#ffffff', fontSize: '15px', fontWeight: 600, letterSpacing: '0.025em' }}
              />
              <span className="w-[38px] h-[38px] rounded-full bg-white flex items-center justify-center text-black">
                <ArrowRight className="w-5 h-5" aria-hidden="true" />
              </span>
            </motion.button>
            <p role="status" aria-live="polite" className="text-[14px] min-h-[1.5em] px-1">
              {status === 'sent' && <span className="text-[#2f6b3a]">Thank you. Your request has been sent.</span>}
              {status === 'error' && (
                <span className="text-[#a4321f]">Sorry, it did not send. Please try again in a moment.</span>
              )}
            </p>
          </div>
        </motion.form>
      </motion.div>
    </div>
  );
}
