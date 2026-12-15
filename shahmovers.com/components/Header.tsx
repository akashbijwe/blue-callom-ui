"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Ico from "./Ico";
import { NAV, SERVICES, SITE } from "@/lib/data";

export default function Header() {
  const [sc, setSc] = useState(false); const [open, setOpen] = useState(false); const path = usePathname();
  useEffect(() => { const f = () => setSc(window.scrollY > 20); f(); window.addEventListener("scroll", f, { passive: true }); return () => window.removeEventListener("scroll", f); }, []);
  useEffect(() => { document.body.style.overflow = open ? "hidden" : ""; }, [open]);
  const close = () => setOpen(false);
  return (
    <header className={`hdr ${sc ? "sc" : ""}`}>
      <div className="wrap nav">
        <Link href="/" className="brand" onClick={close} aria-label="Shah Movers home"><Image src="/img/logo.png" alt="Shah Movers, Building Trust" width={522} height={120} priority /></Link>
        <nav className={`links ${open ? "open" : ""}`}>
          <div className="dd">
            <Link href="/services" className={path.startsWith("/services") ? "act" : ""} onClick={close}>Services <Ico name="chev" size={14} /></Link>
            <div className="dd-m">{SERVICES.map((s) => <Link key={s.slug} href={`/services/${s.slug}`} onClick={close}><span><Ico name={s.icon} size={18} /></span><b>{s.name}</b></Link>)}</div>
          </div>
          {NAV.filter(([n]) => n !== "Services").map(([n, h]) => <Link key={h} href={h} className={path === h ? "act" : ""} onClick={close}>{n}</Link>)}
          <a className="tel" href={`tel:${SITE.telOffice}`}><Ico name="phone" size={16} /> {SITE.office}</a>
          <Link className="btn btn-o sm" href="/contact#plan" onClick={close}>Get a quote</Link>
        </nav>
        <button className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}><Ico name={open ? "x" : "menu"} size={26} /></button>
      </div>
    </header>
  );
}
