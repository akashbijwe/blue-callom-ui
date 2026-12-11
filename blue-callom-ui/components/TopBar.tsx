"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Help, Mail } from "./Icons";

const links = [
  { href: "/dashboard", label: "Applications" },
  { href: "/messages", label: "Messages" },
  { href: "/profile", label: "Profile" },
];

export default function TopBar() {
  const path = usePathname();
  return (
    <header className="topbar">
      <div className="glass topbar-inner">
        <Link href="/dashboard"><Image src="/logo.png" alt="BlueCallom" width={222} height={47} className="logo" priority /></Link>
        <nav className="topnav">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className={path === l.href ? "active" : ""}>{l.label}</Link>
          ))}
        </nav>
        <div className="top-actions">
          <Link href="/messages" className="icon-btn" aria-label="Messages"><Mail /></Link>
          <button className="icon-btn" aria-label="Help"><Help /></button>
        </div>
      </div>
    </header>
  );
}
