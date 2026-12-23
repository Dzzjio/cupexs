"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CONTACT, NAV } from "@/data/site";
import { WavePattern } from "./WavePattern";

/** On the home page the footer opens with an invitation, and one wave pattern runs behind both. */
export function Footer() {
  const home = usePathname() === "/";
  return (
    <footer className="site-footer">
      <WavePattern beside={home ? ".closing h2, .closing p, nav, .footer-contact" : "nav, .footer-contact"} />
      {home && (
        <div className="wrap closing">
          <h2>Ready to explore CupExS?</h2>
          <p>Start with the problems and see what CupExS is about.</p>
          <Link href="/problems" className="button button-white">Explore problems</Link>
        </div>
      )}
      <div className="wrap site-footer-grid">
        <Link href="/" className="footer-brand"><Image src="/logo.png" alt="CupExS home" width={900} height={365} sizes="200px" /></Link>
        <nav aria-label="Footer">
          {NAV.map(({ href, label }) => <Link key={href} href={href}>{label}</Link>)}
        </nav>
        <div className="footer-contact">
          <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
          <a href={`tel:${CONTACT.tel}`}>{CONTACT.phone}</a>
        </div>
      </div>
    </footer>
  );
}
