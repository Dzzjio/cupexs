"use client";

import Image from "next/image";
import { useState } from "react";
import { ChevronLeft, ChevronRight } from "./Icons";

const PAGES = Array.from({ length: 33 }, (_, i) => ({ src: `/comics/${i + 1}.jpg`, alt: `Comic page ${i + 1}` }));
const LEAVES = Math.ceil(PAGES.length / 2);
const LAST = LEAVES - 1;

export function ComicBook() {
  // Number of leaves already turned: 0 shows the cover, n shows pages 2n and 2n + 1.
  const [turned, setTurned] = useState(0);
  const go = (step: number) => setTurned((n) => Math.max(0, Math.min(LAST, n + step)));
  const position = turned === 0 ? "Cover" : `Pages ${turned * 2} and ${turned * 2 + 1}`;

  return (
    <section className="comics">
      <div className="wrap section comics-grid">
        <div>
          <h2 className="h2-small">CupExS 2024 in comics</h2>
          <p>The 2024 tournament on the shores of the Black Sea, drawn by Giorgi Skhirtladze.</p>
          <div className="pager comics-pager">
            <button type="button" className="round" aria-label="Previous comic pages" disabled={turned === 0} onClick={() => go(-1)}><ChevronLeft /></button>
            <button type="button" className="round" aria-label="Next comic pages" disabled={turned === LAST} onClick={() => go(1)}><ChevronRight /></button>
            <span aria-live="polite">{position}</span>
          </div>
        </div>

        <div className="book" data-closed={turned === 0}>
          {Array.from({ length: LEAVES }, (_, leaf) => {
            const front = PAGES[leaf * 2];
            const back = PAGES[leaf * 2 + 1];
            const isTurned = leaf < turned;
            // Leaves far from the open spread are hidden behind the others, so leave them out.
            if (Math.abs(leaf - turned + 0.5) > 2.5) return null;
            const showing = leaf === turned || leaf === turned - 1;
            return (
              <div
                key={leaf}
                className="leaf"
                aria-hidden={!showing}
                style={{ transform: `translateZ(${(isTurned ? leaf : LEAVES - leaf) * 0.4}px) rotateY(${isTurned ? -180 : 0}deg)` }}
              >
                <Image className="face" src={front.src} alt={isTurned ? "" : front.alt} fill sizes="(max-width: 900px) 1px, 400px" />
                {back && <Image className="face face-back" src={back.src} alt={isTurned ? back.alt : ""} fill sizes="(max-width: 900px) 1px, 400px" />}
              </div>
            );
          })}
          <button type="button" tabIndex={-1} aria-hidden="true" className="turn turn-back" onClick={() => go(-1)} />
          <button type="button" tabIndex={-1} aria-hidden="true" className="turn turn-on" onClick={() => go(1)} />
        </div>

        <div className="comic-strip" tabIndex={0} role="group" aria-label="Comic pages, scroll sideways">
          {PAGES.map((p) => <Image key={p.src} src={p.src} alt={p.alt} width={1400} height={1400} sizes="78vw" />)}
        </div>
      </div>
    </section>
  );
}
