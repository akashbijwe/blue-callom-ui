"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Ico from "./Ico";
import { NAV, SERVICES, SITE } from "@/lib/data";

export default function Header() {
  const [sc, setSc] = useState(false);
  const [open, setOpen] = useState(false);
  const path = usePathname();
  useEffect(() => {
    const f = () => setSc(window.scrollY > 24);
    f(); window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  useEffect(() => { document.body.style.overflow = open ? "hidden" : ""; }, [open]);
  const close = () => setOpen(false);
  return (
    <header className={`hdr ${sc ? "scrolled" : ""}`}>
      <div className="topbar">
        <div className="wrap tb">
          <span><Ico name="pin" size={14} /> Karama, Dubai, UAE</span>
          <span className="tb-r">
            <a href={`tel:${SITE.tel1}`}><Ico name="phone" size={14} /> {SITE.phone1}</a>
            <a href={`mailto:${SITE.email}`}><Ico name="mail" size={14} /> {SITE.email}</a>
          </span>
        </div>
      </div>
      <div className="wrap nav">
        <Link href="/" className="brand" onClick={close} aria-label="Verden Logistics home"><Image src="/img/logo.png" alt="Verden Logistics" width={872} height={276} priority /></Link>
        <nav className={`links ${open ? "open" : ""}`}>
          <div className="dd">
            <Link href="/services" className={path.startsWith("/services") ? "act" : ""} onClick={close}>Services <Ico name="chev" size={14} /></Link>
            <div className="dd-m">
              {SERVICES.map((s) => <Link key={s.slug} href={`/services/${s.slug}`} onClick={close}><span><Ico name={s.icon} size={18} /></span><b>{s.name}</b><small>{s.short}</small></Link>)}
            </div>
          </div>
          {NAV.filter(([n]) => n !== "Services").map(([n, h]) => <Link key={h} href={h} className={path === h ? "act" : ""} onClick={close}>{n}</Link>)}
          <Link className="btn btn-t sm" href="/contact#quote" onClick={close}>Get a quote</Link>
        </nav>
        <button className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}><Ico name={open ? "x" : "menu"} size={26} /></button>
      </div>
    </header>
  );
}
