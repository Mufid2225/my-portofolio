"use client";

import { useEffect, useRef } from "react";
import Lenis from "lenis";
import * as THREE from "three";

const VERTEX_SHADER = `
uniform float uTime, uPx, uOff, uDisp, uKind, uSize, uAlpha;
attribute vec4 aO;
varying float vA;
varying float vSparkle;
void main() {
  vec3 p;
  float seed = aO.w;
  float fade = 1.0;
  if (uKind < 0.5) {
    p = position + 0.04 * vec3(
      sin(uTime * 0.6 + seed * 40.0),
      cos(uTime * 0.5 + seed * 31.0),
      sin(uTime * 0.7 + seed * 17.0)
    );
    p += normalize(position + 1e-4) * uDisp * (0.4 + seed * 2.0);
    p.x += uOff;
  } else if (uKind < 1.5) {
    float a = aO.y + uTime * aO.z;
    float r = aO.x;
    p = vec3(r * cos(a), 0.43 - 1.2 / (r * 0.6 + 0.3) + sin(a * 3.0 + seed * 9.0) * 0.03, r * sin(a));
    p = vec3(
      p.x * cos(0.34) - p.y * sin(0.34),
      p.x * sin(0.34) + p.y * cos(0.34),
      p.z
    );
    p.x += uOff;
    fade = 1.0 - smoothstep(5.0, 9.0, r) * 0.75;
  } else {
    p = position;
  }
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  float isGlint = step(0.86, fract(seed * 23.17));
  float twinkle = 0.65 + 0.35 * sin(uTime * 2.6 + seed * 62.8);
  vSparkle = isGlint * twinkle;
  float s = uSize * (0.65 + fract(seed * 13.7)) * (1.0 + vSparkle * 1.45);
  gl_PointSize = min(s * uPx * 7.5 / max(-mv.z, 0.1), 11.0);
  vA = uAlpha * (0.35 + 0.65 * fract(seed * 7.13)) * fade * smoothstep(0.4, 2.2, -mv.z) * (1.0 + vSparkle * 0.9);
}
`;

const FRAGMENT_SHADER = `
varying float vA;
varying float vSparkle;
void main() {
  vec2 uv = gl_PointCoord - 0.5;
  float d = length(uv);
  if (d > 0.5) discard;
  float halo = exp(-d * 7.5);
  float core = smoothstep(0.18, 0.02, d);
  float glint = vSparkle * exp(-min(abs(uv.x), abs(uv.y)) * 22.0) * exp(-d * 6.0);
  float intensity = (core * 0.95 + halo * 0.42 + glint * 0.85) * vA;
  gl_FragColor = vec4(vec3(0.97, 0.98, 1.0), min(1.0, intensity));
}
`;

const smoothstep = (edge0: number, edge1: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
};

export default function FinityBlackHoleHero({
  name,
  role,
}: {
  name: string;
  role: string;
}) {
  const journeyRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const journey = journeyRef.current;
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    if (!journey || !section || !canvas) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarsePointer = window.matchMedia("(pointer: coarse)").matches;
    const densityScale = coarsePointer ? 0.5 : 1;

    const cfg = {
      star: Math.round(7500 * densityScale),
      band: Math.round(5500 * densityScale),
      disk: Math.round(7000 * densityScale),
      core: Math.round(1200 * densityScale),
      far: Math.round(600 * densityScale),
      ringR: 3.4,
    };

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: false,
        alpha: false,
        preserveDrawingBuffer: false,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    renderer.setClearColor(0x040405, 1);
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 100);

    const sharedUniforms = {
      uTime: { value: 0 },
      uPx: { value: 1 },
      uOff: { value: 0 },
      uDisp: { value: 0 },
    };

    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.ShaderMaterial[] = [];

    const makePoints = (
      kind: number,
      count: number,
      fill: (i: number, pos: Float32Array, orb: Float32Array) => void,
      size: number,
      alpha: number
    ) => {
      const pos = new Float32Array(count * 3);
      const orb = new Float32Array(count * 4);
      for (let i = 0; i < count; i++) {
        fill(i, pos, orb);
        orb[i * 4 + 3] = Math.random();
      }
      const geometry = new THREE.BufferGeometry();
      geometry.setAttribute("position", new THREE.BufferAttribute(pos, 3));
      geometry.setAttribute("aO", new THREE.BufferAttribute(orb, 4));
      const material = new THREE.ShaderMaterial({
        vertexShader: VERTEX_SHADER,
        fragmentShader: FRAGMENT_SHADER,
        transparent: true,
        depthWrite: false,
        depthTest: false,
        blending: THREE.AdditiveBlending,
        uniforms: {
          uTime: sharedUniforms.uTime,
          uPx: sharedUniforms.uPx,
          uOff: sharedUniforms.uOff,
          uDisp: sharedUniforms.uDisp,
          uKind: { value: kind },
          uSize: { value: size },
          uAlpha: { value: alpha },
        },
      });
      const points = new THREE.Points(geometry, material);
      points.frustumCulled = false;
      scene.add(points);
      geometries.push(geometry);
      materials.push(material);
      return material;
    };

    // 1) Filled astroid (4-point star), tall vertical spike, slightly leaning
    const starMaterial = makePoints(
      0,
      cfg.star,
      (i, p) => {
        let x = 0;
        let y = 0;
        do {
          x = Math.random() * 2 - 1;
          y = Math.random() * 2 - 1;
        } while (Math.pow(Math.abs(x), 0.667) + Math.pow(Math.abs(y), 0.667) > 1);
        const k = 1 - 0.16 * Math.random() * Math.random();
        x *= 1.35 * k;
        y *= 2.45 * k;
        const c = Math.cos(0.1);
        const s = Math.sin(0.1);
        p[i * 3] = x * c - y * s;
        p[i * 3 + 1] = x * s + y * c;
        p[i * 3 + 2] = (Math.random() - 0.5) * 0.3;
      },
      2.0,
      0.78
    );

    // 2) Bright thin ring band
    const orbit = (r: number) =>
      (2.2 / Math.pow(Math.max(r, 0.3), 1.2)) * (0.85 + 0.3 * Math.random());

    makePoints(
      1,
      cfg.band,
      (i, _p, o) => {
        const r = cfg.ringR + (Math.random() + Math.random() + Math.random() - 1.5) * 0.32;
        o[i * 4] = r;
        o[i * 4 + 1] = Math.random() * 6.2832;
        o[i * 4 + 2] = orbit(r);
      },
      2.1,
      0.95
    );

    // 3) Wide accretion disk (becomes the portal funnel)
    const diskMaterial = makePoints(
      1,
      cfg.disk,
      (i, _p, o) => {
        const r = 0.9 + 7.5 * Math.pow(Math.random(), 1.7);
        o[i * 4] = r;
        o[i * 4 + 1] = Math.random() * 6.2832;
        o[i * 4 + 2] = orbit(r);
      },
      1.6,
      0.62
    );

    // 4) Hot core at the bottom of the funnel
    const coreMaterial = makePoints(
      1,
      cfg.core,
      (i, _p, o) => {
        const r = 0.05 + 0.5 * Math.pow(Math.random(), 1.5);
        o[i * 4] = r;
        o[i * 4 + 1] = Math.random() * 6.2832;
        o[i * 4 + 2] = orbit(r);
      },
      2.2,
      0
    );

    // 5) Far dust
    makePoints(
      2,
      cfg.far,
      (i, p) => {
        const a = Math.random() * 6.2832;
        const b = Math.acos(2 * Math.random() - 1);
        const r = 25 + Math.random() * 10;
        p[i * 3] = r * Math.sin(b) * Math.cos(a);
        p[i * 3 + 1] = r * Math.sin(b) * Math.sin(a);
        p[i * 3 + 2] = r * Math.cos(b);
      },
      1.4,
      0.55
    );

    const lenis = reducedMotion ? null : new Lenis({ autoRaf: true, lerp: 0.1 });

    let target = 0;
    let current = 0;
    let active = false;
    let rafId = 0;
    let lastTime = performance.now();
    let lastFov = 50;
    let lastDomProgress = -1;

    const resize = () => {
      const bounds = section.getBoundingClientRect();
      const w = Math.max(1, bounds.width);
      const h = Math.max(1, bounds.height);
      renderer.setPixelRatio(1);
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      sharedUniforms.uPx.value = Math.max(h, 500) / 800;
    };

    const updateTarget = () => {
      const rect = journey.getBoundingClientRect();
      const travel = Math.max(1, journey.offsetHeight - window.innerHeight);
      target = Math.min(1, Math.max(0, -rect.top / travel));
    };

    const renderFrame = (now: number) => {
      rafId = 0;
      if (!active || document.hidden) return;

      const dt = Math.min(0.05, Math.max(0, (now - lastTime) / 1000));
      lastTime = now;
      sharedUniforms.uTime.value += dt;

      current += (target - current) * 0.08;
      const p = reducedMotion ? 0 : current;
      const a = smoothstep(0, 0.55, p);
      const b = smoothstep(0.5, 1, p);

      // Camera swings from side-on to top-down, then dives into the funnel (scroll-only, no cursor parallax)
      const el = 0.1 + 1.35 * a;
      const dist = 7.2 - 0.8 * a - 4.6 * b;
      const ty = -0.4 * a - 0.8 * b;
      const lookY = ty - 0.12 * (1 - a);
      camera.position.set(
        0,
        ty + dist * Math.sin(el),
        dist * Math.cos(el)
      );
      camera.lookAt(0, lookY, 0);
      const nextFov = 50 + 25 * b;
      if (Math.abs(nextFov - lastFov) > 0.05) {
        camera.fov = nextFov;
        camera.updateProjectionMatrix();
        lastFov = nextFov;
      }

      sharedUniforms.uOff.value = 1.68 * (1 - a);
      sharedUniforms.uDisp.value = smoothstep(0, 0.35, p) * 2;
      starMaterial.uniforms.uAlpha.value = 0.78 * (1 - smoothstep(0.05, 0.4, p));
      coreMaterial.uniforms.uAlpha.value = 0.85 * smoothstep(0.55, 1, p);
      diskMaterial.uniforms.uAlpha.value = 0.62 + 0.34 * b;

      const roundedP = Math.round(p * 500) / 500;
      if (roundedP !== lastDomProgress) {
        lastDomProgress = roundedP;
        const exit = smoothstep(0, 0.2, roundedP);
        const whiteout = smoothstep(0.84, 0.97, roundedP);
        section.style.setProperty("--finity-progress", String(roundedP));
        section.style.setProperty("--finity-exit", exit.toFixed(4));
        section.style.setProperty("--finity-whiteout", whiteout.toFixed(4));
      }

      renderer.render(scene, camera);

      if (!reducedMotion) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    const schedule = () => {
      if (active && !document.hidden && !rafId) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    const observer = new IntersectionObserver(([entry]) => {
      active = entry.isIntersecting;
      if (active) {
        schedule();
      } else if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    });

    const onVisibilityChange = () => {
      if (document.hidden && rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      } else {
        schedule();
      }
    };

    if (!reducedMotion) {
      journey.dataset.motion = "ready";
    }

    resize();
    updateTarget();
    observer.observe(journey);
    lenis?.on("scroll", updateTarget);
    window.addEventListener("scroll", updateTarget, { passive: true });
    window.addEventListener("resize", resize);
    window.addEventListener("resize", updateTarget);
    document.addEventListener("visibilitychange", onVisibilityChange);

    // Render one static frame immediately even if reducedMotion is on
    active = true;
    renderFrame(performance.now());

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      lenis?.off("scroll", updateTarget);
      lenis?.destroy();
      window.removeEventListener("scroll", updateTarget);
      window.removeEventListener("resize", resize);
      window.removeEventListener("resize", updateTarget);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      delete journey.dataset.motion;
      section.style.removeProperty("--finity-progress");
      section.style.removeProperty("--finity-exit");
      section.style.removeProperty("--finity-whiteout");
      for (const geo of geometries) geo.dispose();
      for (const mat of materials) mat.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div ref={journeyRef} className="finity-black-hole-journey">
      <section
        ref={sectionRef}
        className="finity-black-hole relative flex min-h-[100svh] items-center justify-center overflow-hidden px-6 text-center"
        aria-labelledby="finity-hero-title"
      >
        <canvas ref={canvasRef} className="finity-black-hole__canvas" aria-hidden="true" />
        <div className="finity-black-hole__vignette" aria-hidden="true" />
        <div className="finity-black-hole__grain" aria-hidden="true" />

        {/* Alternating subtle constellations & occasional comets */}
        <svg
          className="finity-black-hole__sky"
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="finity-comet-a" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="rgba(255,255,255,0)" />
              <stop offset="80%" stopColor="rgba(255,255,255,0.45)" />
              <stop offset="100%" stopColor="rgba(255,255,255,0.95)" />
            </linearGradient>
            <linearGradient id="finity-comet-b" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="rgba(255,255,255,0)" />
              <stop offset="80%" stopColor="rgba(255,255,255,0.4)" />
              <stop offset="100%" stopColor="rgba(255,255,255,0.9)" />
            </linearGradient>
          </defs>

          <g className="finity-constellation finity-constellation--a">
            <polyline points="125,155 190,128 228,225 182,295 148,405" />
            <line x1="125" y1="155" x2="165" y2="260" />
            <line x1="165" y1="260" x2="228" y2="225" />
            <circle cx="125" cy="155" r="1.6" />
            <circle cx="190" cy="128" r="1.4" />
            <circle cx="228" cy="225" r="1.8" />
            <circle cx="165" cy="260" r="1.4" />
            <circle cx="182" cy="295" r="1.6" />
            <circle cx="148" cy="405" r="1.3" />
          </g>

          <g className="finity-constellation finity-constellation--b">
            <polyline points="1135,145 1210,118 1245,162 1190,225" />
            <circle cx="1135" cy="145" r="1.5" />
            <circle cx="1210" cy="118" r="1.7" />
            <circle cx="1245" cy="162" r="1.4" />
            <circle cx="1190" cy="225" r="1.3" />
          </g>

          <g className="finity-comet finity-comet--a">
            <line x1="0" y1="0" x2="54" y2="34" stroke="url(#finity-comet-a)" strokeWidth="1.5" strokeLinecap="round" />
            <circle cx="54" cy="34" r="1.8" fill="#ffffff" />
          </g>

          <g className="finity-comet finity-comet--b">
            <line x1="0" y1="0" x2="-48" y2="30" stroke="url(#finity-comet-b)" strokeWidth="1.4" strokeLinecap="round" />
            <circle cx="-48" cy="30" r="1.6" fill="#ffffff" />
          </g>
        </svg>

        <div className="finity-black-hole__copy relative z-10">
          <p className="sr-only">
            {name} — {role}
          </p>
          <h1
            id="finity-hero-title"
            className="finity-display finity-black-hole__headline text-[clamp(38px,6.6vw,96px)]"
          >
            I build interfaces
            <br />
            that feel inevitable.
          </h1>
        </div>

        <div className="finity-black-hole__whiteout" aria-hidden="true" />
      </section>
    </div>
  );
}
