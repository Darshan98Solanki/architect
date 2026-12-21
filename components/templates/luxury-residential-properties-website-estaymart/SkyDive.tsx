'use client';

import * as React from 'react';

/*
 * Endless zoom through a ring of 33 nested photographs (hero background).
 * Picture k holds picture k+1 at half size in its exact middle; picture 33 holds picture 1.
 * Position T = k + f (pictures). Picture k is drawn at 2^f x cover size, k+1 and k+2 inside it.
 * One WebGL2 pass: each pixel samples only the picture that shows there (two inside a soft edge).
 */

const BASE =
  'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2F';

const FILES = [
  'hf_20261127_103446_39e5a1bc-2fa3-48d5-aca2-a97e1a815f3c.c4e94cc146d2bd7587499732b90e3a48c6e6bf4eda81f4b94c1fbc11d1091133.png', // 1 Open Water
  'hf_20261127_103440_b28d0ac0-0910-4f65-b668-d4bead225635.ae3366e27f4bd0f5691e803b2db940b2de607c9ef66debcc00a132d3439c68eb.png', // 2 The Bay
  'hf_20261127_103431_99a9afa1-01cb-4840-aad7-826a42cbdca4.8d2575e36404ef67ab4c740df8fab43a4ab592e17fa60c5f0c61754a92151584.png', // 3 The Waterfront
  'hf_20261127_103423_26f27d31-ec6d-43d8-9693-74718fc3dc21.c0e8028a5e1a7932c7d5716afd6e325b214bf37e613ee9d7f902fdcbb1804e27.png', // 4 AERIS Tower
  'hf_20261127_103415_609887b7-dde0-4583-a14b-ba58b7be63c7.449711641320bf42bdb79b0f42f47568b22911a3dcf154028de8af86e34eb3ae.png', // 5 The Crown
  'hf_20261127_103409_1673393f-ca7b-43a8-9cc5-d94b67b36524.f72ce73207e157336b216f5620f437129ee5502d0bc4f8f82c28ac20f49ba471.png', // 6 Infinity Pool
  'hf_20261127_102504_9eb4d1f7-b5ce-4c86-b953-9b9d9f4c1b26.0bdd8a1a3b8a34791211c38c9187ba9813ba6709dd31009cb92053db315871e8.png', // 7 Pool Pavilion
  'hf_20261127_103401_c60a4fd1-b56c-4e70-b4ec-8f8d10eb5e78.6ba8af55c6b59d1142294bddb1b26efc7ab3b08b08db4339f8a65038553bf88e.png', // 8 Sky Lounge
  'hf_20261127_103353_3d928954-7c51-4e5b-b69c-53a088732844.9291bd559803c3f14e9454d749180306ef620f1a8ecdb260d2c3c201a1647d3f.png', // 9 Travertine Portal
  'hf_20261127_103346_2f9425fe-8f9f-4fcc-92c8-ff52e32a0fc5.b2d601c7813d50e33abe2983722ed2d3db7855a5495cd29c62c7b30975826580.png', // 10 Dining Room
  'hf_20261127_103341_d3c9bbae-afb7-4858-9d45-0d2966f5a494.77e889da7fa02ef020ce490799f7c168d77b41a7539742dfbf83355dbeee3329.png', // 11 Bronze Doors
  'hf_20261127_103334_00750ec4-99ed-4b5e-a538-550060a67502.041b258acf4a373dfbe53c5ac44a654dcd80383d29c7939abf345519b40901ad.png', // 12 The Gallery
  'hf_20261127_103328_5a5f7ff9-f244-4e6d-9875-728ec5388c05.0cb20612a8c336cb197200088b1c3589f7fb6b522fa6355201a35a5516983d1f.png', // 13 Library Door
  'hf_20261127_103321_c14b5a5c-82b6-48a0-89d6-7f84708e7e04.aa8d0acc27b9dae373c13c542bed30a5aaaa5b69332244d10208d0fc60c47c49.png', // 14 The Library
  'hf_20261127_103315_e3640c3e-4a2e-4e6f-8254-16efdc1ff463.8716d8af271b7f31ae7de1345b2a7df5c90defc08410746e44b3bab85ce1bab1.png', // 15 Suite Door
  'hf_20261127_103307_a41621af-980c-4180-9232-e2fd9e3119e0.ed3c1bda28948abd99586c0602520bb8ad8cb91ae00aa2bba1f0ee631ba086dd.png', // 16 Primary Suite
  'hf_20261127_103302_3256e3b1-c800-4a6c-95ad-eacaedc5b44b.6156a6d7066f14ce859f11559ab80dda1ee8d3b7ddbda19f96d7a60076e9e765.png', // 17 The Balcony
  'hf_20261127_103255_4a21f703-5572-4505-aaba-5ab6333c00d9.27ef53e9b4199e349b17d9325b049ee646599e1fd6fa536185a6e09107a7c32a.png', // 18 The Valley
  'hf_20261127_103249_5386266d-8f7e-4c97-94fc-b062cefcfa59.8faffc69f496e4debdd710671edc619532e9d0ffcf0af30af5cb6d4527b1ad4f.png', // 19 The Hills
  'hf_20261127_103243_ad090375-a654-4851-83b4-b26b90eb27a9.c20bc1fa80f64f1ad336ecccdf5310128a82e4bb437c0e94f17d511bcc4e274f.png', // 20 Hilltop Estate
  'hf_20261127_103236_99475e3a-d4ab-47ca-9945-f4b21aafe62e.065f0039bffc1ab74730bf462418842af5a34e2fbae61f527a125293107a4569.png', // 21 Villa Aeris
  'hf_20261127_103223_6002d5b4-d51c-450c-87c1-44d5090bc5d4.9bc66429a612d621eb0c41221100b8027d8db0231bfbf6056d632f6ca8e9207c.png', // 22 Front Door
  'hf_20261127_103216_3b404b5b-581b-417d-a05a-26545aa2f8bb.563cae22dc1bdb146848414e5136f84b815a9878b2091c7c6bc916b8740cb5e0.png', // 23 Entrance Hall
  'hf_20261127_103209_4170fd84-8e5c-47c9-b789-1f2d154d103a.f2e0f08b4230f4dbc7b8fc250295c9d88495baaddfd53a725369554cf5bc02b4.png', // 24 Courtyard Door
  'hf_20261127_103203_50a076f1-d8f7-40e4-ab36-0eb82f5fdbc9.116cbbde90a17ede5704100456896343237b0cda7696310feb04d9e04f9975c5.png', // 25 The Courtyard
  'hf_20261127_103155_bc51a92b-9f5f-4af0-9fc6-84abfc30e1ca.24a7e1cea248c88bd56419b7619ce1db324349720799128b47a9a1898e0b1fa9.png', // 26 The Loggia
  'hf_20261127_103149_9c415bc5-709e-42e1-9ad3-5266a1a14cc6.cec9755c9e7b73f9212092dbbc0716c591380b7ea6d1a1d7aed4cff9d0ad6225.png', // 27 Garden Salon
  'hf_20261127_103140_fce451c0-31d1-43c6-899f-b186b84224e3.b6b486a4dd3f5e09b0985d77506799e516b8871ada3a991c752678b0677158b7.png', // 28 Garden Doors
  'hf_20261127_103134_58cdac9d-4ee1-404d-9d77-da1eec44a0b5.cfa4454e6b5afeddc7d0ca0f7b2fd783ac703d8846c7531c5803181ab0788e46.png', // 29 Terraced Garden
  'hf_20261127_103127_bb602cee-b9e9-4d89-9923-d93125f25a0b.75fd6e7123b61ba4f43dd4548837cf87a5461c4262b8e910d0c0fc5a32b55060.png', // 30 The Jetty
  'hf_20261127_103116_5b7a60c4-e3a1-4f13-82fc-37c5a6da17fd.afd28714cdcf654ce94fcc08e1f121975f0492bdcc64ee5e22f49a1d8c8ed594.png', // 31 Water Pavilion
  'hf_20261127_103107_57e9046f-b610-4bb7-9c04-b3913e47664c.b7fd69581b6795aa6e08d328111a4aa018e06a529704855abd447603fa5b6a41.png', // 32 Pavilion Lounge
  'hf_20261127_103100_88dafdaa-1c9d-4ecd-a103-c126598e53c1.64513799efced4d90c8377d5a497ba892f84b488a6851ee64127e6a07b6501ae.png', // 33 Sea Window
];

const N = FILES.length;
type Size = 512 | 1024 | 2048 | 4096;
const QUALITY: Record<Size, number> = { 512: 72, 1024: 80, 2048: 78, 4096: 74 };
const pictureUrl = (i: number, w: Size) => `${BASE}${FILES[i]}&w=${w}&q=${QUALITY[w]}`;

// Water that "breathes" (0-based picture index): top edge, half-width at top, widening toward bottom.
const WATER: Record<number, [number, number, number]> = {
  0: [0.59, 1.0, 0.0], // Open Water
  1: [0.675, 1.0, 0.0], // The Bay
  2: [0.835, 1.0, 0.0], // The Waterfront
  5: [0.735, 0.24, 1.05], // Infinity Pool
};

const START_T = 4.1; // opens on "The Crown"
const DRIFT = 0.085; // pictures / s
const MAX_SPEED = 3.2;
const DRAG_GAIN = 0.008; // speed per px dragged
const FADE_IN = 0.45; // s, better version fading over the shown one
const SHARP_SPEED_LIMIT = 1.4; // no sharp downloads above this speed
const MAX_SHARP_DOWNLOADS = 3;

const VERT = `#version 300 es
in vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }`;

const FRAG = `#version 300 es
precision highp float;
uniform vec2 uRes;
uniform float uF;
uniform float uTime;
uniform float uWaterOn;
uniform sampler2D uA0; uniform sampler2D uB0;
uniform sampler2D uA1; uniform sampler2D uB1;
uniform sampler2D uA2; uniform sampler2D uB2;
uniform vec3 uMix;   // fade-in of the better version (B) per layer
uniform vec3 uSizeA; // texture sizes (px)
uniform vec3 uSizeB;
uniform vec4 uW0; uniform vec4 uW1; uniform vec4 uW2; // water: top, halfWidth, widen, enabled
out vec4 outColor;

// Firm up a picture drawn larger than its file: push away from the 4-neighbour average,
// never past the lightest/darkest neighbour.
vec3 tap(sampler2D t, vec2 uv, float texSize, float sidePx) {
  float pxPerTexel = sidePx / texSize;
  float lod = max(log2(texSize / sidePx) - 0.5, 0.0);
  vec3 c = textureLod(t, uv, lod).rgb;
  float s = 1.4 * smoothstep(0.7, 2.5, pxPerTexel);
  if (s > 0.001) {
    float d = 1.0 / texSize;
    vec3 n1 = textureLod(t, uv + vec2(d, 0.0), 0.0).rgb;
    vec3 n2 = textureLod(t, uv - vec2(d, 0.0), 0.0).rgb;
    vec3 n3 = textureLod(t, uv + vec2(0.0, d), 0.0).rgb;
    vec3 n4 = textureLod(t, uv - vec2(0.0, d), 0.0).rgb;
    vec3 lo = min(min(min(n1, n2), min(n3, n4)), c);
    vec3 hi = max(max(max(n1, n2), max(n3, n4)), c);
    c = clamp(c + s * (c - 0.25 * (n1 + n2 + n3 + n4)), lo, hi);
  }
  return c;
}

// Fine horizontal ripples in the picture's water, fading out toward both edges of its ring.
vec3 water(inout vec2 uv, vec4 w, float sidePx) {
  if (w.w < 0.5 || uWaterOn < 0.5 || uv.y < w.x) return vec3(0.0);
  float hw = w.y + w.z * (uv.y - w.x);
  if (abs(uv.x - 0.5) > hw) return vec3(0.0);
  float ring = max(abs(uv.x - 0.5), abs(uv.y - 0.5)); // 0.25 (inner picture) .. 0.5 (outer edge)
  float fade = smoothstep(0.25, 0.3, ring) * (1.0 - smoothstep(0.45, 0.5, ring))
             * smoothstep(0.0, 0.015, uv.y - w.x);
  if (fade <= 0.0) return vec3(0.0);
  float phase = uv.y * 260.0 + sin(uv.x * 37.0 + uTime * 0.35) * 2.0 - uTime * 0.9;
  uv.x += sin(phase) * fade * 0.45 / sidePx;
  float glint = pow(max(sin(phase * 1.7 + uv.x * 90.0), 0.0), 24.0);
  return vec3(1.0, 0.92, 0.8) * glint * fade * 0.035;
}

vec3 layer(sampler2D a, sampler2D b, float mixB, float sa, float sb, vec4 w, vec2 uv, float sidePx) {
  vec3 glint = water(uv, w, sidePx);
  vec3 c = tap(a, uv, sa, sidePx);
  if (mixB > 0.0) c = mix(c, tap(b, uv, sb, sidePx), mixB);
  return c + glint;
}

float squareMask(vec2 uv, float edge) {
  float d = min(min(uv.x, 1.0 - uv.x), min(uv.y, 1.0 - uv.y));
  return edge <= 0.0 ? step(0.0, d) : smoothstep(0.0, edge, d);
}

void main() {
  vec2 p = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y) - 0.5 * uRes;
  float side0 = max(uRes.x, uRes.y) * exp2(uF);
  vec2 uv0 = p / side0 + 0.5;
  vec2 uv1 = p / (side0 * 0.5) + 0.5;
  vec2 uv2 = p / (side0 * 0.25) + 0.5;
  float e1 = 0.03 * (1.0 - smoothstep(0.72, 1.0, uF)); // closes so k+1 is complete at the handover
  float w1 = squareMask(uv1, e1);
  float w2 = squareMask(uv2, 0.03);
  vec3 c;
  if (w2 >= 1.0) {
    c = layer(uA2, uB2, uMix.z, uSizeA.z, uSizeB.z, uW2, uv2, side0 * 0.25);
  } else {
    if (w1 >= 1.0) c = layer(uA1, uB1, uMix.y, uSizeA.y, uSizeB.y, uW1, uv1, side0 * 0.5);
    else {
      c = layer(uA0, uB0, uMix.x, uSizeA.x, uSizeB.x, uW0, uv0, side0);
      if (w1 > 0.0) c = mix(c, layer(uA1, uB1, uMix.y, uSizeA.y, uSizeB.y, uW1, uv1, side0 * 0.5), w1);
    }
    if (w2 > 0.0) c = mix(c, layer(uA2, uB2, uMix.z, uSizeA.z, uSizeB.z, uW2, uv2, side0 * 0.25), w2);
  }
  outColor = vec4(c, 1.0);
}`;

type Tex = { tex: WebGLTexture; size: Size };
type Upload = { pic: number; size: Size; tex: WebGLTexture; bitmap: ImageBitmap; row: number };
type Pic = {
  shown: Tex | null; // fully displayed version
  next: Tex | null; // better version fading in
  fadeStart: number;
  t1024: Tex | null;
  sharp: Tex | null;
  loading1024: AbortController | null;
  loadingSharp: AbortController | null;
};

export default function SkyDive({ onReady }: { onReady?: () => void }) {
  const canvasRef = React.useRef<HTMLCanvasElement>(null);
  const [progress, setProgress] = React.useState(0);
  const [ready, setReady] = React.useState(false);
  const onReadyRef = React.useRef(onReady);

  React.useEffect(() => {
    onReadyRef.current = onReady;
  });

  React.useEffect(() => {
    const canvas = canvasRef.current;
    const host = canvas?.parentElement; // the hero: drag, resize and visibility are all measured on it
    const gl = canvas?.getContext('webgl2', { antialias: false, alpha: false, powerPreference: 'high-performance' });
    if (!canvas || !host || !gl || gl.isContextLost()) return undefined; // no WebGL2: hero keeps its dark background

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isPhone = window.matchMedia('(pointer: coarse)').matches && Math.max(screen.width, screen.height) < 1000;
    let alive = true;

    // ---------- GL setup ----------
    const shaders: WebGLShader[] = [];
    const compile = (type: number, src: string) => {
      const sh = gl.createShader(type)!;
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      shaders.push(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) console.error('SkyDive shader:', gl.getShaderInfoLog(sh));
      return sh;
    };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      console.error('SkyDive program:', gl.getProgramInfoLog(prog));
      return undefined; // fail soft: the hero shows its dark background instead of crashing the page
    }
    gl.useProgram(prog);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const aPos = gl.getAttribLocation(prog, 'aPos');
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);
    const U = (name: string) => gl.getUniformLocation(prog, name);
    const uRes = U('uRes'), uF = U('uF'), uTime = U('uTime'), uWaterOn = U('uWaterOn');
    const uMix = U('uMix'), uSizeA = U('uSizeA'), uSizeB = U('uSizeB');
    const uW = [U('uW0'), U('uW1'), U('uW2')];
    ['uA0', 'uB0', 'uA1', 'uB1', 'uA2', 'uB2'].forEach((n, i) => gl.uniform1i(U(n), i));
    gl.uniform1f(uWaterOn, reduce ? 0 : 1);

    // Texture pools per size: textures are recycled, never deleted (4096 ones are expensive to allocate).
    const pool: Record<Size, WebGLTexture[]> = { 512: [], 1024: [], 2048: [], 4096: [] };
    const levels = (s: Size) => Math.log2(s) + 1;
    const allTextures: WebGLTexture[] = [];
    const createTex = (size: Size) => {
      const tex = gl.createTexture()!;
      allTextures.push(tex);
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texStorage2D(gl.TEXTURE_2D, levels(size), gl.RGBA8, size, size);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      return tex;
    };
    const takeTex = (size: Size) => pool[size].pop() ?? createTex(size);
    const giveTex = (t: Tex | null) => {
      if (t) pool[t.size].push(t.tex);
    };

    // ---------- canvas size ----------
    let W = 1, H = 1, sharpSize: Size = 1024;
    const resize = () => {
      const cssW = host.clientWidth, cssH = host.clientHeight;
      let dpr = Math.min(window.devicePixelRatio || 1, 2);
      while (dpr > 0.5 && cssW * cssH * dpr * dpr > 9.5e6) dpr -= 0.25;
      W = Math.max(1, Math.round(cssW * dpr));
      H = Math.max(1, Math.round(cssH * dpr));
      canvas.width = W;
      canvas.height = H;
      gl.viewport(0, 0, W, H);
      sharpSize = W > 1100 && !isPhone ? 4096 : W > 560 ? 2048 : 1024;
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(host);

    // ---------- pictures ----------
    const pics: Pic[] = Array.from({ length: N }, () => ({
      shown: null, next: null, fadeStart: 0, t1024: null, sharp: null, loadingSharp: null, loading1024: null,
    }));
    const fetchBitmap = async (url: string, signal?: AbortSignal) => {
      const res = await fetch(url, { signal, mode: 'cors' });
      if (!res.ok) throw new Error(String(res.status));
      return createImageBitmap(await res.blob());
    };
    let clock = 0; // s, render clock
    const present = (i: number, t: Tex) => {
      const p = pics[i];
      if (!p.shown) {
        p.shown = t;
        return;
      }
      if (p.next) p.shown = p.next; // a newer one arrives mid-fade: settle the previous one
      p.next = t;
      p.fadeStart = clock;
    };
    // Only ever step down when a picture is far away (released), so no visible swap.
    const fallBack = (i: number) => {
      const p = pics[i];
      const best = p.sharp ?? p.t1024 ?? base512[i];
      p.shown = best;
      p.next = null;
    };

    // 512 px of every picture before the dive opens.
    const base512: Tex[] = new Array(N);
    let loaded512 = 0;
    const preloadAbort = new AbortController();
    FILES.forEach((_, i) =>
      fetchBitmap(pictureUrl(i, 512), preloadAbort.signal)
        .then((bmp) => {
          if (!alive) return;
          const tex = takeTex(512);
          gl.bindTexture(gl.TEXTURE_2D, tex);
          gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, gl.RGBA, gl.UNSIGNED_BYTE, bmp);
          gl.generateMipmap(gl.TEXTURE_2D);
          bmp.close();
          base512[i] = { tex, size: 512 };
          if (!pics[i].shown) pics[i].shown = base512[i];
          loaded512++;
          setProgress(loaded512 / N);
          if (loaded512 === N) {
            setReady(true);
            onReadyRef.current?.();
            wake();
          }
        })
        .catch(() => {}),
    );
    // Pre-create a few 4096 textures while the loader is up (allocation can stall a frame). ~90 MB each, so only when used.
    if ((sharpSize as Size) === 4096) for (let i = 0; i < 5; i++) pool[4096].push(createTex(4096));

    // Large uploads: one strip per frame, then mipmaps one frame later; shown only when complete.
    const uploads: Upload[] = [];
    const pumpUploads = (dt: number) => {
      const job = uploads[0];
      if (!job) return;
      if (job.row >= job.size) {
        // ponytail: generateMipmap in one GPU call instead of the spec's banded half-size build; split it if it shows in traces
        gl.bindTexture(gl.TEXTURE_2D, job.tex);
        gl.generateMipmap(gl.TEXTURE_2D);
        uploads.shift();
        job.bitmap.close();
        const p = pics[job.pic];
        if (!alive) return;
        p.sharp = { tex: job.tex, size: job.size };
        p.loadingSharp = null;
        present(job.pic, p.sharp);
        return;
      }
      const rowsPerStrip = job.size === 4096 ? 128 : 256;
      const strips = dt > 0.012 ? 2 : 1; // 60 Hz screens get two strips per frame
      gl.bindTexture(gl.TEXTURE_2D, job.tex);
      for (let s = 0; s < strips && job.row < job.size; s++) {
        gl.pixelStorei(gl.UNPACK_SKIP_ROWS, job.row);
        gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, job.row, job.size, rowsPerStrip, gl.RGBA, gl.UNSIGNED_BYTE, job.bitmap);
        job.row += rowsPerStrip;
      }
      gl.pixelStorei(gl.UNPACK_SKIP_ROWS, 0);
    };

    // ---------- motion ----------
    let T = START_T, v = reduce ? 0 : DRIFT, dir = 1;
    const push = (amount: number) => {
      v = Math.max(-MAX_SPEED, Math.min(MAX_SPEED, v + amount));
      if (amount !== 0) dir = Math.sign(amount);
      wake();
    };
    const ring = (i: number) => ((i % N) + N) % N;
    const ringDist = (i: number, k: number) => {
      let d = ring(i - k);
      if (d > N / 2) d -= N;
      return d;
    };

    // ---------- streaming around the current position ----------
    let streamTimer = 0;
    let busy1024 = false;
    const stream = () => {
      const k = ring(Math.floor(T));
      // 1024 px: 9 ahead, 5 behind, one at a time, nearest first; dropped beyond 13.
      for (let i = 0; i < N; i++) {
        const d = Math.abs(ringDist(i, k));
        const p = pics[i];
        if (d > 13 && p.t1024) {
          if (p.shown === p.t1024 || p.next === p.t1024) {
            p.shown = base512[i];
            p.next = null;
          }
          giveTex(p.t1024);
          p.t1024 = null;
        }
      }
      if (!busy1024) {
        const wanted: number[] = [];
        for (let d = 0; d <= 9; d++) {
          wanted.push(ring(k + d * dir));
          if (d >= 1 && d <= 5) wanted.push(ring(k - d * dir));
        }
        const target = wanted.find((i) => !pics[i].t1024 && !pics[i].sharp);
        if (target !== undefined) {
          busy1024 = true;
          const ctl = new AbortController();
          pics[target].loading1024 = ctl;
          fetchBitmap(pictureUrl(target, 1024), ctl.signal)
            .then((bmp) => {
              if (!alive) return;
              const tex = takeTex(1024);
              gl.bindTexture(gl.TEXTURE_2D, tex);
              gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, gl.RGBA, gl.UNSIGNED_BYTE, bmp);
              gl.generateMipmap(gl.TEXTURE_2D);
              bmp.close();
              const p = pics[target];
              p.t1024 = { tex, size: 1024 };
              if (!p.sharp) present(target, p.t1024);
            })
            .catch(() => {})
            .finally(() => {
              pics[target].loading1024 = null;
              busy1024 = false;
            });
        }
      }

      if (sharpSize === 1024) return;
      // Release sharp versions far away; let go of downloads more than 4 behind.
      const keep = sharpSize === 2048 ? 6 : 3;
      for (let i = 0; i < N; i++) {
        const p = pics[i];
        const d = ringDist(i, k) * dir; // >0 ahead in travel direction
        if (p.sharp && Math.abs(d) > keep) {
          const s = p.sharp;
          p.sharp = null;
          fallBack(i);
          giveTex(s);
        }
        if (p.loadingSharp && d < -4) {
          p.loadingSharp.abort();
          p.loadingSharp = null;
        }
      }
      // Sharp set: on screen, next three in the direction of travel, one behind. Not while diving fast.
      if (Math.abs(v) > SHARP_SPEED_LIMIT) return;
      const active = pics.filter((p) => p.loadingSharp).length;
      let free = MAX_SHARP_DOWNLOADS - active;
      for (const d of [0, 1, 2, 3, -1]) {
        if (free <= 0) break;
        const i = ring(k + d * dir);
        const p = pics[i];
        if (p.sharp || p.loadingSharp || uploads.some((u) => u.pic === i)) continue;
        free--;
        const ctl = new AbortController();
        p.loadingSharp = ctl;
        const size = sharpSize;
        fetchBitmap(pictureUrl(i, size), ctl.signal)
          .then((bitmap) => {
            if (!alive || ctl.signal.aborted) {
              bitmap.close();
              return;
            }
            uploads.push({ pic: i, size, tex: takeTex(size), bitmap, row: 0 });
            wake();
          })
          .catch(() => {
            if (p.loadingSharp === ctl) p.loadingSharp = null;
          });
      }
    };

    // ---------- input: mouse drag (wheel and touch keep scrolling the page) ----------
    let dragY: number | null = null;
    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      if ((e.target as Element).closest('a, button, input, textarea, [data-no-dive]')) return;
      dragY = e.clientY;
      host.style.cursor = 'grabbing';
    };
    const onMove = (e: PointerEvent) => {
      if (dragY === null) return;
      push((dragY - e.clientY) * DRAG_GAIN); // upward = dive in
      dragY = e.clientY;
    };
    const onUp = () => {
      if (dragY === null) return;
      dragY = null;
      host.style.cursor = 'grab';
    };
    host.style.cursor = 'grab';
    host.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);

    // ---------- frame loop (paused while the hero is off screen) ----------
    let raf = 0, last = 0, visible = true;
    const frame = (now: number) => {
      raf = 0;
      if (!alive || !visible) return;
      const dt = Math.min(0.05, Math.max(0.001, (now - (last || now)) / 1000));
      last = now;
      clock += dt;

      if (loaded512 === N) {
        const target = reduce ? 0 : DRIFT * dir;
        const rate = Math.abs(v) > Math.abs(target) ? 1.6 : 0.8;
        v += (target - v) * (1 - Math.exp(-rate * dt));
        T += v * dt;
      }
      pumpUploads(dt);
      streamTimer -= dt;
      if (streamTimer <= 0 && loaded512 === N) {
        streamTimer = 0.1;
        stream();
      }

      const k = Math.floor(T);
      const f = T - k;
      const mix = [0, 0, 0], sizeA = [512, 512, 512], sizeB = [512, 512, 512];
      for (let L = 0; L < 3; L++) {
        const i = ring(k + L);
        const p = pics[i];
        let a = p.shown ?? base512[i];
        let b = p.next;
        if (b) {
          const m = (clock - p.fadeStart) / FADE_IN;
          if (m >= 1) {
            p.shown = b;
            p.next = null;
            a = b;
            b = null;
          } else mix[L] = Math.max(0, m * m * (3 - 2 * m));
        }
        if (!a) continue;
        gl.activeTexture(gl.TEXTURE0 + L * 2);
        gl.bindTexture(gl.TEXTURE_2D, a.tex);
        gl.activeTexture(gl.TEXTURE0 + L * 2 + 1);
        gl.bindTexture(gl.TEXTURE_2D, (b ?? a).tex);
        sizeA[L] = a.size;
        sizeB[L] = (b ?? a).size;
        const w = WATER[i];
        gl.uniform4f(uW[L], w ? w[0] : 0, w ? w[1] : 0, w ? w[2] : 0, w ? 1 : 0);
      }
      gl.uniform2f(uRes, W, H);
      gl.uniform1f(uF, f);
      gl.uniform1f(uTime, clock);
      gl.uniform3f(uMix, mix[0], mix[1], mix[2]);
      gl.uniform3f(uSizeA, sizeA[0], sizeA[1], sizeA[2]);
      gl.uniform3f(uSizeB, sizeB[0], sizeB[1], sizeB[2]);
      if (loaded512 === N) gl.drawArrays(gl.TRIANGLES, 0, 3);

      // Keep running while moving, uploading or fading; a still, reduced-motion view sleeps.
      const busy = Math.abs(v) > 1e-4 || uploads.length > 0 || pics.some((p) => p.next) || !reduce;
      if (busy) raf = requestAnimationFrame(frame);
    };
    const wake = () => {
      if (!raf && alive && visible) {
        last = 0;
        raf = requestAnimationFrame(frame);
      }
    };
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) wake();
    });
    io.observe(host);
    wake();

    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      preloadAbort.abort();
      pics.forEach((p) => {
        p.loading1024?.abort();
        p.loadingSharp?.abort();
      });
      uploads.forEach((u) => u.bitmap.close());
      host.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      host.style.cursor = '';
      // Free GPU memory but keep the context: React may mount again on the same canvas (dev Strict Mode, hot reload).
      allTextures.forEach((t) => gl.deleteTexture(t));
      gl.deleteBuffer(buf);
      gl.deleteProgram(prog);
      shaders.forEach((sh) => gl.deleteShader(sh));
    };
  }, []);

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="absolute inset-0 w-full h-full pointer-events-none transition-opacity duration-1000"
        style={{ opacity: ready ? 1 : 0, zIndex: 0 }}
      />
      {/* Loading hairline: fills as the 33 pictures arrive */}
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 -translate-x-1/2 w-[160px] h-px bg-white/15 transition-opacity duration-1000"
        style={{ opacity: ready ? 0 : 1 }}
      >
        <div className="h-full bg-white/80 origin-left transition-transform duration-300" style={{ transform: `scaleX(${progress})` }} />
      </div>
    </>
  );
}
