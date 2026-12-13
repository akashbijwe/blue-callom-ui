"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

const NAV = [["Technology", "/technology"], ["About", "/about"], ["Patents", "/patents"], ["Distributors", "/distributors"]];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [sc, setSc] = useState(false);
  useEffect(() => { const f = () => setSc(window.scrollY > 8); f(); window.addEventListener("scroll", f, { passive: true }); return () => window.removeEventListener("scroll", f); }, []);
  return (
    <header className={`hdr ${sc ? "sc" : ""}`}>
      <div className="nav">
        <Link href="/" className="brand" onClick={() => setOpen(false)}><Image src="/img/logo.png" alt="Cremmjoy" width={550} height={182} priority /></Link>
        <nav className={open ? "links open" : "links"}>
          {NAV.map(([n, h]) => <Link key={h} href={h} onClick={() => setOpen(false)}>{n}</Link>)}
          <Link href="/contact" onClick={() => setOpen(false)}>Contact</Link>
          <Link className="btn btn-primary sm" href="/contact?i=machine" onClick={() => setOpen(false)}>I want Cremmjoy</Link>
        </nav>
        <button className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}><span /><span /><span /></button>
      </div>
    </header>
  );
}
