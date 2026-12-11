"use client";

import { useEffect, useRef } from "react";

/*
 * Light streaks running toward the viewer along fixed lanes, after the hero on medialane.com.br.
 * Drawn on a 2D canvas so the page needs no 3D library. Still frame for reduced motion, paused off screen.
 */

const FAR = 240;
const CYCLE = FAR + 90;
const LANES = 140;
const STREAKS = 240;
const SETTLE_MS = 2800;
const HUES: [number, number, number][] = [
  [240, 100, 62],
  [327, 64, 67],
  [23, 96, 63],
  [258, 90, 66],
  [341, 89, 67],
];
const WEIGHTS = [0.38, 0.12, 0.12, 0.24, 0.14];

function pickHue() {
  let r = Math.random();
  for (let i = 0; i < WEIGHTS.length - 1; i++) {
    if (r < WEIGHTS[i]!) return i;
    r -= WEIGHTS[i]!;
  }
  return WEIGHTS.length - 1;
}

const smoothstep = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

export function SceneCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const lanes = Array.from({ length: LANES }, () => {
      const a = Math.random() * Math.PI * 2;
      const r = 0.9 + Math.pow(Math.random(), 1.6) * 18;
      return { x: Math.cos(a) * r, y: Math.sin(a) * r * 0.62, hue: pickHue() };
    });
    const streaks = Array.from({ length: STREAKS }, () => {
      const lane = lanes[Math.floor(Math.random() * LANES)]!;
      return { lane, phase: Math.random(), speed: 90 + Math.random() * 130, len: 5 + Math.random() * 10, width: 0.05 + Math.random() * 0.1 };
    });

    let w = 0;
    let h = 0;
    let f = 0;
    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.round(w * ratio);
      canvas.height = Math.round(h * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      f = h / 2 / Math.tan((35 * Math.PI) / 180);
    };

    const project = (x: number, y: number, z: number) => [w / 2 + (x / -z) * f, h / 2 - (y / -z) * f] as const;
    const color = (hue: number, alpha: number) => {
      const [hh, s, l] = HUES[hue]!;
      return `hsla(${hh}, ${s}%, ${l}%, ${alpha})`;
    };

    let travel = 0;
    let begin = 0;
    let last = 0;
    let raf = 0;

    const draw = (warp: number) => {
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";
      ctx.lineCap = "round";

      const laneAlpha = 0.12 + 0.4 * (1 - warp);
      for (const lane of lanes) {
        const [hx, hy] = project(lane.x, lane.y, -1.5);
        const [tx, ty] = project(lane.x, lane.y, -FAR);
        const g = ctx.createLinearGradient(tx, ty, hx, hy);
        g.addColorStop(0, color(lane.hue, 0));
        g.addColorStop(0.75, color(lane.hue, laneAlpha * 0.5));
        g.addColorStop(1, color(lane.hue, 0));
        ctx.strokeStyle = g;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(tx, ty);
        ctx.lineTo(hx, hy);
        ctx.stroke();
      }

      const lenScale = 0.8 + 3.2 * warp;
      const widthScale = 1 + warp;
      const alpha = 0.7 + 0.3 * warp;
      for (const s of streaks) {
        const zHead = Math.min(-0.6, -FAR + ((s.phase * CYCLE + travel * s.speed) % CYCLE));
        const zTail = zHead - s.len * lenScale;
        const fade = 1 - smoothstep(FAR * 0.25, FAR, -zHead);
        if (fade <= 0) continue;
        const [hx, hy] = project(s.lane.x, s.lane.y, zHead);
        const [tx, ty] = project(s.lane.x, s.lane.y, zTail);
        const g = ctx.createLinearGradient(tx, ty, hx, hy);
        g.addColorStop(0, color(s.lane.hue, 0));
        g.addColorStop(0.8, color(s.lane.hue, alpha * fade));
        g.addColorStop(1, `rgba(237, 242, 255, ${alpha * fade})`);
        ctx.strokeStyle = g;
        ctx.lineWidth = Math.max(0.6, Math.min(6, (s.width * widthScale * f) / Math.max(-zHead, 14)));
        ctx.beginPath();
        ctx.moveTo(tx, ty);
        ctx.lineTo(hx, hy);
        ctx.stroke();
      }
      ctx.globalCompositeOperation = "source-over";
    };

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const warp = Math.pow(1 - Math.min(1, (now - begin) / SETTLE_MS), 3);
      travel += dt * (0.5 + 2.2 * warp);
      draw(warp);
    };

    const run = () => {
      cancelAnimationFrame(raf);
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };

    resize();
    canvas.setAttribute("data-ready", "");

    if (calm) {
      travel = 1.3;
      draw(0);
      const onResize = () => {
        resize();
        draw(0);
      };
      window.addEventListener("resize", onResize);
      return () => window.removeEventListener("resize", onResize);
    }

    let visible = true;
    const io = new IntersectionObserver(([entry]) => {
      visible = !!entry?.isIntersecting;
      if (visible && !document.hidden) run();
      else cancelAnimationFrame(raf);
    });
    io.observe(canvas);
    const onVisibility = () => (visible && !document.hidden ? run() : cancelAnimationFrame(raf));
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("resize", resize);
    begin = performance.now();
    run();

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={ref} className="scene-canvas" aria-hidden />;
}
