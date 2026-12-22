"use client";

import { useEffect, useRef } from "react";

const DURATION = 1000;
const format = (n: number) => n.toLocaleString("en-US");

/** Counts from 0 to `value` once the page opens. Screen readers and no-JS visitors get the final value. */
export function CountUp({ value, suffix = "" }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const show = (n: number) => { el.textContent = format(n) + suffix; };
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      show(value);
      return;
    }
    let frame = 0;
    let start: number | undefined;
    const tick = (now: number) => {
      start ??= now;
      const t = Math.min(1, (now - start) / DURATION);
      show(Math.round(value * (1 - (1 - t) ** 2)));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [value, suffix]);

  const final = format(value) + suffix;
  return (
    <span className="count">
      <span className="sr-only">{final}</span>
      <span className="count-space" aria-hidden="true">{final}</span>
      <span className="count-live" aria-hidden="true" ref={ref}>0{suffix}</span>
    </span>
  );
}
