"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { Photo } from "@/data/site";
import { ChevronLeft, ChevronRight, Close } from "./Icons";

const smooth = (): ScrollBehavior =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";

export function PhotoReel({ title, photos }: { title: string; photos: Photo[] }) {
  const reel = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const [zoomed, setZoomed] = useState<number | null>(null);
  const total = photos.length;

  const items = () => [...(reel.current?.children ?? [])] as HTMLElement[];

  const onScroll = () => {
    const el = reel.current;
    if (!el) return;
    if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 4) return setIndex(total - 1);
    const list = items();
    const offsets = list.map((n) => Math.abs(n.offsetLeft - list[0].offsetLeft - el.scrollLeft));
    setIndex(offsets.indexOf(Math.min(...offsets)));
  };

  const go = (step: number) => {
    const list = items();
    const next = list[(index + step + total) % total];
    reel.current?.scrollTo({ left: next.offsetLeft - list[0].offsetLeft, behavior: smooth() });
  };

  const open = (i: number) => { setZoomed(i); dialog.current?.showModal(); };
  const turn = (step: number) => setZoomed((i) => ((i ?? 0) + step + total) % total);
  const photo = zoomed === null ? null : photos[zoomed];

  return (
    <section className="section reel-section">
      <div className="wrap section-head">
        <h2>{title}</h2>
        <div className="pager">
          <span aria-live="polite">{index + 1} / {total}</span>
          <button type="button" className="round" aria-label="Previous photo" onClick={() => go(-1)}><ChevronLeft /></button>
          <button type="button" className="round" aria-label="Next photo" onClick={() => go(1)}><ChevronRight /></button>
        </div>
      </div>
      <div className="reel" ref={reel} onScroll={onScroll}>
        {photos.map((p, i) => (
          <button type="button" key={p.src} onClick={() => open(i)} aria-label={`Enlarge photo: ${p.alt}`} style={{ aspectRatio: `${p.width} / ${p.height}` }}>
            <Image src={p.src} alt="" fill sizes="(max-width: 700px) 88vw, 860px" />
          </button>
        ))}
      </div>
      <dialog
        ref={dialog}
        className="lightbox"
        aria-label={title}
        onClose={() => setZoomed(null)}
        onClick={(e) => { if (!(e.target as Element).closest("img, figcaption")) dialog.current?.close(); }}
        onKeyDown={(e) => { if (e.key === "ArrowLeft") turn(-1); if (e.key === "ArrowRight") turn(1); }}
      >
        {photo && (
          <figure>
            <Image key={photo.src} src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} sizes="96vw" />
            <figcaption>
              <span>{photo.alt}</span>
              <span className="pager">
                <button type="button" className="round" aria-label="Previous photo" onClick={() => turn(-1)}><ChevronLeft /></button>
                <button type="button" className="round" aria-label="Next photo" onClick={() => turn(1)}><ChevronRight /></button>
                <button type="button" className="round" aria-label="Close" onClick={() => dialog.current?.close()}><Close /></button>
              </span>
            </figcaption>
          </figure>
        )}
      </dialog>
    </section>
  );
}
