"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NAV } from "@/data/site";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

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
          <Image src="/logo.png" alt="CupExS home" width={900} height={365} sizes="160px" loading="eager" />
        </Link>
        <button type="button" className="menu-button" aria-expanded={open} aria-controls="site-nav" onClick={() => setOpen(!open)}>
          {open ? "Close" : "Menu"}
        </button>
        <nav id="site-nav" aria-label="Main" className={open ? "site-nav is-open" : "site-nav"}>
          {NAV.map(({ href, label, tag }) => (
            <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined} onClick={close}>
              {label}{tag && <span className="nav-tag">{tag}</span>}
            </Link>
          ))}
          <span className="nav-disabled">Registration<span className="nav-tag">Soon</span></span>
        </nav>
      </div>
    </header>
  );
}
