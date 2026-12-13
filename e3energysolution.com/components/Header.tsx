"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const NAV = [["Technology", "/technology"], ["Why E3", "/why-e3"], ["About", "/about"], ["Contact", "/contact"]];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [sc, setSc] = useState(false);
  const path = usePathname();
  useEffect(() => { const f = () => setSc(window.scrollY > 8); f(); window.addEventListener("scroll", f, { passive: true }); return () => window.removeEventListener("scroll", f); }, []);
  return (
    <header className={`hdr ${sc ? "sc" : ""}`}>
      <div className="nav">
        <Link href="/" className="brand" onClick={() => setOpen(false)}><Image src="/img/logo-full.png" alt="E3 Energy Solution" width={1460} height={550} priority /></Link>
        <nav className={open ? "links open" : "links"}>
          {NAV.map(([n, h]) => <Link key={h} href={h} className={path === h ? "act" : ""} onClick={() => setOpen(false)}>{n}</Link>)}
          <Link className="btn btn-g sm" href="/contact?i=budget" onClick={() => setOpen(false)}>Get budget pricing</Link>
        </nav>
        <button className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}><span /><span /><span /></button>
      </div>
    </header>
  );
}
