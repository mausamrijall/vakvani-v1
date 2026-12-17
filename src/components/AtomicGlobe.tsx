"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import {
  COAST_RUNS,
  GRID_COLS,
  GRID_ROWS,
  LANGUAGE_SPOTS,
  type GlobePlaceSpot,
} from "@/data/globeCoastline";

/* ------------------------------------------------------------------ *
 * Coastline & land dot field
 * ------------------------------------------------------------------ */

const RUN_ALPHABET =
  "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ$~";
let runDigits: Record<string, number> | null = null;

function digitOf(ch: string): number {
  if (!runDigits) {
    runDigits = {};
    for (let i = 0; i < RUN_ALPHABET.length; i++) {
      runDigits[RUN_ALPHABET[i]] = i;
    }
  }
  return runDigits[ch] ?? 0;
}

function inflateCoastGrid(): Uint8Array {
  const cells = new Uint8Array(GRID_COLS * GRID_ROWS);
  const serpentine = new Uint8Array(GRID_COLS * GRID_ROWS);
  let cursor = 0;
  let write = 0;
  let value = 0;

  while (cursor < COAST_RUNS.length && write < serpentine.length) {
    let run = 0;
    let shift = 0;
    let digit = 0;
    do {
      digit = digitOf(COAST_RUNS[cursor++]);
      run |= (digit & 31) << shift;
      shift += 5;
    } while ((digit & 32) !== 0 && cursor < COAST_RUNS.length);
    const stop = Math.min(write + run, serpentine.length);
    if (value) serpentine.fill(1, write, stop);
    write = stop;
    value ^= 1;
  }

  let read = 0;
  for (let row = 0; row < GRID_ROWS; row++) {
    const base = row * GRID_COLS;
    if (row & 1) {
      for (let col = GRID_COLS - 1; col >= 0; col--) {
        cells[base + col] = serpentine[read++];
      }
    } else {
      for (let col = 0; col < GRID_COLS; col++) {
        cells[base + col] = serpentine[read++];
      }
    }
  }
  return cells;
}

function buildProximityField(cells: Uint8Array): Float32Array {
  const W = GRID_COLS;
  const H = GRID_ROWS;
  const FAR = 1e6;
  const ORTHO = 1;
  const DIAG = 1.41421356;

  const sweep = (target: number) => {
    const d = new Float32Array(W * H);
    for (let i = 0; i < d.length; i++) {
      d[i] = cells[i] === target ? 0 : FAR;
    }
    const wrapCol = (c: number) => (c < 0 ? c + W : c >= W ? c - W : c);
    const relax = (i: number, j: number, cost: number) => {
      const v = d[j] + cost;
      if (v < d[i]) d[i] = v;
    };

    for (let y = 0; y < H; y++) {
      for (let x = 0; x < W; x++) {
        const i = y * W + x;
        const l = y * W + wrapCol(x - 1);
        relax(i, l, ORTHO);
        if (y > 0) {
          const up = (y - 1) * W;
          relax(i, up + x, ORTHO);
          relax(i, up + wrapCol(x - 1), DIAG);
          relax(i, up + wrapCol(x + 1), DIAG);
        }
      }
    }

    for (let y = H - 1; y >= 0; y--) {
      for (let x = W - 1; x >= 0; x--) {
        const i = y * W + x;
        const r = y * W + wrapCol(x + 1);
        relax(i, r, ORTHO);
        if (y < H - 1) {
          const dn = (y + 1) * W;
          relax(i, dn + x, ORTHO);
          relax(i, dn + wrapCol(x - 1), DIAG);
          relax(i, dn + wrapCol(x + 1), DIAG);
        }
      }
    }
    return d;
  };

  const toWater = sweep(0);
  const toLand = sweep(1);
  const field = new Float32Array(W * H);
  for (let i = 0; i < field.length; i++) {
    field[i] = cells[i] ? toWater[i] - 0.5 : 0.5 - toLand[i];
  }
  return field;
}

let cachedField: Float32Array | null = null;
function proximityField(): Float32Array {
  if (!cachedField) {
    try {
      cachedField = buildProximityField(inflateCoastGrid());
    } catch {
      cachedField = new Float32Array(GRID_COLS * GRID_ROWS);
    }
  }
  return cachedField;
}

const DEG = Math.PI / 180;
const TAU = Math.PI * 2;
const clamp = (v: number, lo: number, hi: number) =>
  v < lo ? lo : v > hi ? hi : v;

function inlandDepth(u: number, v: number): number {
  const field = proximityField();
  const fx = u * GRID_COLS - 0.5;
  const fy = v * GRID_ROWS - 0.5;
  const x0 = Math.floor(fx);
  const y0 = Math.floor(fy);
  const tx = fx - x0;
  const ty = fy - y0;
  const col = (c: number) => ((c % GRID_COLS) + GRID_COLS) % GRID_COLS;
  const row = (r: number) => (r < 0 ? 0 : r >= GRID_ROWS ? GRID_ROWS - 1 : r);
  const xa = col(x0);
  const xb = col(x0 + 1);
  const ya = row(y0) * GRID_COLS;
  const yb = row(y0 + 1) * GRID_COLS;
  const top = field[ya + xa] * (1 - tx) + field[ya + xb] * tx;
  const bottom = field[yb + xa] * (1 - tx) + field[yb + xb] * tx;
  return top * (1 - ty) + bottom * ty;
}

function unitFromGeo(
  latDeg: number,
  lngDeg: number,
  out?: THREE.Vector3,
): THREE.Vector3 {
  const lat = latDeg * DEG;
  const lng = lngDeg * DEG;
  const band = Math.cos(lat);
  const v = out || new THREE.Vector3();
  return v.set(Math.sin(lng) * band, Math.sin(lat), Math.cos(lng) * band);
}

function makeRandom(seed: number) {
  let state = seed >>> 0 || 1;
  return () => {
    state ^= state << 13;
    state ^= state >>> 17;
    state ^= state << 5;
    state >>>= 0;
    return state / 4294967296;
  };
}

function scatterLandDots(targetDots: number) {
  const landShare = 0.292;
  const sphereDots = Math.max(64, Math.round(targetDots / landShare));
  const spacing = Math.sqrt((4 * Math.PI) / sphereDots);
  const rings = Math.max(3, Math.round(Math.PI / spacing));
  const random = makeRandom(2654435769 ^ sphereDots);
  const coords: number[] = [];
  const seeds: number[] = [];
  const coastal: number[] = [];
  const COAST_CELLS = 6;

  for (let ring = 0; ring < rings; ring++) {
    const theta = (Math.PI * (ring + 0.5)) / rings;
    const band = Math.sin(theta);
    const perRing = Math.max(1, Math.round((TAU * band) / spacing));
    const phase = random() * TAU;
    const dTheta = Math.PI / rings;
    const dPhi = TAU / perRing;

    for (let step = 0; step < perRing; step++) {
      const t = theta + (random() - 0.5) * dTheta * 0.85;
      const p = phase + (step + (random() - 0.5) * 0.85) * dPhi;
      const sinT = Math.sin(t);
      const x = sinT * Math.sin(p);
      const y = Math.cos(t);
      const z = sinT * Math.cos(p);
      const u = 0.5 + Math.atan2(x, z) / TAU;
      const v = clamp(0.5 - Math.asin(clamp(y, -1, 1)) / Math.PI, 0, 1);
      const depth = inlandDepth(u - Math.floor(u), v);
      if (depth <= 0) continue;
      coords.push(x, y, z);
      seeds.push(random() * 512);
      coastal.push(clamp(depth / COAST_CELLS, 0, 1));
    }
  }

  return {
    position: new Float32Array(coords),
    seed: new Float32Array(seeds),
    coast: new Float32Array(coastal),
    count: seeds.length,
  };
}

/* ------------------------------------------------------------------ *
 * Shaders
 * ------------------------------------------------------------------ */

const FIELD_VERTEX = `
attribute float aSeed;
attribute float aCoast;
uniform float uTime;
uniform float uProgress;
uniform float uFormation;
uniform vec3  uSweepAxis;
uniform float uDotSize;
uniform float uSizeJitter;
uniform float uCoastLift;
uniform float uBackFade;
uniform float uCursorMode;
uniform vec3  uCursor;
uniform float uCursorGain;
uniform float uReach;
uniform float uWaveLength;
uniform float uWaveSpeed;
uniform float uCrest;
uniform float uSwell;
uniform float uGlow;
uniform vec3  uDrift;
varying float vHeat;
varying float vFade;
varying float vGrain;
varying float vPx;

float noise1(float s) {
  return fract(sin(s * 78.233 + 12.9898) * 43758.5453);
}

void main() {
  vec3 nrm = normalize(position);
  float rA = noise1(aSeed);
  float rB = noise1(aSeed + 4.77);
  float rC = noise1(aSeed + 9.13);

  float radius = 1.0;
  float spread = 0.0;
  float born = 1.0;

  if (uFormation < 0.5) {
    float key = 0.5 - 0.5 * dot(nrm, uSweepAxis);
    float t = clamp((uProgress - key * 0.72) / 0.28, 0.0, 1.0);
    float e = 1.0 - pow(1.0 - t, 3.0);
    radius = mix(0.82, 1.0, e) + sin(e * 3.14159) * 0.045;
    born = smoothstep(0.0, 0.35, t);
  } else {
    born = uProgress;
  }

  vec3 wander = normalize(vec3(rA, rB, rC) - 0.5);
  vec3 pos = normalize(nrm + wander * spread) * radius;

  float heat = 0.0;
  float swell = 1.0;
  if (uCursorMode < 2.5 && uCursorGain > 0.002) {
    float ang = acos(clamp(dot(nrm, uCursor), -1.0, 1.0));
    float env = 1.0 - smoothstep(0.0, uReach, ang);
    env *= env;
    float amp = env * uCursorGain;
    if (uCursorMode < 0.5) {
      float wave = sin(ang / max(uWaveLength, 0.02) * 6.2831853 - uTime * uWaveSpeed * 6.2831853);
      pos += nrm * wave * amp * uCrest;
      heat = max(0.0, wave) * amp;
      swell = 1.0 + max(0.0, wave) * amp * uSwell;
    } else if (uCursorMode < 1.5) {
      float breathe = 0.78 + 0.22 * sin(uTime * 1.7);
      heat = amp * breathe;
      swell = 1.0 + heat * uSwell * 0.6;
    } else {
      vec3 tangent = uDrift - dot(uDrift, nrm) * nrm;
      pos += tangent * amp * uCrest * 8.0;
      heat = amp * clamp(length(uDrift) * 24.0, 0.0, 1.0);
      swell = 1.0 + heat * uSwell * 0.5;
    }
  }

  vec4 mv = modelViewMatrix * vec4(pos, 1.0);
  gl_Position = projectionMatrix * mv;

  float shore = mix(1.0 + uCoastLift * 0.9, 1.0 - uCoastLift * 0.35, aCoast);
  float jitter = 1.0 + (rB - 0.5) * 2.0 * uSizeJitter;
  float breath = 0.88 + 0.12 * sin(uTime * 1.9 + rA * 21.0);
  gl_PointSize = max(0.0, uDotSize * jitter * shore * swell * breath * (2.0 / -mv.z));

  vPx = gl_PointSize;
  float facing = normalize(normalMatrix * nrm).z;
  vFade = mix(uBackFade, 1.0, smoothstep(-0.22, 0.28, facing)) * born;
  vHeat = clamp(heat * uGlow, 0.0, 1.0);
  vGrain = 0.45 + 0.55 * rC;
}
`;

const FIELD_FRAGMENT = `
uniform vec3  uInk;
uniform float uInkAlpha;
uniform vec3  uTint;
varying float vHeat;
varying float vFade;
varying float vGrain;
varying float vPx;

void main() {
  float r = length(gl_PointCoord - vec2(0.5));
  float edge = 1.2 / max(vPx, 1.0);
  float disc = 1.0 - smoothstep(0.5 - edge, 0.5, r);
  if (disc <= 0.0) discard;
  vec3 rgb = mix(uInk, uTint, vHeat);
  float a = disc * uInkAlpha * vGrain * vFade * (1.0 + vHeat * 0.85);
  gl_FragColor = vec4(rgb, clamp(a, 0.0, 1.0));
}
`;

const ROUTE_VERTEX = `
attribute float aStep;
attribute float aOffset;
uniform float uTime;
uniform float uSpeed;
uniform float uTrail;
uniform float uSize;
varying float vComet;
varying float vFront;
varying float vPx;

void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * mv;
  float head = fract(uTime * uSpeed + aOffset);
  float behind = head - aStep;
  if (behind < 0.0) behind += 1.0;
  vComet = pow(clamp(1.0 - behind / max(uTrail, 0.01), 0.0, 1.0), 2.5);
  vFront = smoothstep(-0.05, 0.25, normalize(normalMatrix * normalize(position)).z);
  gl_PointSize = max(0.0, uSize * (0.8 + 1.0 * vComet) * (2.0 / -mv.z));
  vPx = gl_PointSize;
}
`;

const ROUTE_FRAGMENT = `
uniform vec3  uColor;
uniform float uRest;
uniform float uProgress;
varying float vComet;
varying float vFront;
varying float vPx;

void main() {
  float r = length(gl_PointCoord - vec2(0.5));
  float edge = 1.3 / max(vPx, 1.0);
  float disc = 1.0 - smoothstep(0.5 - edge, 0.5, r);
  if (disc <= 0.0) discard;
  float a = (uRest + vComet * (1.0 - uRest)) * disc * vFront * uProgress;
  gl_FragColor = vec4(uColor, clamp(a, 0.0, 1.0));
}
`;

/* ------------------------------------------------------------------ *
 * Runtime
 * ------------------------------------------------------------------ */

const CAMERA_FOV = 45;
const CAMERA_Z = 3.5;
const SWEEP_AXIS = new THREE.Vector3(-0.78, 0.46, 0.42).normalize();

interface GlobeConfig {
  ink: string;
  tint: string;
  accent: string;
  backFade: number;
  dotSize: number;
  sizeJitter: number;
  coastLift: number;
  dotTarget: number;
  spin: number;
  tilt: number;
  startLng: number;
  zoom: number;
  allowTiltDrag: boolean;
  tiltRange: number;
  entranceSeconds: number;
  reach: number;
  waveLength: number;
  waveSpeed: number;
  crest: number;
  swell: number;
  glow: number;
  routeAltitude: number;
  routeSpeed: number;
  routeTrail: number;
  routeDots: number;
  routeSize: number;
  routeRest: number;
  places: GlobePlaceSpot[];
  focus: number;
  onBackdropPress: () => void;
}

class GlobeRuntime {
  private host: HTMLElement;
  private cfg: GlobeConfig;
  private renderer: THREE.WebGLRenderer;
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private pivot: THREE.Group;
  private routeGroup: THREE.Group;
  private field: THREE.Points | null = null;
  private fieldMaterial: THREE.ShaderMaterial;
  private fieldUniforms: Record<string, THREE.IUniform>;
  private routeMaterial: THREE.ShaderMaterial;
  private routeUniforms: Record<string, THREE.IUniform>;
  private width = 1;
  private height = 1;
  private places: { vec: THREE.Vector3; node: HTMLElement | null }[] = [];
  private progress = 0;
  private elapsed = 0;
  private spinAngle = 0;
  private tiltAngle = 0;
  private scale = 1;
  private flingX = 0;
  private dragging = false;
  private dragFrom = { x: 0, y: 0 };
  private pointerInside = false;
  private pointerUV = { x: -1, y: -1 };
  private cursorGain = 0;
  private contactLocal = new THREE.Vector3(0, 0, 1);
  private lastWorldHit: THREE.Vector3 | null = null;
  private drift = new THREE.Vector3();
  private visible = true;
  private raf: number | null = null;
  private last: number | null = null;
  private ray = new THREE.Raycaster();
  private ndc = new THREE.Vector2();
  private localRay = new THREE.Ray();
  private unitSphere = new THREE.Sphere(new THREE.Vector3(0, 0, 0), 1);
  private inverse = new THREE.Matrix4();
  private hit = new THREE.Vector3();
  private scratchA = new THREE.Vector3();
  private scratchB = new THREE.Vector3();
  private scratchC = new THREE.Vector3();
  private pivotOrigin = new THREE.Vector3();
  private scratchQ = new THREE.Quaternion();
  private resizeWatcher: ResizeObserver;
  private viewWatcher: IntersectionObserver;

  constructor(host: HTMLElement, cfg: GlobeConfig) {
    this.host = host;
    this.cfg = cfg;
    this.measure();

    this.renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setSize(this.width, this.height);
    this.renderer.domElement.style.display = "block";
    this.renderer.domElement.style.touchAction = "pan-x pan-y";
    host.appendChild(this.renderer.domElement);

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(
      CAMERA_FOV,
      this.width / this.height,
      0.1,
      80,
    );
    this.camera.position.z = CAMERA_Z;

    this.pivot = new THREE.Group();
    this.pivot.rotation.order = "XYZ";
    this.scene.add(this.pivot);

    this.routeGroup = new THREE.Group();
    this.routeGroup.renderOrder = 2;
    this.pivot.add(this.routeGroup);

    this.fieldUniforms = {
      uTime: { value: 0 },
      uProgress: { value: 0 },
      uFormation: { value: 0 },
      uSweepAxis: { value: SWEEP_AXIS.clone() },
      uDotSize: { value: cfg.dotSize },
      uSizeJitter: { value: cfg.sizeJitter },
      uCoastLift: { value: cfg.coastLift },
      uBackFade: { value: cfg.backFade },
      uCursorMode: { value: 0 },
      uCursor: { value: new THREE.Vector3(0, 0, 1) },
      uCursorGain: { value: 0 },
      uReach: { value: cfg.reach },
      uWaveLength: { value: cfg.waveLength },
      uWaveSpeed: { value: cfg.waveSpeed },
      uCrest: { value: cfg.crest },
      uSwell: { value: cfg.swell },
      uGlow: { value: cfg.glow },
      uDrift: { value: new THREE.Vector3() },
      uInk: { value: new THREE.Color(cfg.ink) },
      uInkAlpha: { value: 1 },
      uTint: { value: new THREE.Color(cfg.tint) },
    };

    this.fieldMaterial = new THREE.ShaderMaterial({
      uniforms: this.fieldUniforms,
      vertexShader: FIELD_VERTEX,
      fragmentShader: FIELD_FRAGMENT,
      transparent: true,
      depthWrite: false,
      blending: THREE.NormalBlending,
    });

    this.routeUniforms = {
      uTime: { value: 0 },
      uSpeed: { value: cfg.routeSpeed },
      uTrail: { value: cfg.routeTrail },
      uSize: { value: cfg.routeSize },
      uRest: { value: cfg.routeRest },
      uProgress: { value: 0 },
      uColor: { value: new THREE.Color(cfg.accent) },
    };

    this.routeMaterial = new THREE.ShaderMaterial({
      uniforms: this.routeUniforms,
      vertexShader: ROUTE_VERTEX,
      fragmentShader: ROUTE_FRAGMENT,
      transparent: true,
      depthWrite: false,
      blending: THREE.NormalBlending,
    });

    this.spinAngle = -(cfg.startLng || 0) * DEG;
    this.tiltAngle = (cfg.tilt || 0) * DEG;
    this.pivot.rotation.set(this.tiltAngle, this.spinAngle, 0);

    this.bindPointer();
    this.resizeWatcher = new ResizeObserver(() => this.resize());
    this.resizeWatcher.observe(host);

    this.viewWatcher = new IntersectionObserver((entries) => {
      const seen = entries[0]?.isIntersecting ?? false;
      this.visible = seen;
    });
    this.viewWatcher.observe(host);

    this.apply(cfg);
    this.buildField();
    this.buildRoutes();
    this.raf = requestAnimationFrame(this.tick);
  }

  apply(cfg: GlobeConfig) {
    this.cfg = cfg;
    this.fieldUniforms.uInk.value.set(cfg.ink);
    this.fieldUniforms.uTint.value.set(cfg.tint);
    this.fieldUniforms.uBackFade.value = cfg.backFade;
    this.fieldUniforms.uDotSize.value = cfg.dotSize;
    this.fieldUniforms.uSizeJitter.value = cfg.sizeJitter;
    this.fieldUniforms.uCoastLift.value = cfg.coastLift;
    this.fieldUniforms.uReach.value = cfg.reach;
    this.fieldUniforms.uWaveLength.value = cfg.waveLength;
    this.fieldUniforms.uWaveSpeed.value = cfg.waveSpeed;
    this.fieldUniforms.uCrest.value = cfg.crest;
    this.fieldUniforms.uSwell.value = cfg.swell;
    this.fieldUniforms.uGlow.value = cfg.glow;

    this.routeUniforms.uColor.value.set(cfg.accent);
    this.routeUniforms.uSpeed.value = cfg.routeSpeed;
    this.routeUniforms.uTrail.value = cfg.routeTrail;
    this.routeUniforms.uSize.value = cfg.routeSize;
    this.routeUniforms.uRest.value = cfg.routeRest;
  }

  setPlaces(list: GlobePlaceSpot[]) {
    const radius = 1.02;
    this.places = list.map((p) => ({
      vec: unitFromGeo(p.lat, p.lng).multiplyScalar(radius),
      node: null,
    }));
  }

  setPlaceNodes(nodes: (HTMLElement | null)[]) {
    for (let i = 0; i < this.places.length; i++) {
      this.places[i].node = nodes[i] || null;
    }
  }

  buildField() {
    this.disposeField();
    const handheld =
      typeof navigator !== "undefined" &&
      /Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent || "");
    const count = handheld
      ? Math.round(this.cfg.dotTarget * 0.5)
      : this.cfg.dotTarget;
    const data = scatterLandDots(Math.max(1200, count));
    if (!data.count) return;

    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(data.position, 3));
    geo.setAttribute("aSeed", new THREE.BufferAttribute(data.seed, 1));
    geo.setAttribute("aCoast", new THREE.BufferAttribute(data.coast, 1));
    geo.setDrawRange(0, data.count);

    this.field = new THREE.Points(geo, this.fieldMaterial);
    this.field.frustumCulled = false;
    this.field.renderOrder = 1;
    this.pivot.add(this.field);
  }

  buildRoutes() {
    this.disposeRoutes();
    const pts = this.cfg.places;
    if (pts.length < 2) return;

    const pairs: [number, number][] = [];
    for (let a = 0; a < pts.length; a++) {
      pairs.push([a, (a + 1) % pts.length]);
    }

    const samples = this.cfg.routeDots;
    const start = new THREE.Vector3();
    const end = new THREE.Vector3();

    pairs.forEach(([a, b], index) => {
      unitFromGeo(pts[a].lat, pts[a].lng, start);
      unitFromGeo(pts[b].lat, pts[b].lng, end);
      const sweep = Math.acos(clamp(start.dot(end), -1, 1));
      const lift = 0.05 + (sweep / Math.PI) * this.cfg.routeAltitude;
      const phase = index / pairs.length;
      const xyz = new Float32Array(samples * 3);
      const steps = new Float32Array(samples);
      const offsets = new Float32Array(samples);

      for (let s = 0; s < samples; s++) {
        const t = s / (samples - 1);
        let x: number;
        let y: number;
        let z: number;
        if (sweep < 1e-4) {
          x = start.x;
          y = start.y;
          z = start.z;
        } else {
          const k = Math.sin(sweep);
          const w0 = Math.sin((1 - t) * sweep) / k;
          const w1 = Math.sin(t * sweep) / k;
          x = start.x * w0 + end.x * w1;
          y = start.y * w0 + end.y * w1;
          z = start.z * w0 + end.z * w1;
        }
        const len = Math.hypot(x, y, z) || 1;
        const h = (1 + lift * Math.sin(Math.PI * t)) / len;
        xyz[s * 3] = x * h;
        xyz[s * 3 + 1] = y * h;
        xyz[s * 3 + 2] = z * h;
        steps[s] = t;
        offsets[s] = phase;
      }

      const geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.BufferAttribute(xyz, 3));
      geo.setAttribute("aStep", new THREE.BufferAttribute(steps, 1));
      geo.setAttribute("aOffset", new THREE.BufferAttribute(offsets, 1));
      const strand = new THREE.Points(geo, this.routeMaterial);
      strand.frustumCulled = false;
      this.routeGroup.add(strand);
    });
  }

  private measure() {
    this.width = Math.max(1, this.host.clientWidth || 1);
    this.height = Math.max(1, this.host.clientHeight || 1);
  }

  private fitScale() {
    const viewH = 2 * Math.tan((CAMERA_FOV * DEG) / 2) * CAMERA_Z;
    const viewW = viewH * (this.width / this.height);
    return (Math.min(viewH, viewW) / 2.55) * this.cfg.zoom;
  }

  private resize() {
    this.measure();
    this.camera.aspect = this.width / this.height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(this.width, this.height);
  }

  private onDown = (event: PointerEvent) => {
    const target = event.target as HTMLElement | null;
    if (target && target.closest(".vv-globe-interactive")) return;
    if (event.pointerType === "touch") return;
    this.dragging = true;
    this.flingX = 0;
    this.dragFrom.x = event.clientX;
    this.dragFrom.y = event.clientY;
    this.cfg.onBackdropPress();
  };

  private onMove = (event: PointerEvent) => {
    const box = this.host.getBoundingClientRect();
    if (box.width <= 0 || box.height <= 0) return;
    this.pointerUV.x = (event.clientX - box.left) / box.width;
    this.pointerUV.y = (event.clientY - box.top) / box.height;
    this.pointerInside =
      this.pointerUV.x >= 0 &&
      this.pointerUV.x <= 1 &&
      this.pointerUV.y >= 0 &&
      this.pointerUV.y <= 1;

    if (!this.dragging) return;
    const dx = event.clientX - this.dragFrom.x;
    const dy = event.clientY - this.dragFrom.y;
    this.dragFrom.x = event.clientX;
    this.dragFrom.y = event.clientY;
    const GAIN = 0.0075;
    this.flingX = dx * GAIN;
    this.spinAngle += this.flingX;
    if (this.cfg.allowTiltDrag) {
      const limit = this.cfg.tiltRange * DEG;
      this.tiltAngle = clamp(this.tiltAngle + dy * GAIN, -limit, limit);
    }
  };

  private onUp = () => {
    this.dragging = false;
  };

  private onLeave = () => {
    if (this.dragging) return;
    this.pointerInside = false;
    this.lastWorldHit = null;
  };

  private bindPointer() {
    this.host.addEventListener("pointerdown", this.onDown);
    this.host.addEventListener("pointerleave", this.onLeave);
    window.addEventListener("pointermove", this.onMove);
    window.addEventListener("pointerup", this.onUp);
    window.addEventListener("pointercancel", this.onUp);
  }

  private trackCursor(dt: number) {
    let want = 0;
    if (this.pointerInside) {
      this.ndc.set(this.pointerUV.x * 2 - 1, -(this.pointerUV.y * 2) + 1);
      this.ray.setFromCamera(this.ndc, this.camera);
      this.inverse.copy(this.pivot.matrixWorld).invert();
      this.localRay.copy(this.ray.ray).applyMatrix4(this.inverse);
      if (this.localRay.intersectSphere(this.unitSphere, this.hit)) {
        want = 1;
        this.contactLocal.copy(this.hit).normalize();
        this.scratchA.copy(this.contactLocal).applyMatrix4(this.pivot.matrixWorld);
        if (this.lastWorldHit) {
          this.scratchB.copy(this.scratchA).sub(this.lastWorldHit);
          this.pivot.getWorldQuaternion(this.scratchQ).invert();
          this.scratchB
            .applyQuaternion(this.scratchQ)
            .divideScalar(Math.max(0.001, this.scale));
        } else {
          this.scratchB.set(0, 0, 0);
          this.lastWorldHit = new THREE.Vector3();
        }
        this.lastWorldHit.copy(this.scratchA);
        this.drift.lerp(this.scratchB, 0.3);
      } else {
        this.lastWorldHit = null;
      }
    } else {
      this.lastWorldHit = null;
      this.drift.multiplyScalar(Math.pow(0.001, dt));
    }

    this.cursorGain += (want - this.cursorGain) * (1 - Math.pow(0.02, dt));
    this.fieldUniforms.uCursorGain.value = this.cursorGain;
    if (this.cursorGain > 0.004) {
      this.fieldUniforms.uCursor.value.copy(this.contactLocal);
    }
    this.fieldUniforms.uDrift.value.copy(this.drift);
  }

  private placeProjection() {
    if (!this.places.length) return;
    const half = { x: this.width / 2, y: this.height / 2 };
    this.pivotOrigin.set(0, 0, 0).applyMatrix4(this.pivot.matrixWorld);
    const widths = this.places.map((p) => (p.node ? p.node.offsetWidth : 0));
    const EDGE = 10;

    for (let i = 0; i < this.places.length; i++) {
      const place = this.places[i];
      const node = place.node;
      if (!node) continue;

      this.scratchA.copy(place.vec).applyMatrix4(this.pivot.matrixWorld);
      this.scratchB.copy(this.camera.position).sub(this.scratchA).normalize();
      const facing = this.scratchC
        .copy(this.scratchA)
        .sub(this.pivotOrigin)
        .normalize()
        .dot(this.scratchB);

      if (facing < -0.06) {
        node.style.opacity = "0";
        node.style.visibility = "hidden";
        continue;
      }

      this.scratchA.project(this.camera);
      let sx = (this.scratchA.x + 1) * half.x;
      const sy = (1 - this.scratchA.y) * half.y;
      const halfW = widths[i] / 2;
      if (halfW > 0 && this.width > (halfW + EDGE) * 2) {
        sx = clamp(sx, halfW + EDGE, this.width - halfW - EDGE);
      }
      const fade = clamp((facing + 0.06) / 0.3, 0, 1) * this.progress;
      node.style.visibility = "visible";
      node.style.opacity = String(fade);
      node.style.transform = `translate3d(${sx.toFixed(1)}px, ${sy.toFixed(1)}px, 0)`;
    }
  }

  private tick = () => {
    this.raf = requestAnimationFrame(this.tick);
    if (!this.visible) return;

    const now = performance.now();
    const dt = this.last === null ? 1 / 60 : Math.min(0.1, (now - this.last) / 1000);
    this.last = now;
    const frames = dt * 60;
    const ease = (k: number) => 1 - Math.pow(1 - k, frames);
    const clock = now / 1000;
    const cfg = this.cfg;

    if (this.progress < 1) {
      this.elapsed += dt;
      this.progress = clamp(
        this.elapsed / Math.max(0.016, cfg.entranceSeconds),
        0,
        1,
      );
    }

    this.fieldUniforms.uTime.value = clock;
    this.fieldUniforms.uProgress.value = this.progress;
    this.routeUniforms.uTime.value = clock;
    this.routeUniforms.uProgress.value = this.progress;

    const focus = cfg.focus;
    const target = focus >= 0 ? cfg.places[focus] : null;
    if (target) {
      this.spinAngle = -target.lng * DEG;
      this.tiltAngle = target.lat * DEG;
    } else if (!this.dragging) {
      this.spinAngle += (cfg.spin * 0.016 + (1 - this.progress) * 0.014) * frames;
      this.spinAngle += this.flingX * frames;
      this.flingX *= Math.pow(0.94, frames);
      this.tiltAngle += (cfg.tilt * DEG - this.tiltAngle) * ease(0.055);
    }

    const wanted = this.fitScale() * (target ? 1.28 : 0.92 + 0.08 * this.progress);
    this.scale += (wanted - this.scale) * ease(0.08);
    this.pivot.scale.setScalar(this.scale);
    this.pivot.rotation.y += (this.spinAngle - this.pivot.rotation.y) * ease(0.1);
    this.pivot.rotation.x += (this.tiltAngle - this.pivot.rotation.x) * ease(0.1);

    this.trackCursor(dt);
    this.renderer.render(this.scene, this.camera);
    this.placeProjection();
  };

  private disposeField() {
    if (!this.field) return;
    this.pivot.remove(this.field);
    this.field.geometry.dispose();
    this.field = null;
  }

  private disposeRoutes() {
    for (let i = this.routeGroup.children.length - 1; i >= 0; i--) {
      const child = this.routeGroup.children[i] as THREE.Points;
      child.geometry?.dispose();
      this.routeGroup.remove(child);
    }
  }

  dispose() {
    if (this.raf !== null) cancelAnimationFrame(this.raf);
    this.raf = null;
    this.resizeWatcher.disconnect();
    this.viewWatcher.disconnect();
    this.host.removeEventListener("pointerdown", this.onDown);
    this.host.removeEventListener("pointerleave", this.onLeave);
    window.removeEventListener("pointermove", this.onMove);
    window.removeEventListener("pointerup", this.onUp);
    window.removeEventListener("pointercancel", this.onUp);
    this.disposeField();
    this.disposeRoutes();
    this.fieldMaterial.dispose();
    this.routeMaterial.dispose();
    this.scene.clear();
    this.renderer.forceContextLoss();
    this.renderer.dispose();
    const canvas = this.renderer.domElement;
    if (canvas.parentNode === this.host) {
      this.host.removeChild(canvas);
    }
  }
}

/* ------------------------------------------------------------------ *
 * Component
 * ------------------------------------------------------------------ */

function CloseGlyph() {
  return (
    <svg width="11" height="11" viewBox="0 0 11 11" fill="none" aria-hidden="true">
      <path
        d="M1.5 1.5 L9.5 9.5 M9.5 1.5 L1.5 9.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function AtomicGlobe() {
  const hostRef = useRef<HTMLDivElement>(null);
  const runtimeRef = useRef<GlobeRuntime | null>(null);
  const nodeRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [focus, setFocus] = useState<number>(-1);
  const [themeMode, setThemeMode] = useState<"dark" | "light">("dark");

  useEffect(() => {
    const syncTheme = () => {
      const attr = document.documentElement.getAttribute("data-theme");
      setThemeMode(attr === "light" ? "light" : "dark");
    };
    syncTheme();
    const observer = new MutationObserver(syncTheme);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });
    return () => observer.disconnect();
  }, []);

  const palette = useMemo(
    () =>
      themeMode === "light"
        ? {
            ink: "#334155",
            tint: "#6d4aff",
            accent: "#6d4aff",
            backFade: 0.2,
            labelFill: "rgba(255, 255, 255, 0.96)",
            labelInk: "#0f172a",
            accentInk: "#ffffff",
          }
        : {
            ink: "#c9dcff",
            tint: "#06b6d4",
            accent: "#7c3aed",
            backFade: 0.16,
            labelFill: "rgba(13, 14, 28, 0.94)",
            labelInk: "#f4f5fa",
            accentInk: "#ffffff",
          },
    [themeMode],
  );

  const config: GlobeConfig = useMemo(
    () => ({
      ink: palette.ink,
      tint: palette.tint,
      accent: palette.accent,
      backFade: palette.backFade,
      dotSize: 5,
      sizeJitter: 0.6,
      coastLift: 0.38,
      dotTarget: 95000,
      spin: 0.06,
      tilt: 18,
      startLng: 72,
      zoom: 1.02,
      allowTiltDrag: true,
      tiltRange: 70,
      entranceSeconds: 1.8,
      reach: 0.5,
      waveLength: 0.22,
      waveSpeed: 0.55,
      crest: 0.035,
      swell: 1.2,
      glow: 1.1,
      routeAltitude: 0.38,
      routeSpeed: 0.22,
      routeTrail: 0.32,
      routeDots: 56,
      routeSize: 5.5,
      routeRest: 0.3,
      places: LANGUAGE_SPOTS,
      focus,
      onBackdropPress: () => setFocus(-1),
    }),
    [palette, focus],
  );

  const initialConfigRef = useRef(config);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    let runtime: GlobeRuntime | null = null;
    try {
      runtime = new GlobeRuntime(host, initialConfigRef.current);
      runtime.setPlaces(LANGUAGE_SPOTS);
      runtime.setPlaceNodes(nodeRefs.current);
    } catch {
      return;
    }
    runtimeRef.current = runtime;
    return () => {
      runtimeRef.current = null;
      runtime?.dispose();
    };
  }, []);

  useEffect(() => {
    runtimeRef.current?.apply(config);
  }, [config]);

  useEffect(() => {
    runtimeRef.current?.setPlaceNodes(nodeRefs.current);
  });

  return (
    <div
      className="vv-globe"
      style={
        {
          "--mg-fill": palette.labelFill,
          "--mg-ink": palette.labelInk,
          "--mg-accent": palette.accent,
          "--mg-accent-ink": palette.accentInk,
        } as React.CSSProperties
      }
    >
      <div
        ref={hostRef}
        className="vv-globe__canvas"
        aria-label="Interactive world globe with language hubs"
      />

      <div className="vv-globe__markers">
        {LANGUAGE_SPOTS.map((spot, index) => {
          const open = focus === index;
          const accent = spot.accent || palette.accent;
          return (
            <div
              key={spot.label}
              ref={(node) => {
                nodeRefs.current[index] = node;
              }}
              className="vv-globe__spot"
              style={{ zIndex: open ? 4 : 1 }}
            >
              <div
                className="vv-globe-interactive vv-globe__marker"
                onPointerDown={(event) => {
                  event.stopPropagation();
                  setFocus((prev) => (prev === index ? -1 : index));
                }}
              >
                <div
                  className="vv-globe__pill"
                  style={{
                    boxShadow: open
                      ? `0 0 0 1px ${accent}, 0 12px 30px rgba(0, 0, 0, 0.38)`
                      : "0 4px 14px rgba(0, 0, 0, 0.24)",
                  }}
                >
                  <span className="vv-globe__beacon">
                    {!open && (
                      <>
                        <span
                          className="vv-globe__ping"
                          style={{ background: accent }}
                        />
                        <span
                          className="vv-globe__ping is-delayed"
                          style={{ background: accent }}
                        />
                      </>
                    )}
                    <span
                      className={`vv-globe__dot ${open ? "is-open" : ""}`}
                      style={{
                        background: accent,
                        boxShadow: `0 0 8px ${accent}`,
                      }}
                    />
                  </span>
                  <span className="vv-globe__label">
                    {spot.label}
                    {spot.nativeLabel && (
                      <span className="vv-globe__native"> · {spot.nativeLabel}</span>
                    )}
                  </span>
                  <span
                    className="vv-globe__chevron"
                    style={{
                      opacity: open ? 0.85 : 0.45,
                      transform: open ? "rotate(0deg)" : "rotate(45deg)",
                    }}
                  >
                    <CloseGlyph />
                  </span>
                </div>

                <div
                  className={`vv-globe__card-wrap ${open ? "is-open" : ""}`}
                >
                  <div className="vv-globe__card-clip">
                    <div
                      className="vv-globe__card"
                      style={{ borderColor: accent }}
                    >
                      <p className="vv-globe__phrase" style={{ color: accent }}>
                        {spot.phrase}
                      </p>
                      <p className="vv-globe__body">{spot.body}</p>
                      {spot.ctaLabel && (
                        <a
                          href={spot.ctaLink || "#screens"}
                          className="vv-globe-interactive vv-globe__cta"
                          style={{ background: accent }}
                          onPointerDown={(e) => e.stopPropagation()}
                        >
                          {spot.ctaLabel}
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
