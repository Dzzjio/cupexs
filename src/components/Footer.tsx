import Image from "next/image";
import Link from "next/link";
import { CONTACT, NAV } from "@/data/site";
import { WavePattern } from "./WavePattern";

export function Footer() {
  return (
    <footer className="site-footer">
      <WavePattern beside="nav, .footer-contact" />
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
