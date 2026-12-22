"use client";

import { useEffect, useRef } from "react";
import { ChevronUp } from "./Icons";

const SHOW_AFTER = 300;

/** Appears once the reader has scrolled. The ring shows how much of the page is behind them. */
export function ScrollToTop() {
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const el = button.current;
    if (!el) return;
    let frame = 0;
    const read = () => {
      frame = 0;
      const length = document.documentElement.scrollHeight - window.innerHeight;
      // Zoomed browsers can stop a fraction of a pixel short of the end.
      const atEnd = window.scrollY >= length - 2;
      const progress = length <= 0 ? 0 : atEnd ? 1 : Math.max(0, window.scrollY / length);
      el.style.setProperty("--progress", progress.toFixed(4));
      el.toggleAttribute("data-visible", window.scrollY > SHOW_AFTER);
    };
    const queue = () => { frame ||= requestAnimationFrame(read); };
    read();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    // Pages differ in length, and images or tables can change it after loading.
    const resize = new ResizeObserver(queue);
    resize.observe(document.body);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
      resize.disconnect();
    };
  }, []);

  // Smooth or instant follows `scroll-behavior` in globals.css, which respects reduced motion.
  return (
    <button ref={button} type="button" className="to-top" aria-label="Back to top" onClick={() => window.scrollTo({ top: 0 })}>
      <svg className="to-top-ring" viewBox="0 0 56 56" aria-hidden="true">
        <circle cx="28" cy="28" r="26" />
        <circle cx="28" cy="28" r="26" pathLength="1" />
      </svg>
      <ChevronUp />
    </button>
  );
}
