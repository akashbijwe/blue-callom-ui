"use client";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { BIZ, waLink } from "@/lib/data";
import Ico from "./Ico";

const NAV = [
  { h: "/", l: "Home" },
  { h: "/services", l: "Services" },
  { h: "/pricing", l: "Plan & price" },
  { h: "/about", l: "About" },
  { h: "/contact", l: "Contact" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 24);
    f(); window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  useEffect(() => { document.body.style.overflow = open ? "hidden" : ""; }, [open]);
  return (
    <header className={`hd ${scrolled ? "scrolled" : ""}`}>
      <div className="hd-top">
        <span><i className="live" /> {BIZ.hours.split(",")[0]}</span>
        <a href={`tel:${BIZ.tel}`}>{BIZ.phone}</a>
      </div>
      <div className="wrap hd-in">
        <Link href="/" className="hd-logo" onClick={() => setOpen(false)}>
          <Image src="/img/logo.png" alt="Movers in Dubai" width={868} height={380} priority />
        </Link>
        <nav className="hd-nav" aria-label="Main">
          {NAV.map((n) => <Link key={n.h} href={n.h}>{n.l}</Link>)}
        </nav>
        <a className="btn btn-or hd-cta" href={waLink()} target="_blank" rel="noopener">WhatsApp a quote <Ico name="arrow" size={16} /></a>
        <button className="hd-burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}><Ico name={open ? "x" : "menu"} size={26} /></button>
      </div>
      <div className={`mnav ${open ? "open" : ""}`}>
        {NAV.map((n, i) => <Link key={n.h} href={n.h} onClick={() => setOpen(false)} style={{ transitionDelay: `${i * 50}ms` }}><span>0{i + 1}</span>{n.l}</Link>)}
        <a className="btn btn-or" href={waLink()} target="_blank" rel="noopener">WhatsApp a quote</a>
        <a className="mnav-tel" href={`tel:${BIZ.tel}`}>{BIZ.phone}</a>
      </div>
    </header>
  );
}
