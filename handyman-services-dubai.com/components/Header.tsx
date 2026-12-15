"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Ico from "./Ico";
import { NAV, SITE, waLink } from "@/lib/data";

export default function Header() {
  const [scrolled, setScrolled] = useState(false); const [open, setOpen] = useState(false); const path = usePathname();
  useEffect(() => { const f = () => setScrolled(window.scrollY > 20); f(); window.addEventListener("scroll", f, { passive: true }); return () => window.removeEventListener("scroll", f); }, []);
  useEffect(() => { document.body.style.overflow = open ? "hidden" : ""; }, [open]);
  const close = () => setOpen(false);
  return (
    <header className={`hdr ${scrolled ? "scrolled" : ""}`}>
      <div className="wrap nav">
        <Link href="/" className="brand" onClick={close} aria-label="HMSD Handyman Services Dubai, home"><Image src="/img/logo.png" alt="HMSD Handyman Services Dubai" width={286} height={106} priority /></Link>
        <nav className={`links ${open ? "open" : ""}`}>
          {NAV.map(([n, h]) => <Link key={h} href={h} className={path === h || (h !== "/" && path.startsWith(h + "/")) ? "act" : ""} onClick={close}>{n}</Link>)}
          <a className="tel" href={`tel:${SITE.tel}`}><Ico name="phone" size={16} /> {SITE.phone}</a>
          <a className="btn btn-o sm" href={waLink("Hi HMSD, I need a handyman quote.")} target="_blank" rel="noopener" onClick={close}>WhatsApp us</a>
        </nav>
        <button className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}><Ico name={open ? "x" : "menu"} size={26} /></button>
      </div>
    </header>
  );
}
