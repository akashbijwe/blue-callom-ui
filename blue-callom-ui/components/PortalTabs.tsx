"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const tabs = [
  { label: "Messages", href: "/messages" },
  { label: "My rewards", href: "/messages#rewards" },
  { label: "Settings", href: "/profile#settings" },
  { label: "My Portal", href: "/profile" },
  { label: "Password", href: "/profile#password" },
  { label: "Event Registration", href: "/profile#events" },
];

export default function PortalTabs() {
  const path = usePathname();
  return (
    <div className="tabs">
      {tabs.map((t) => (
        <Link key={t.label} href={t.href} className={t.href === path ? "active" : ""}>{t.label}</Link>
      ))}
    </div>
  );
}
