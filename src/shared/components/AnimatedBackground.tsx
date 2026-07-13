"use client";

import { useEffect, useRef } from "react";

/**
 * Ambient animated background inspired by The Media Buyer Club hero: soft
 * drifting aurora glows (cyan / blue / violet) over the deep navy base, plus a
 * sparse constellation of particles. Fixed behind all content.
 *
 * Fully respects `prefers-reduced-motion`: when reduced, a single static frame
 * is painted and no animation loop runs. Pauses when the tab is hidden.
 */

type Blob = {
  x: number;
  y: number;
  r: number;
  color: [number, number, number];
  phase: number;
  speed: number;
  ampX: number;
  ampY: number;
};

type Particle = { x: number; y: number; vx: number; vy: number; r: number };

const GLOW_COLORS: [number, number, number][] = [
  [39, 225, 248], // cyan
  [70, 96, 230], // indigo
  [120, 74, 214], // violet
];

export function AnimatedBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let blobs: Blob[] = [];
    let particles: Particle[] = [];
    let rafId = 0;
    let start = performance.now();

    const build = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const diag = Math.hypot(width, height);
      blobs = GLOW_COLORS.map((color, i) => ({
        x: width * (0.3 + 0.2 * i),
        y: height * (0.25 + 0.18 * i),
        r: diag * (0.32 + 0.06 * i),
        color,
        phase: i * 2.1,
        speed: 0.06 + i * 0.02,
        ampX: width * 0.18,
        ampY: height * 0.14,
      }));

      const count = Math.min(90, Math.round((width * height) / 22000));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.16,
        vy: (Math.random() - 0.5) * 0.16,
        r: Math.random() * 1.4 + 0.6,
      }));
    };

    const draw = (elapsed: number) => {
      ctx.clearRect(0, 0, width, height);

      // Aurora glows (additive).
      ctx.globalCompositeOperation = "lighter";
      for (const b of blobs) {
        const x = b.x + Math.sin(elapsed * b.speed + b.phase) * b.ampX;
        const y = b.y + Math.cos(elapsed * b.speed * 0.9 + b.phase) * b.ampY;
        const g = ctx.createRadialGradient(x, y, 0, x, y, b.r);
        const [r, gr, bl] = b.color;
        g.addColorStop(0, `rgba(${r}, ${gr}, ${bl}, 0.14)`);
        g.addColorStop(1, `rgba(${r}, ${gr}, ${bl}, 0)`);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(x, y, b.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Particle constellation.
      const linkDist = 130;
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const d = Math.hypot(dx, dy);
          if (d < linkDist) {
            ctx.strokeStyle = `rgba(39, 225, 248, ${0.12 * (1 - d / linkDist)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.stroke();
          }
        }
      }
      for (const p of particles) {
        ctx.fillStyle = "rgba(190, 232, 255, 0.55)";
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalCompositeOperation = "source-over";
    };

    const step = () => {
      const elapsed = (performance.now() - start) / 1000;
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;
        if (p.y < -10) p.y = height + 10;
        if (p.y > height + 10) p.y = -10;
      }
      draw(elapsed);
      rafId = requestAnimationFrame(step);
    };

    const onResize = () => {
      build();
      if (reduceMotion) draw(0);
    };

    build();
    if (reduceMotion) {
      draw(0);
    } else {
      start = performance.now();
      rafId = requestAnimationFrame(step);
    }

    const onVisibility = () => {
      if (reduceMotion) return;
      if (document.hidden) {
        cancelAnimationFrame(rafId);
      } else {
        start = performance.now();
        rafId = requestAnimationFrame(step);
      }
    };

    window.addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 h-full w-full"
    />
  );
}
