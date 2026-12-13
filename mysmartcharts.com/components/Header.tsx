"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const NAV = [["Product", "/product"], ["Security", "/security"], ["Contact", "/contact"]];

export function Logo({ light = false }: { light?: boolean }) {
  return <span className={`logo ${light ? "lt" : ""}`}><Image src="/img/mark.svg" alt="" width={44} height={33} /><b>SMART</b><span>Charts</span></span>;
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const [sc, setSc] = useState(false);
  const path = usePathname();
  useEffect(() => { const f = () => setSc(window.scrollY > 10); f(); window.addEventListener("scroll", f, { passive: true }); return () => window.removeEventListener("scroll", f); }, []);
  return (
    <header className={`hdr ${sc ? "sc" : ""}`}>
      <div className="wrap nav">
        <Link href="/" aria-label="SMARTCharts home" onClick={() => setOpen(false)}><Logo /></Link>
        <nav className={open ? "links open" : "links"}>
          {NAV.map(([n, h]) => <Link key={h} href={h} className={path === h ? "act" : ""} onClick={() => setOpen(false)}>{n}</Link>)}
          <Link className="btn btn-p sm" href="/contact" onClick={() => setOpen(false)}>Book a discovery call</Link>
        </nav>
        <button className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}><span /><span /><span /></button>
      </div>
    </header>
  );
}
