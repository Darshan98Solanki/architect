'use client';

import * as React from 'react';
import { BedDouble, CalendarDays, ChevronLeft, ChevronRight, Home, MapPin, Minus, Plus, Send } from 'lucide-react';
import s from './projects.module.css';

/*
 * The hero's "plan your home" bar: site location, a site-visit date (calendar), home type and bedrooms.
 * Send hands the answers to the contact form on the home page (see planToContact).
 */

export type Plan = { location: string; date: Date | null; homeType: string; bedrooms: number };
export const EMPTY_PLAN: Plan = { location: '', date: null, homeType: '', bedrooms: 0 };
export const TYPES = ['Private house', 'Family house', 'Villa', 'Penthouse', 'Renovation'];

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
export const shortDate = (d: Date) => `${MONTHS[d.getMonth()].slice(0, 3)} ${d.getDate()}`;

/** Prefills the home page contact form (Contact.tsx reads this once) and goes there. */
export function planToContact(plan: Plan, project?: string) {
  const parts = [
    project && `Project I liked: ${project}`,
    plan.date && `Preferred site visit: ${shortDate(plan.date)}, ${plan.date.getFullYear()}`,
    plan.homeType && `Home type: ${plan.homeType}`,
    plan.bedrooms > 0 && `Bedrooms: ${plan.bedrooms}`,
  ].filter(Boolean);
  try {
    sessionStorage.setItem('consult-prefill', JSON.stringify({ location: plan.location, message: parts.join('\n') }));
  } catch {
    /* private mode: just go to the form */
  }
}

type Pop = null | 'date' | 'type' | 'rooms';

export default function Planner({ plan, setPlan, onSend }: { plan: Plan; setPlan: (p: Plan) => void; onSend: () => void }) {
  const [pop, setPop] = React.useState<Pop>(null);
  const [month, setMonth] = React.useState(() => {
    const d = new Date();
    return new Date(d.getFullYear(), d.getMonth(), 1);
  });
  const rootRef = React.useRef<HTMLDivElement>(null);

  // Click outside or Escape closes the popover.
  React.useEffect(() => {
    if (!pop) return;
    const down = (e: PointerEvent) => !rootRef.current?.contains(e.target as Node) && setPop(null);
    const key = (e: KeyboardEvent) => e.key === 'Escape' && setPop(null);
    document.addEventListener('pointerdown', down);
    document.addEventListener('keydown', key);
    return () => {
      document.removeEventListener('pointerdown', down);
      document.removeEventListener('keydown', key);
    };
  }, [pop]);

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const first = (month.getDay() + 6) % 7; // Monday first
  const days = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
  const canPrev = month > new Date(today.getFullYear(), today.getMonth(), 1);
  const toggle = (p: Pop) => setPop((cur) => (cur === p ? null : p));
  // "Site visit" is raised until another field is used, like the reference's first date field.
  const raised = (p: Pop) => pop === p || (pop === null && p === 'date' && !plan.date);

  return (
    <div ref={rootRef} className={s.planner} role="group" aria-label="Plan your home">
      <div className={`${s.slot} ${s.slotWide}`}>
      <label className={s.field}>
        <MapPin size={16} strokeWidth={1.6} aria-hidden="true" />
        <span className="min-w-0 flex-1">
          <input
            className={s.fieldInput}
            value={plan.location}
            onChange={(e) => setPlan({ ...plan, location: e.target.value })}
            placeholder="Your site"
            aria-label="Site location"
            autoComplete="off"
          />
          <span className={s.fieldSub}>City or area of your land</span>
        </span>
      </label>
      </div>

      <div className={s.slot}>
        <button
          type="button"
          className={`${s.field} ${raised('date') ? s.fieldOn : ''}`}
          aria-expanded={pop === 'date'}
          onClick={() => toggle('date')}
        >
          <CalendarDays size={16} strokeWidth={1.6} aria-hidden="true" />
          <span className="min-w-0">
            <span className={s.fieldLabel}>Site visit</span>
            <span className={s.fieldSub}>{plan.date ? shortDate(plan.date) : 'Add date'}</span>
          </span>
        </button>
        {pop === 'date' && (
          <div className={s.pop} style={{ left: 0 }} role="dialog" aria-label="Choose a site visit date">
            <div className="mb-3 flex items-center justify-between">
              <button
                type="button"
                className={s.step}
                disabled={!canPrev}
                onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() - 1, 1))}
                aria-label="Previous month"
              >
                <ChevronLeft size={16} />
              </button>
              <span className="text-[15px] font-semibold">
                {MONTHS[month.getMonth()]} {month.getFullYear()}
              </span>
              <button
                type="button"
                className={s.step}
                onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() + 1, 1))}
                aria-label="Next month"
              >
                <ChevronRight size={16} />
              </button>
            </div>
            <div className={s.cal}>
              {['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'].map((d) => (
                <span key={d} className={s.calHead}>
                  {d}
                </span>
              ))}
              {Array.from({ length: first }, (_, i) => (
                <span key={'b' + i} />
              ))}
              {Array.from({ length: days }, (_, i) => {
                const d = new Date(month.getFullYear(), month.getMonth(), i + 1);
                const on = plan.date?.getTime() === d.getTime();
                return (
                  <button
                    key={i}
                    type="button"
                    className={`${s.day} ${on ? s.dayOn : ''}`}
                    disabled={d < today}
                    aria-pressed={on}
                    aria-label={`${shortDate(d)}, ${d.getFullYear()}`}
                    onClick={() => {
                      setPlan({ ...plan, date: d });
                      setPop('type'); // next question opens by itself
                    }}
                  >
                    {i + 1}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      <div className={s.slot}>
        <button type="button" className={`${s.field} ${raised('type') ? s.fieldOn : ''}`} aria-expanded={pop === 'type'} onClick={() => toggle('type')}>
          <Home size={16} strokeWidth={1.6} aria-hidden="true" />
          <span className="min-w-0">
            <span className={s.fieldLabel}>Home type</span>
            <span className={s.fieldSub}>{plan.homeType || 'Choose type'}</span>
          </span>
        </button>
        {pop === 'type' && (
          <div className={s.pop} style={{ left: 0, minWidth: 210 }} role="dialog" aria-label="Home type">
            {TYPES.map((t) => (
              <button
                key={t}
                type="button"
                aria-pressed={plan.homeType === t}
                onClick={() => {
                  setPlan({ ...plan, homeType: t });
                  setPop('rooms');
                }}
                className={`block w-full rounded-[10px] px-3 py-2.5 text-left text-[15px] transition-colors hover:bg-[#f7e3d6] ${
                  plan.homeType === t ? 'bg-[#111] text-white hover:bg-[#111]' : ''
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className={s.slot}>
        <button type="button" className={`${s.field} ${raised('rooms') ? s.fieldOn : ''}`} aria-expanded={pop === 'rooms'} onClick={() => toggle('rooms')}>
          <BedDouble size={16} strokeWidth={1.6} aria-hidden="true" />
          <span className="min-w-0">
            <span className={s.fieldLabel}>Bedrooms</span>
            <span className={s.fieldSub}>{plan.bedrooms ? `${plan.bedrooms} bedroom${plan.bedrooms > 1 ? 's' : ''}` : 'Add rooms'}</span>
          </span>
        </button>
        {pop === 'rooms' && (
          <div className={s.pop} style={{ right: 0, minWidth: 240 }} role="dialog" aria-label="Bedrooms">
            <div className="flex items-center justify-between gap-6">
              <span>
                <span className="block text-[15px] font-semibold">Bedrooms</span>
                <span className="block text-[12.5px] text-[#7a6f73]">For the whole home</span>
              </span>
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
                <span className="w-5 text-center text-[15px] font-semibold" aria-live="polite">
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
          </div>
        )}
      </div>

      <button type="button" className={s.send} onClick={onSend} aria-label="Send to a consultation request">
        <Send size={17} strokeWidth={1.8} aria-hidden="true" />
      </button>
    </div>
  );
}
