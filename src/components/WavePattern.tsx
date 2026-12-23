"use client";

import { useEffect, useRef } from "react";

const TURN = Math.PI * 2;

const ease = (from: number, to: number, value: number) => {
  const u = Math.max(0, Math.min(1, (value - from) / (to - from)));
  return u * u * (3 - 2 * u);
};

const spacing = (w: number) => Math.max(14, w / 80);
const WORD_DOTS = 48; // Dots across the pattern when it spells a word

const STEP = 1 / 120; // Seconds per water step
const SPREAD = 0.02; // How fast ripples travel
const CALM = 0.991; // How much of a ripple survives each step
const FINGER = 1.7; // Finger size, in dots
const PUSH = 0.6; // How much water the finger moves

/** Water surface with one height per dot, plus an empty border. Columns count from the right edge, like the dots. */
function createWater(w: number, h: number, gap: number) {
  const cols = Math.ceil(w / gap) + 2;
  const rows = Math.ceil(h / gap) + 2;
  const height = new Float32Array(cols * rows);
  const speed = new Float32Array(cols * rows);
  let finger: { x: number; y: number } | null = null;
  let target = { x: 0, y: 0 };

  const press = (x: number, y: number, amount: number) => {
    const reach = Math.ceil(FINGER * 3);
    const cx = Math.round(x), cy = Math.round(y);
    for (let j = Math.max(1, cy - reach); j <= Math.min(rows - 2, cy + reach); j++) {
      for (let i = Math.max(1, cx - reach); i <= Math.min(cols - 2, cx + reach); i++) {
        height[j * cols + i] += amount * Math.exp(-((i - x) ** 2 + (j - y) ** 2) / (2 * FINGER * FINGER));
      }
    }
  };

  return {
    height,
    cols,
    rows,
    touch(x: number, y: number) {
      target = { x: (w - x) / gap + 0.5, y: y / gap + 0.5 };
      finger ??= target;
    },
    lift() { finger = null; },
    step() {
      if (finger) {
        // Water piles up where the finger arrives and dips where it left, so a resting finger does nothing
        const next = { x: finger.x + (target.x - finger.x) * 0.15, y: finger.y + (target.y - finger.y) * 0.15 };
        press(finger.x, finger.y, -PUSH);
        press(next.x, next.y, PUSH);
        finger = next;
      }
      for (let j = 1; j < rows - 1; j++) {
        for (let n = j * cols + 1; n < (j + 1) * cols - 1; n++) {
          speed[n] = (speed[n] + SPREAD * (height[n - 1] + height[n + 1] + height[n - cols] + height[n + cols] - 4 * height[n])) * CALM;
        }
      }
      for (let n = 0; n < height.length; n++) height[n] = (height[n] + speed[n]) * CALM;
    },
  };
}

type Water = ReturnType<typeof createWater>;

/** How much of each dot the word covers, from 0 to 1, in the same order as the water. */
function traceWord(word: string, font: string, w: number, h: number, gap: number, { cols, rows }: Water) {
  const cover = new Float32Array(cols * rows);
  const c = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
  if (!c) return cover;
  // One pixel per dot, with the last column on the right edge
  const across = cols - 2, down = rows - 2;
  c.canvas.width = across;
  c.canvas.height = down;
  c.font = `700 100px ${font}`;
  const size = c.measureText(word);
  const tall = size.actualBoundingBoxAscent + size.actualBoundingBoxDescent;
  const scale = Math.min((w / gap) * 0.94 / size.width, (h / gap) * 0.8 / tall);
  c.translate(across - w / gap / 2, h / gap / 2);
  c.scale(scale, scale);
  c.fillText(word, -size.width / 2, tall / 2 - size.actualBoundingBoxDescent);
  const { data } = c.getImageData(0, 0, across, down);
  for (let j = 0; j < down; j++) {
    for (let i = 0; i < across; i++) cover[(j + 1) * cols + i + 1] = data[(j * across + across - 1 - i) * 4 + 3] / 255;
  }
  return cover;
}

/** Two wave sources meeting. Dots shrink to nothing towards the text, which ends at `left`, and the edges. Ripples in the water swell and nudge them. Dots covered by a word stay large, and the rest stay small. */
function draw(c: CanvasRenderingContext2D, w: number, h: number, t: number, left: number, gap: number, water: Water, cover: Float32Array | null) {
  const { height, cols } = water;
  const k = TURN / (gap * 7.5);
  const width = w - left;
  const ax = left + width * (0.36 + 0.07 * Math.sin(t * 0.13));
  const ay = h * (0.3 + 0.05 * Math.cos(t * 0.17));
  const bx = left + width * (0.76 + 0.07 * Math.cos(t * 0.11));
  const by = h * (0.72 + 0.05 * Math.sin(t * 0.15));
  // A word needs its room, so only the open pattern gets the long fade
  const fadeLeft = width * (cover ? 0.26 : 0.7);
  const fadeTop = h * (cover ? 0.13 : 0.34);
  const fadeBottom = h * (cover ? 0.15 : 0.36);

  c.clearRect(0, 0, w, h);
  c.beginPath();
  for (let y = gap / 2, row = 1; y < h; y += gap, row++) {
    const across = ease(0, fadeTop, y) * ease(h, h - fadeBottom, y);
    if (across < 0.005 && !cover) continue;
    for (let x = w - gap / 2, n = row * cols + 1; x > left; x -= gap, n++) {
      const inside = cover ? cover[n] : 0;
      const edge = across * ease(left, left + fadeLeft, x) * (cover ? ease(w, w - width * 0.12, x) : 1);
      const size = Math.max(edge, inside);
      const wave = (Math.sin(k * Math.hypot(x - ax, y - ay) - t * 1.5) + Math.sin(k * Math.hypot(x - bx, y - by) - t * 1.5)) / 4 + 0.5;
      const level = Math.max(0, Math.min(1.1, (cover ? wave * 0.35 + inside * (0.95 - wave * 0.15) : wave) + height[n] * 0.6));
      const r = gap * (0.05 + 0.37 * level * level) * size;
      if (r < 0.1) continue;
      const px = x + (height[n + 1] - height[n - 1]) * gap * 0.7;
      const py = y - (height[n + cols] - height[n - cols]) * gap * 0.7;
      c.moveTo(px + r, py);
      c.arc(px, py, r, 0, TURN);
    }
  }
  c.fill();
}

/** Decorative background that fills its parent, to the right of the text matched by `beside`. Hidden on phones. With `word`, the dots spell it across the whole parent instead, on phones too. The mouse ripples it like a finger in water. Rests while off screen, and stays still with reduced motion. */
export function WavePattern({ beside, word }: { beside?: string; word?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const context = canvas?.getContext("2d");
    const area = canvas?.parentElement;
    if (!canvas || !context || !area) return;
    const texts = beside ? [...area.querySelectorAll(beside)] : [];

    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0, last = 0, clock = 2, visible = true, w = 0, h = 0, left = 0, gap = 0, owed = 0;
    let water: Water | null = null;
    let cover: Float32Array | null = null;

    const paint = () => { if (w && h && water) draw(context, w, h, clock, left, gap, water, cover); };
    const tick = (now: number) => {
      if (last) {
        const passed = Math.min(0.05, (now - last) / 1000);
        clock += passed;
        for (owed += passed; owed >= STEP; owed -= STEP) water?.step();
      }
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
      gap = word ? Math.max(1, w / WORD_DOTS) : spacing(w);
      water = createWater(w, h, gap);
      cover = word && w && h ? traceWord(word, getComputedStyle(canvas).fontFamily, w, h, gap, water) : null;
      const box = canvas.getBoundingClientRect();
      const textEnd = (el: Element) => {
        const text = document.createRange();
        text.selectNodeContents(el);
        return text.getBoundingClientRect().right - box.left + 16;
      };
      left = Math.max(0, ...texts.map(textEnd));
      canvas.width = Math.round(w * ratio);
      canvas.height = Math.round(h * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      context.fillStyle = getComputedStyle(canvas).color;
      paint();
    };

    const move = (event: PointerEvent) => {
      if (event.pointerType === "touch" || still.matches) return;
      const box = canvas.getBoundingClientRect();
      water?.touch(event.clientX - box.left, event.clientY - box.top);
    };
    const leave = () => water?.lift();

    let gone = false;
    if (word) document.fonts.ready.then(() => { if (!gone) fit(); });
    const resize = new ResizeObserver(fit);
    resize.observe(canvas);
    texts.forEach((el) => resize.observe(el));
    const watch = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; restart(); });
    watch.observe(canvas);
    still.addEventListener("change", restart);
    area.addEventListener("pointermove", move);
    area.addEventListener("pointerleave", leave);
    return () => {
      gone = true;
      cancelAnimationFrame(frame);
      resize.disconnect();
      watch.disconnect();
      still.removeEventListener("change", restart);
      area.removeEventListener("pointermove", move);
      area.removeEventListener("pointerleave", leave);
    };
  }, [beside, word]);

  return <canvas ref={ref} className={word ? "waves waves-word" : "waves"} aria-hidden="true" />;
}
