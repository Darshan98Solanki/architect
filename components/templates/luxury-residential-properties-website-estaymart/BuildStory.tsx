'use client';

import * as React from 'react';
import s from './Showcase.module.css';
import { ASSET, BUILD_CLIP, img } from './ShowcaseParts';

/*
 * "Sketch to home": a pencil sketch of a half-built cliff villa is built and finished as you scroll.
 * A worker demuxes the 10 s clip (mp4box), decodes it (WebCodecs) and re-encodes every frame as a JPEG blob, so
 * scrubbing never seeks the video. The page keeps a small LRU of ImageBitmaps around the scroll target and
 * cross-fades neighbouring frames. Without WebCodecs the sketch simply stays (the copy still works).
 */

const FPS = 25;
const T_BUILD = 6.0; // s: construction ends
const T_END = 8.6; // s: camera glide ends
const SMALL = '(max-width: 820px), (orientation: portrait)';
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smoothstep = (x: number) => x * x * (3 - 2 * x);

const WORKER_SRC = `
importScripts('https://unpkg.com/mp4box@0.5.2/dist/mp4box.all.min.js');
onmessage = async (e) => {
  const { url, w, h } = e.data;
  try {
    const buf = await (await fetch(url, { mode: 'cors' })).arrayBuffer();
    const file = MP4Box.createFile();
    const samples = [];
    let track = null;
    file.onReady = (info) => {
      track = info.videoTracks[0];
      file.setExtractionOptions(track.id, null, { nbSamples: Infinity });
      file.start();
    };
    file.onSamples = (_id, _user, list) => { for (const x of list) samples.push(x); };
    buf.fileStart = 0;
    file.appendBuffer(buf);
    file.flush();
    if (!track) throw new Error('no video track');
    let description;
    for (const entry of file.getTrackById(track.id).mdia.minf.stbl.stsd.entries) {
      const box = entry.avcC || entry.hvcC || entry.vpcC || entry.av1C;
      if (box) {
        const stream = new DataStream(undefined, 0, DataStream.BIG_ENDIAN);
        box.write(stream);
        description = new Uint8Array(stream.buffer, 8);
        break;
      }
    }
    const canvas = new OffscreenCanvas(w, h);
    const ctx = canvas.getContext('2d');
    let out = 0, fed = 0, encoded = 0, chain = Promise.resolve();
    const decoder = new VideoDecoder({
      output: (frame) => {
        const i = out++;
        chain = chain.then(async () => {
          ctx.drawImage(frame, 0, 0, w, h);
          frame.close();
          const blob = await canvas.convertToBlob({ type: 'image/jpeg', quality: 0.88 });
          encoded++;
          postMessage({ i, blob });
        });
      },
      error: (err) => postMessage({ err: String(err) }),
    });
    decoder.configure({ codec: track.codec, codedWidth: track.video.width, codedHeight: track.video.height, description });
    for (const smp of samples) {
      // Back-pressure: keep the decoder and the encoder queue short.
      while (decoder.decodeQueueSize > 6 || fed - encoded > 16) await new Promise((r) => setTimeout(r, 4));
      decoder.decode(new EncodedVideoChunk({
        type: smp.is_sync ? 'key' : 'delta',
        timestamp: (1e6 * smp.cts) / smp.timescale,
        duration: (1e6 * smp.duration) / smp.timescale,
        data: smp.data,
      }));
      fed++;
    }
    await decoder.flush();
    await chain;
    postMessage({ done: true, n: out });
  } catch (err) {
    postMessage({ err: String(err) });
  }
};`;

/** Paragraph + heading (+ optional CTA) whose characters blur in one by one while \`on\`. */
function Copy({
  on, text, lines, className, children, rootRef,
}: {
  on: boolean; text: string; lines: [string, string]; className: string; children?: React.ReactNode;
  rootRef?: React.RefObject<HTMLDivElement | null>;
}) {
  const own = React.useRef<HTMLDivElement>(null);
  const ref = rootRef ?? own;
  React.useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const timers: number[] = [];
    root.querySelectorAll('[data-line]').forEach((line, li) =>
      line.querySelectorAll('[data-ch]').forEach((c, i) => {
        if (on) timers.push(window.setTimeout(() => c.classList.add(s.in), li * 30 + i * 8));
        else c.classList.remove(s.in);
      }),
    );
    root.querySelectorAll('[data-fade]').forEach((el, k) => {
      if (on) timers.push(window.setTimeout(() => el.classList.add(s.in), 120 + k * 120));
      else el.classList.remove(s.in);
    });
    return () => timers.forEach(clearTimeout);
  }, [on, ref]);

  return (
    <div ref={ref} className={className}>
      <p data-fade className={s.fade}>{text}</p>
      <h2 aria-label={lines.join(' ')}>
        {lines.map((line, li) => (
          <span key={li} data-line aria-hidden="true" className={li ? s.l2 : s.l1}>
            {[...line].map((ch, i) => (
              <span key={i} data-ch className={s.ch}>{ch}</span>
            ))}
          </span>
        ))}
      </h2>
      {children}
    </div>
  );
}

export default function BuildStory() {
  const secRef = React.useRef<HTMLElement>(null);
  const plateRef = React.useRef<HTMLImageElement>(null);
  const cvRef = React.useRef<HTMLCanvasElement>(null);
  const scrimRef = React.useRef<HTMLDivElement>(null);
  const copyARef = React.useRef<HTMLDivElement>(null);
  const [aOn, setAOn] = React.useState(false);
  const [bOn, setBOn] = React.useState(false);

  React.useEffect(() => {
    const sec = secRef.current, cv = cvRef.current, plate = plateRef.current;
    const ctx = cv?.getContext('2d', { alpha: false });
    if (!sec || !cv || !plate || !ctx) return;
    const small = window.matchMedia(SMALL).matches;
    const FW = small ? 1280 : 1600, FH = small ? 720 : 900;
    let alive = true;

    // ---------- frames from the worker ----------
    const slots: Blob[] = [];
    let avail = 0; // first frame index not received yet
    let done = false;
    let worker: Worker | null = null;
    const startDecode = () => {
      if (worker || !('VideoDecoder' in window) || !('OffscreenCanvas' in window)) return;
      const url = URL.createObjectURL(new Blob([WORKER_SRC], { type: 'text/javascript' }));
      worker = new Worker(url);
      URL.revokeObjectURL(url);
      worker.onmessage = ({ data }) => {
        if (data.blob) {
          slots[data.i] = data.blob;
          while (slots[avail]) avail++;
        } else if (data.done || data.err) {
          done = true;
          if (data.err) console.warn('BuildStory: clip decode failed, keeping the sketch.', data.err);
        }
      };
      worker.postMessage({ url: BUILD_CLIP, w: FW, h: FH });
    };

    // ---------- ImageBitmap LRU around the scroll target ----------
    const CAP = small ? 48 : 96, AHEAD = small ? 16 : 30;
    const cache = new Map<number, ImageBitmap>();
    const loading = new Set<number>();
    let shownA = -1, shownB = -1;
    const get = (i: number) => {
      const b = cache.get(i);
      if (b) {
        cache.delete(i);
        cache.set(i, b); // most recently used last
      }
      return b;
    };
    const load = (i: number) => {
      loading.add(i);
      createImageBitmap(slots[i]).then((bmp) => {
        loading.delete(i);
        if (!alive) return bmp.close();
        cache.set(i, bmp);
        for (const [k, b] of cache) {
          if (cache.size <= CAP) break;
          if (k === shownA || k === shownB) continue; // never close what is on screen
          b.close();
          cache.delete(k);
        }
      }, () => loading.delete(i));
    };
    const want = (shown: number, target: number) => {
      const dir = target >= shown ? 1 : -1;
      const list = [shown];
      for (let i = shown + dir; dir > 0 ? i <= target + AHEAD : i >= target - AHEAD; i += dir) list.push(i);
      for (let i = 1; i <= 3; i++) list.push(shown - dir * i);
      for (const i of list) {
        if (loading.size >= 6) break;
        if (i >= 0 && i < avail && !cache.has(i) && !loading.has(i)) load(i);
      }
    };

    // ---------- frame loop (only while the section is on screen) ----------
    let tShow = 0, last = 0, raf = 0, visible = false, drawnKey = '', canvasOn = false, aState = false, bState = false;
    const cover = (b: ImageBitmap, ax: number) => {
      const W = cv.width, H = cv.height;
      const k = Math.max(W / FW, H / FH);
      const dw = FW * k, dh = FH * k;
      ctx.drawImage(b, (W - dw) * ax, (H - dh) / 2, dw, dh);
    };
    const frame = (now: number) => {
      raf = 0;
      if (!alive || !visible) return;
      const dt = clamp((now - (last || now)) / 1000, 0, 0.05);
      last = now;

      const r = sec.getBoundingClientRect();
      const vh = window.innerHeight;
      const P = clamp(clamp(-r.top / (r.height - vh)) / 0.82); // last 18% holds on the finished home
      const tTarget = P < 0.42 ? (T_BUILD * P) / 0.42 : T_BUILD + ((T_END - T_BUILD) * (P - 0.42)) / 0.58;
      const tAvail = done ? 99 : Math.max(0, (avail - 2) / FPS);
      const tGoal = Math.min(tTarget, tAvail);
      tShow += clamp((tGoal - tShow) * (1 - Math.exp(-9 * dt)), -4 * dt, 4 * dt); // damped, max 4 clip-s per s
      if (Math.abs(tGoal - tShow) < 0.002) tShow = tGoal;

      if (cv.width !== cv.clientWidth || cv.height !== cv.clientHeight) {
        cv.width = cv.clientWidth;
        cv.height = cv.clientHeight;
        drawnKey = '';
      }
      if (avail > 0) {
        const f = Math.min(tShow * FPS, avail - 1);
        const i0 = Math.floor(f), mix = f - i0;
        want(i0, Math.min(Math.floor(tTarget * FPS), avail - 1));
        const travel = smoothstep(clamp((tShow - T_BUILD) / (T_END - T_BUILD - 0.6)));
        const ax = small ? 0.76 - 0.5 * travel : 0.72;
        const b0 = get(i0), b1 = mix > 0.06 ? get(i0 + 1) : undefined;
        const key = `${i0}|${b1 ? Math.round(mix * 10) : 0}|${ax.toFixed(3)}|${cv.width}x${cv.height}`;
        if (b0 && key !== drawnKey) {
          cover(b0, ax);
          if (b1) {
            ctx.globalAlpha = mix;
            cover(b1, ax);
            ctx.globalAlpha = 1;
          }
          shownA = i0;
          shownB = b1 ? i0 + 1 : -1;
          drawnKey = key;
          if (!canvasOn && tShow > 0.02) {
            canvasOn = true;
            cv.style.opacity = '1';
            plate.style.visibility = 'hidden'; // nothing composited under the opaque canvas
          }
        }
      }

      if (scrimRef.current) scrimRef.current.style.opacity = String(1 - clamp((tShow - 1.2) / 2));
      const a = 1 - clamp((P - 0.47) / 0.09);
      if (copyARef.current) {
        copyARef.current.style.opacity = String(a);
        copyARef.current.style.filter = a < 1 ? `blur(${(1 - a) * 6}px)` : '';
      }
      const nextA = P < 0.44 ? true : P > 0.56 ? false : aState;
      if (nextA !== aState) setAOn((aState = nextA));
      const nextB = P > 0.58;
      if (nextB !== bState) setBOn((bState = nextB));

      raf = requestAnimationFrame(frame);
    };

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !raf) {
        last = 0;
        raf = requestAnimationFrame(frame);
      }
    });
    io.observe(sec);
    // Start decoding a little before the section arrives.
    const pre = new IntersectionObserver(([e]) => e.isIntersecting && startDecode(), { rootMargin: '150% 0px' });
    pre.observe(sec);

    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      io.disconnect();
      pre.disconnect();
      worker?.terminate();
      cache.forEach((b) => b.close());
    };
  }, []);

  return (
    <section ref={secRef} id="build-section" className={`${s.sec} ${s.build}`}>
      <div className={s.stick}>
        <div className={s.media}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img ref={plateRef} src={img(ASSET.plate, 2560)} alt="Pencil sketch of a concrete villa under construction on a sea cliff" />
          <canvas ref={cvRef} aria-hidden="true" />
        </div>
        <div ref={scrimRef} className={s.scrimL} />
        <span className={`${s.cap} ${s.capTR}`}>Concept</span>
        <div className={s.scrim} />

        <Copy
          on={aOn}
          className={s.copy}
          text="We design custom homes around the land they sit on. Natural materials, clear plans and careful detail."
          lines={['Walls of stone', 'and open sea —']}
          rootRef={copyARef}
        />
        <Copy
          on={bOn}
          className={`${s.copy} ${s.copyB} ${bOn ? s.on : ''}`}
          text="From the first sketch to handover, one studio sees your home through every stage."
          lines={['— and a home', "that's built to stay."]}
        >
          <div data-fade className={`${s.cta} ${s.fade}`}>
            <a href="#contact-section" className={s.btn}>Book a consultation</a>
            <a href="#process-section" className={s.link}>How we work</a>
          </div>
        </Copy>
      </div>
    </section>
  );
}
