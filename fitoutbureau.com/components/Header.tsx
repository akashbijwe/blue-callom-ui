"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Ico from "./Ico";
import { NAV, SITE } from "@/lib/data";

export default function Header() {
  const [sc, setSc] = useState(false); const [open, setOpen] = useState(false); const path = usePathname();
  useEffect(() => { const f = () => setSc(window.scrollY > 24); f(); window.addEventListener("scroll", f, { passive: true }); return () => window.removeEventListener("scroll", f); }, []);
  useEffect(() => { document.body.style.overflow = open ? "hidden" : ""; }, [open]);
  const close = () => setOpen(false);
  return (
    <header className={`hdr ${sc ? "scrolled" : ""} ${open ? "menu-open" : ""}`}>
      <div className="wrap nav">
        <Link href="/" className="brand" onClick={close} aria-label="Fitout Bureau Interiors home">
          <Image src="/img/logo.png" alt="" width={134} height={68} priority />
          <span><b>Fitout Bureau</b><small className="mono">Interiors · Dubai</small></span>
        </Link>
        <nav className={`links ${open ? "open" : ""}`} aria-label="Main">
          {NAV.map(([n, h], i) => <Link key={h} href={h} className={path.startsWith(h) ? "act" : ""} onClick={close}><span className="mono">0{i + 1}</span>{n}</Link>)}
          <a className="tel" href={`tel:${SITE.tel}`}><Ico name="phone" size={15} /> {SITE.phone}</a>
          <Link className="btn btn-b sm" href="/contact#enquire" onClick={close}>Free consultation</Link>
        </nav>
        <button className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}><Ico name={open ? "x" : "menu"} size={26} /></button>
      </div>
    </header>
  );
}
