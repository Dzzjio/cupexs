"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NAV } from "@/data/site";
import { NewTag } from "./NewTag";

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
          <Image src="/logo.png" alt="CupExS home" width={900} height={365} sizes="170px" loading="eager" />
        </Link>
        <button type="button" className="menu-button" aria-expanded={open} aria-controls="site-nav" onClick={() => setOpen(!open)}>
          {open ? "Close" : "Menu"}
        </button>
        <nav id="site-nav" aria-label="Main" className={open ? "site-nav is-open" : "site-nav"}>
          {NAV.filter(({ href }) => href !== "/").map(({ href, label }) => (
            <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined} onClick={close}>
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
