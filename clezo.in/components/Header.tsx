"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { PHONE, PHONE_FMT, WA } from "@/lib/data";
import Icon from "./Icon";

const NAV = [["Home", "/"], ["Services", "/services"], ["Offers", "/offers"], ["About", "/about"], ["Contact", "/contact"]];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [sc, setSc] = useState(false);
  useEffect(() => { const f = () => setSc(window.scrollY > 8); f(); window.addEventListener("scroll", f, { passive: true }); return () => window.removeEventListener("scroll", f); }, []);
  return (
    <header className={`hdr ${sc ? "scrolled" : ""}`}>
      <div className="wrap nav">
        <Link href="/" className="brand" onClick={() => setOpen(false)}><Image src="/img/icon.png" alt="" width={44} height={44} priority /><span><b>Clezo</b><small>Express Laundry</small></span></Link>
        <nav className={open ? "links open" : "links"}>
          {NAV.map(([n, h]) => <Link key={h} href={h} onClick={() => setOpen(false)}>{n}</Link>)}
          <a className="tel" href={`tel:${PHONE}`}><Icon name="phone" size={16} /> {PHONE_FMT}</a>
          <a className="btn btn-primary sm" href={WA("Hi Clezo, I would like to book a doorstep pickup.")} target="_blank" rel="noreferrer">Book pickup</a>
        </nav>
        <button className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}><span /><span /><span /></button>
      </div>
    </header>
  );
}
