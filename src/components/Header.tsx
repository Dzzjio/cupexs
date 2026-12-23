"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { type PointerEvent, useEffect, useRef, useState } from "react";
import { NAV } from "@/data/site";
import { NewTag } from "./NewTag";

const PULL = 70; // Pixels the sheet is dragged before it closes
const FLICK = 0.5; // Or how fast, in pixels per millisecond

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  const drag = useRef<{ y: number; time: number; moved: number } | null>(null);
  const dragged = useRef(false);

  // On phones the menu is a sheet that follows the finger down
  const grab = (e: PointerEvent<HTMLElement>) => {
    dragged.current = false;
    if (open && e.isPrimary && e.button === 0) drag.current = { y: e.clientY, time: e.timeStamp, moved: 0 };
  };
  const pull = (e: PointerEvent<HTMLElement>) => {
    if (!drag.current || !e.isPrimary) return;
    const moved = Math.max(0, e.clientY - drag.current.y);
    drag.current.moved = moved;
    if (!dragged.current && moved < 5) return;
    if (!dragged.current) {
      dragged.current = true;
      e.currentTarget.setPointerCapture(e.pointerId);
      e.currentTarget.dataset.dragging = "";
    }
    e.currentTarget.style.setProperty("--drag", `${moved}px`);
  };
  const release = (e: PointerEvent<HTMLElement>) => {
    if (!drag.current || !e.isPrimary) return;
    const { time, moved } = drag.current;
    drag.current = null;
    delete e.currentTarget.dataset.dragging;
    e.currentTarget.style.removeProperty("--drag");
    if (e.type === "pointerup" && dragged.current && (moved > PULL || (moved > 20 && moved / (e.timeStamp - time) > FLICK))) close();
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="site-header">
      <div className="wrap site-header-bar">
        <Link href="/" className="brand" onClick={close}>
          <Image src="/logo.png" alt="CupExS home" width={900} height={365} sizes="170px" loading="eager" />
        </Link>
        <button type="button" className="menu-button" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="site-nav" onClick={() => setOpen(!open)}>
          <i /><i />
        </button>
        <div className={open ? "menu-shade is-open" : "menu-shade"} onClick={close} />
        <nav
          id="site-nav"
          aria-label="Main"
          className={open ? "site-nav is-open" : "site-nav"}
          onPointerDown={grab}
          onPointerMove={pull}
          onPointerUp={release}
          onPointerCancel={release}
          // Letting go over a link after a drag should not open it. Keyboard clicks have no detail
          onClickCapture={(e) => { if (dragged.current && e.detail) { e.preventDefault(); e.stopPropagation(); } }}
        >
          <button type="button" className="menu-grip" aria-label="Close menu" onClick={close} />
          {NAV.filter(({ href }) => href !== "/").map(({ href, label }) => (
            <Link key={href} href={href} draggable={false} aria-current={pathname === href ? "page" : undefined} onClick={close}>
              {label}
              {href === "/cupexs-academy" && <NewTag entered={pathname === href} />}
            </Link>
          ))}
          <span className="nav-soon">Registration opens soon</span>
        </nav>
      </div>
    </header>
  );
}
