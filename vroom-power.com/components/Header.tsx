"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const NAV = [["VS3000", "/vs3000"], ["Markets", "/markets"], ["Company", "/company"], ["Dealers", "/get-a-quote"]];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [sc, setSc] = useState(false);
  const path = usePathname();
  useEffect(() => { const f = () => setSc(window.scrollY > 24); f(); window.addEventListener("scroll", f, { passive: true }); return () => window.removeEventListener("scroll", f); }, []);
  return (
    <header className={`hdr ${sc ? "sc" : ""} ${open ? "op" : ""}`}>
      <div className="wrap nav">
        <Link href="/" className="brand" onClick={() => setOpen(false)}>
          <Image className="l-w" src="/img/logo-rw.png" alt="Vroom Power" width={700} height={358} priority />
          <Image className="l-c" src="/img/logo.png" alt="" width={700} height={358} priority />
        </Link>
        <nav className={open ? "links open" : "links"}>
          {NAV.map(([n, h]) => <Link key={h} href={h} className={path === h ? "act" : ""} onClick={() => setOpen(false)}>{n}</Link>)}
          <Link className="btn btn-o2 sm" href="/get-a-quote" onClick={() => setOpen(false)}>Get a quote</Link>
        </nav>
        <button className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}><span /><span /><span /></button>
      </div>
    </header>
  );
}
