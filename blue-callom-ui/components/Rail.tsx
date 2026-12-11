"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Grid, Logout, Mail, Sparkle, User } from "./Icons";

const items = [
  { href: "/dashboard", icon: <Grid />, label: "Applications" },
  { href: "/messages", icon: <Mail />, label: "Messages" },
  { href: "/profile", icon: <User />, label: "Profile" },
];

export default function Rail() {
  const path = usePathname();
  return (
    <nav className="glass rail" aria-label="Main">
      <div className="mark"><Sparkle /></div>
      {items.map((i) => (
        <Link key={i.href} href={i.href} title={i.label} aria-label={i.label} className={path === i.href ? "active" : ""}>{i.icon}</Link>
      ))}
      <div className="spacer" />
      <Link href="/" title="Log out" aria-label="Log out"><Logout /></Link>
    </nav>
  );
}
