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
    <header className={`hdr ${sc ? "scrolled" : ""}`}>
      <div className="wrap nav">
        <Link href="/" className="brand" onClick={close} aria-label="Dubai Wall Paint Services home"><Image src="/img/logo.png" alt="Dubai Wall Paint Services" width={886} height={281} priority /></Link>
        <nav className={`links ${open ? "open" : ""}`}>
          <Link href="/" className={path === "/" ? "act" : ""} onClick={close}>Home</Link>
          {NAV.map(([n, h]) => <Link key={h} href={h} className={path.startsWith(h) ? "act" : ""} onClick={close}>{n}</Link>)}
          <a className="tel" href={`tel:${SITE.tel}`}><Ico name="phone" size={16} /> {SITE.phone}</a>
          <Link className="btn btn-g sm" href="/contact#quote" onClick={close}>Free quote</Link>
        </nav>
        <button className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}><Ico name={open ? "x" : "menu"} size={26} /></button>
      </div>
    </header>
  );
}
