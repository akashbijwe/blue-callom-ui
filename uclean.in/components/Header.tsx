"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { CONTACT, NAV } from "@/lib/data";

export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  return (
    <header className="header">
      <div className="wrap">
        <Link href="/" aria-label="UClean home"><Image src="/img/logo.png" alt="UClean — We love laundry" width={216} height={60} className="logo-img" priority /></Link>
        <nav className={`nav ${open ? "open" : ""}`} onClick={() => setOpen(false)}>
          {NAV.map((n) => {
            const active = n.href === "/" ? path === "/" : path.startsWith(n.href);
            return <Link key={n.href} href={n.href} className={active ? "active" : ""}>{n.label}</Link>;
          })}
        </nav>
        <div className="actions">
          <a href={CONTACT.whatsapp} target="_blank" rel="noopener" className="btn btn-ghost">Login/Signup</a>
          <a href={CONTACT.whatsapp} target="_blank" rel="noopener" className="btn btn-primary">Order Now</a>
          <button className="burger" aria-label="Menu" onClick={() => setOpen(!open)}><span /></button>
        </div>
      </div>
    </header>
  );
}
