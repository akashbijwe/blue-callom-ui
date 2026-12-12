"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { SERVICES, WHATSAPP } from "@/lib/data";

export default function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <header className="hdr">
      <div className="topbar">
        <div className="wrap">
          <span>Flat 20% off on your 1st order · Free pickup &amp; delivery</span>
          <a href="tel:+917677250250">Call +91 76772 50250</a>
        </div>
      </div>
      <div className="wrap nav">
        <Link href="/" onClick={close} aria-label="Tumbledry home"><Image src="/img/logo.png" alt="Tumbledry" width={328} height={94} priority className="logo" /></Link>
        <nav className={open ? "links open" : "links"}>
          <div className="dd">
            <Link href="/services" onClick={close}>Services ▾</Link>
            <div className="menu">{SERVICES.map((s) => <Link key={s.slug} href={`/services/${s.slug}`} onClick={close}>{s.name}</Link>)}</div>
          </div>
          <Link href="/pricing" onClick={close}>Pricing</Link>
          <Link href="/locations" onClick={close}>Store Locator</Link>
          <Link href="/franchise" onClick={close}>Get Franchise</Link>
          <Link href="/contact" onClick={close}>Contact</Link>
          <a className="btn btn-orange sm" href={WHATSAPP} target="_blank" rel="noreferrer">Chat on WhatsApp</a>
        </nav>
        <button className="burger" aria-label="Menu" onClick={() => setOpen(!open)}><span /><span /><span /></button>
      </div>
    </header>
  );
}
