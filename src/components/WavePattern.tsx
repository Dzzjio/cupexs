"use client";

import { useEffect, useRef } from "react";

const TURN = Math.PI * 2;

const ease = (from: number, to: number, value: number) => {
  const u = Math.max(0, Math.min(1, (value - from) / (to - from)));
  return u * u * (3 - 2 * u);
};

/** Two wave sources meeting. Dots shrink to nothing towards the text, which ends at `left`, and the edges. */
function draw(c: CanvasRenderingContext2D, w: number, h: number, t: number, left: number) {
  const gap = Math.max(14, w / 88);
  const k = TURN / (gap * 7.5);
  const width = w - left;
  const ax = left + width * (0.36 + 0.07 * Math.sin(t * 0.13));
  const ay = h * (0.3 + 0.05 * Math.cos(t * 0.17));
  const bx = left + width * (0.76 + 0.07 * Math.cos(t * 0.11));
  const by = h * (0.72 + 0.05 * Math.sin(t * 0.15));
  const fadeTop = h * 0.22;
  const fadeBottom = h * 0.24;

  c.clearRect(0, 0, w, h);
  c.beginPath();
  for (let y = gap / 2; y < h; y += gap) {
    const across = ease(0, fadeTop, y) * ease(h, h - fadeBottom, y);
    if (across < 0.02) continue;
    for (let x = w - gap / 2; x > left; x -= gap) {
      const size = across * ease(left, left + width * 0.6, x);
      const wave = (Math.sin(k * Math.hypot(x - ax, y - ay) - t * 1.5) + Math.sin(k * Math.hypot(x - bx, y - by) - t * 1.5)) / 4 + 0.5;
      const r = gap * (0.05 + 0.37 * wave * wave) * size;
      if (r < 0.2) continue;
      c.moveTo(x + r, y);
      c.arc(x, y, r, 0, TURN);
    }
  }
  c.fill();
}

/** Decorative background for the opening screen, hidden on phones. Rests while off screen, and stays still with reduced motion. */
export function WavePattern() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const context = canvas?.getContext("2d");
    const hero = canvas?.parentElement;
    const heading = hero?.querySelector("h1");
    const intro = hero?.querySelector(".hero-lead");
    if (!canvas || !context || !heading || !intro) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0, last = 0, clock = 2, visible = true, w = 0, h = 0, left = 0;

    const paint = () => { if (w && h) draw(context, w, h, clock, left); };
    const tick = (now: number) => {
      if (last) clock += Math.min(0.05, (now - last) / 1000);
      last = now;
      paint();
      frame = requestAnimationFrame(tick);
    };
    const restart = () => {
      cancelAnimationFrame(frame);
      last = 0;
      if (visible && !still.matches) frame = requestAnimationFrame(tick);
      else paint();
    };
    const fit = () => {
      const ratio = Math.min(2, window.devicePixelRatio || 1);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      const box = canvas.getBoundingClientRect();
      const textEnd = (el: Element) => {
        const text = document.createRange();
        text.selectNodeContents(el);
        return text.getBoundingClientRect().right - box.left + 16;
      };
      left = Math.max(textEnd(heading), textEnd(intro));
      canvas.width = Math.round(w * ratio);
      canvas.height = Math.round(h * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      context.fillStyle = getComputedStyle(canvas).color;
      paint();
    };

    const resize = new ResizeObserver(fit);
    resize.observe(canvas);
    resize.observe(heading);
    resize.observe(intro);
    const watch = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; restart(); });
    watch.observe(canvas);
    still.addEventListener("change", restart);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      watch.disconnect();
      still.removeEventListener("change", restart);
    };
  }, []);

  return <canvas ref={ref} className="waves" aria-hidden="true" />;
}
