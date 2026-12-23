'use client';

import * as React from 'react';
import { Maximize2, Minus, Move, Plus } from 'lucide-react';

/*
 * 360° viewer for one equirectangular (2:1) image. A single full-screen shader turns each pixel into a view ray
 * and looks it up in the panorama, so there is no 3D library and no sphere mesh.
 * Drag to look around (horizontal only on touch, so the page still scrolls), buttons or wheel-with-Ctrl to zoom,
 * arrow keys when focused. Turns slowly on its own until the visitor touches it (not with reduced motion).
 */

const VS = `#version 300 es
in vec2 p; void main(){ gl_Position = vec4(p, 0., 1.); }`;
const FS = `#version 300 es
precision highp float;
uniform sampler2D tex; uniform vec2 res; uniform float yaw, pitch, fov;
out vec4 o;
const float PI = 3.14159265;
void main(){
  vec2 q = (gl_FragCoord.xy * 2. - res) / res.y;
  vec3 d = normalize(vec3(q, -1. / tan(fov * .5)));
  float cp = cos(pitch), sp = sin(pitch);
  d = vec3(d.x, d.y * cp - d.z * sp, d.y * sp + d.z * cp);
  float cy = cos(yaw), sy = sin(yaw);
  d = vec3(d.x * cy - d.z * sy, d.y, d.x * sy + d.z * cy);
  vec2 uv = vec2(atan(d.x, -d.z) / (2. * PI) + .5, acos(clamp(d.y, -1., 1.)) / PI);
  o = texture(tex, uv);
}`;

const FOV_MIN = 0.6;
const FOV_MAX = 1.75;

export default function Panorama({ src, label }: { src: string; label: string }) {
  const boxRef = React.useRef<HTMLDivElement>(null);
  const cvRef = React.useRef<HTMLCanvasElement>(null);
  // View state lives in a ref: it changes every frame while dragging.
  const view = React.useRef({ yaw: 0, pitch: 0, fov: 1.35, auto: true, dirty: true });
  const [state, setState] = React.useState<'loading' | 'ready' | 'error'>('loading');

  React.useEffect(() => {
    const cv = cvRef.current!;
    const gl = cv.getContext('webgl2', { antialias: false });
    if (!gl) {
      setState('error');
      return;
    }
    const sh = (type: number, srcCode: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, srcCode);
      gl.compileShader(s);
      return s;
    };
    const prog = gl.createProgram()!;
    const vs = sh(gl.VERTEX_SHADER, VS);
    const fs = sh(gl.FRAGMENT_SHADER, FS);
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      setState('error');
      return;
    }
    gl.useProgram(prog);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, 'p');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const u = (n: string) => gl.getUniformLocation(prog, n);
    const uRes = u('res'), uYaw = u('yaw'), uPitch = u('pitch'), uFov = u('fov');

    const tex = gl.createTexture();
    let alive = true;
    let hasTex = false;
    const im = new Image();
    im.crossOrigin = 'anonymous';
    im.onload = () => {
      if (!alive) return;
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im);
      // No mipmaps: they leave a visible seam where the image wraps around.
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      hasTex = true;
      view.current.dirty = true;
      setState('ready');
    };
    im.onerror = () => alive && setState('error');
    im.src = src;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let visible = false;
    let raf = 0;
    let last = performance.now();
    const frame = (now: number) => {
      raf = 0;
      if (!visible || !alive) return;
      const v = view.current;
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (v.auto && !reduce) {
        v.yaw += dt * 0.06;
        v.dirty = true;
      }
      const w = Math.round(cv.clientWidth * Math.min(devicePixelRatio, 2));
      const h = Math.round(cv.clientHeight * Math.min(devicePixelRatio, 2));
      if (cv.width !== w || cv.height !== h) {
        cv.width = w;
        cv.height = h;
        v.dirty = true;
      }
      if (v.dirty && hasTex) {
        gl.viewport(0, 0, w, h);
        gl.uniform2f(uRes, w, h);
        gl.uniform1f(uYaw, v.yaw);
        gl.uniform1f(uPitch, v.pitch);
        gl.uniform1f(uFov, v.fov);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
        v.dirty = false;
      }
      raf = requestAnimationFrame(frame);
    };
    // Only draw while on screen.
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !raf) {
        last = performance.now();
        raf = requestAnimationFrame(frame);
      }
    });
    io.observe(cv);

    return () => {
      alive = false;
      io.disconnect();
      cancelAnimationFrame(raf);
      gl.deleteTexture(tex);
      gl.deleteBuffer(buf);
      gl.deleteProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, [src]);

  // Pointer drag to look around.
  React.useEffect(() => {
    const cv = cvRef.current!;
    let drag: { x: number; y: number; id: number } | null = null;
    const down = (e: PointerEvent) => {
      drag = { x: e.clientX, y: e.clientY, id: e.pointerId };
      cv.setPointerCapture(e.pointerId);
      view.current.auto = false;
    };
    const move = (e: PointerEvent) => {
      if (!drag || e.pointerId !== drag.id) return;
      const v = view.current;
      const k = v.fov / cv.clientHeight;
      v.yaw -= (e.clientX - drag.x) * k;
      v.pitch = Math.max(-1.4, Math.min(1.4, v.pitch + (e.clientY - drag.y) * k));
      drag.x = e.clientX;
      drag.y = e.clientY;
      v.dirty = true;
    };
    const up = () => (drag = null);
    const wheel = (e: WheelEvent) => {
      // Plain wheel scrolls the page; Ctrl/⌘ + wheel (and trackpad pinch) zooms.
      if (!e.ctrlKey && !e.metaKey) return;
      e.preventDefault();
      zoom(e.deltaY > 0 ? 1.08 : 1 / 1.08);
    };
    cv.addEventListener('pointerdown', down);
    cv.addEventListener('pointermove', move);
    cv.addEventListener('pointerup', up);
    cv.addEventListener('pointercancel', up);
    cv.addEventListener('wheel', wheel, { passive: false });
    return () => {
      cv.removeEventListener('pointerdown', down);
      cv.removeEventListener('pointermove', move);
      cv.removeEventListener('pointerup', up);
      cv.removeEventListener('pointercancel', up);
      cv.removeEventListener('wheel', wheel);
    };
  }, []);

  // New picture: start looking straight ahead again.
  React.useEffect(() => {
    Object.assign(view.current, { yaw: 0, pitch: 0, fov: 1.35, auto: true, dirty: true });
  }, [src]);

  function zoom(f: number) {
    const v = view.current;
    v.fov = Math.max(FOV_MIN, Math.min(FOV_MAX, v.fov * f));
    v.auto = false;
    v.dirty = true;
  }

  function onKey(e: React.KeyboardEvent) {
    const v = view.current;
    const step = 0.12;
    if (e.key === 'ArrowLeft') v.yaw -= step;
    else if (e.key === 'ArrowRight') v.yaw += step;
    else if (e.key === 'ArrowUp') v.pitch = Math.min(1.4, v.pitch + step);
    else if (e.key === 'ArrowDown') v.pitch = Math.max(-1.4, v.pitch - step);
    else if (e.key === '+' || e.key === '=') return zoom(1 / 1.15);
    else if (e.key === '-') return zoom(1.15);
    else return;
    e.preventDefault();
    v.auto = false;
    v.dirty = true;
  }

  const btn =
    'grid h-10 w-10 place-items-center rounded-full bg-black/55 text-white backdrop-blur-md transition-colors hover:bg-black/75';

  return (
    <div ref={boxRef} className="group relative h-full w-full overflow-hidden bg-[#15120f] [&:fullscreen_canvas]:touch-none">
      <canvas
        ref={cvRef}
        tabIndex={0}
        role="img"
        aria-label={`360° view: ${label}. Drag or use the arrow keys to look around.`}
        onKeyDown={onKey}
        className="block h-full w-full cursor-grab touch-pan-y outline-none active:cursor-grabbing focus-visible:ring-2 focus-visible:ring-[#C07A58]"
      />
      {state !== 'ready' && (
        <div className="absolute inset-0 grid place-items-center text-[14px] text-white/70">
          {state === 'loading' ? 'Loading 360° view…' : 'The 360° view could not be shown in this browser.'}
        </div>
      )}
      <div className="pointer-events-none absolute left-3 top-3 flex items-center gap-2 rounded-full bg-black/55 px-3 py-1.5 text-[12px] text-white backdrop-blur-md">
        <Move size={14} aria-hidden="true" /> Drag to look around
      </div>
      <div className="absolute bottom-3 right-3 flex gap-2">
        <button type="button" className={btn} onClick={() => zoom(1 / 1.2)} aria-label="Zoom in">
          <Plus size={18} />
        </button>
        <button type="button" className={btn} onClick={() => zoom(1.2)} aria-label="Zoom out">
          <Minus size={18} />
        </button>
        <button
          type="button"
          className={btn}
          onClick={() => (document.fullscreenElement ? document.exitFullscreen() : boxRef.current?.requestFullscreen())}
          aria-label="Full screen"
        >
          <Maximize2 size={18} />
        </button>
      </div>
    </div>
  );
}
