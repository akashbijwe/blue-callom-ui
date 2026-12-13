"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const NAV = [["Platform", "/platform"], ["FLOE", "/floe"], ["Services", "/services"], ["Industries", "/industries"], ["Company", "/company"]];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [sc, setSc] = useState(false);
  const path = usePathname();
  useEffect(() => { const f = () => setSc(window.scrollY > 24); f(); window.addEventListener("scroll", f, { passive: true }); return () => window.removeEventListener("scroll", f); }, []);
  return (
    <header className={`hdr ${sc ? "sc" : ""} ${open ? "op" : ""}`}>
      <div className="wrap nav">
        <Link href="/" className="brand" onClick={() => setOpen(false)}>
          <Image className="l-w" src="/img/logo-white.png" alt="Aerial Vantage" width={427} height={323} priority />
          <Image className="l-c" src="/img/logo.png" alt="" width={427} height={323} priority />
        </Link>
        <nav className={open ? "links open" : "links"}>
          {NAV.map(([n, h]) => <Link key={h} href={h} className={path === h ? "act" : ""} onClick={() => setOpen(false)}>{n}</Link>)}
          <Link className="btn btn-p sm" href="/contact" onClick={() => setOpen(false)}>Schedule a demo</Link>
        </nav>
        <button className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}><span /><span /><span /></button>
      </div>
    </header>
  );
}
