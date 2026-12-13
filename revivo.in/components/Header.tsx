"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { WA } from "@/lib/data";

const NAV = [["Services", "/services"], ["Pricing", "/pricing"], ["Locations", "/locations"], ["Franchise", "/franchise"], ["Contact", "/contact"]];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [sc, setSc] = useState(false);
  useEffect(() => { const f = () => setSc(window.scrollY > 8); f(); window.addEventListener("scroll", f, { passive: true }); return () => window.removeEventListener("scroll", f); }, []);
  return (
    <header className={`hdr ${sc ? "sc" : ""}`}>
      <div className="nav">
        <Link href="/" className="brand" onClick={() => setOpen(false)}><Image src="/img/logo.png" alt="Revivo" width={420} height={98} priority /></Link>
        <nav className={open ? "links open" : "links"}>
          {NAV.map(([n, h]) => <Link key={h} href={h} onClick={() => setOpen(false)}>{n}</Link>)}
          <a className="btn btn-primary sm" href={WA("Hi Revivo, I would like to book a pickup.")} target="_blank" rel="noreferrer">Book now</a>
        </nav>
        <button className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}><span /><span /><span /></button>
      </div>
    </header>
  );
}
