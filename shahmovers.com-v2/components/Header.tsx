"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { NAV, SITE } from "@/lib/data";

export default function Header() {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  const close = () => setOpen(false);
  return (
    <header className="nav">
      <div className="container">
        <div className="nav__in">
          <Link href="/" className="nav__logo" onClick={close} aria-label="Shah Movers home">
            <Image src="/img/logo.png" alt="Shah Movers, Building Trust" width={522} height={120} priority />
          </Link>
          <button className="nav__burger" aria-expanded={open} aria-controls="nav-links" onClick={() => setOpen(!open)}>{open ? "Close" : "Menu"}</button>
          <nav className="nav__links" id="nav-links" aria-label="Main" data-open={open}>
            {NAV.map(([n, h]) => (
              <Link key={h} href={h} aria-current={path === h || (h !== "/" && path.startsWith(h + "/")) ? "page" : undefined} onClick={close}>{n}</Link>
            ))}
            <a className="nav__tel" href={`tel:${SITE.telOffice}`}>{SITE.office}</a>
            <Link className="btn btn--primary btn--sm" href="/contact#plan" onClick={close}>Get a free quote</Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
