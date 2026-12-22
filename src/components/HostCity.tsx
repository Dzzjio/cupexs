"use client";

import Image from "next/image";
import { useState } from "react";
import { CITY } from "@/data/site";
import { ChevronLeft, ChevronRight } from "./Icons";
import { Video } from "./Video";

const VIDEO = { src: "/video/tbilisi.jpg", alt: "Discover Tbilisi video" };
const SLIDES = [VIDEO, ...CITY];

export function HostCity() {
  const [current, setCurrent] = useState(0);
  const go = (step: number) => setCurrent((i) => (i + step + SLIDES.length) % SLIDES.length);
  return (
    <section className="section city">
      <div className="wrap">
        <div className="section-head">
          <h2>Host city: Tbilisi</h2>
          <div className="pager">
            <span aria-live="polite">{current + 1} / {SLIDES.length}</span>
            <button type="button" className="round" aria-label="Previous city view" onClick={() => go(-1)}><ChevronLeft /></button>
            <button type="button" className="round" aria-label="Next city view" onClick={() => go(1)}><ChevronRight /></button>
          </div>
        </div>
        <div className="city-stage">
          {current === 0
            ? <Video id="IXVt5bQ036E" title="Discover Tbilisi" poster={VIDEO.src} />
            : <Image key={current} src={SLIDES[current].src} alt={SLIDES[current].alt} fill sizes="(max-width: 1600px) 100vw, 1472px" />}
        </div>
        <div className="city-thumbs">
          {SLIDES.map((s, i) => (
            <button key={s.src} type="button" aria-label={`Show ${s.alt}`} aria-current={i === current} onClick={() => setCurrent(i)}>
              <Image src={s.src} alt="" fill sizes="130px" />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
