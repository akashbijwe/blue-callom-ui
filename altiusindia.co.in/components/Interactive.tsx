"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import Ico from "./Ico";
import { GIFTS, KBRANDS, SITE } from "@/lib/data";

export function Ripple() {
  useEffect(() => {
    const f = (e: MouseEvent) => {
      const b = (e.target as HTMLElement).closest(".btn") as HTMLElement | null; if (!b) return;
      const r = b.getBoundingClientRect(); const s = document.createElement("span");
      s.className = "rip"; s.style.left = `${e.clientX - r.left}px`; s.style.top = `${e.clientY - r.top}px`;
      b.appendChild(s); setTimeout(() => s.remove(), 650);
    };
    document.addEventListener("click", f); return () => document.removeEventListener("click", f);
  }, []);
  return null;
}

export function StickyBar() {
  return (
    <div className="sbar">
      <a href={`tel:${SITE.tel}`}><Ico name="phone" size={18} /> Call us</a>
      <a href={`mailto:${SITE.email}`} className="em"><Ico name="mail" size={18} /> Email</a>
    </div>
  );
}

/* Hover-to-open panels of the gift categories (tap on mobile) */
export function GiftExplorer() {
  const [a, setA] = useState(8);
  return (
    <div className="gx">
      {GIFTS.map((g, i) => (
        <button key={g.n} className={`gx-p ${i === a ? "on" : ""}`} onMouseEnter={() => setA(i)} onFocus={() => setA(i)} onClick={() => setA(i)} aria-pressed={i === a}>
          <Image src={g.img} alt="" fill sizes="(max-width:800px) 100vw, 50vw" style={{ objectFit: "cover" }} />
          <i className="gx-sh" />
          <span className="gx-n">{String(i + 1).padStart(2, "0")}</span>
          <span className="gx-t">{g.n}</span>
        </button>
      ))}
    </div>
  );
}

export function Marquee({ items }: { items: string[] }) {
  const row = [...items, ...items];
  return (
    <div className="mq" aria-hidden="true"><div className="mq-t">{row.map((t, i) => <span key={i}>{t}<i /></span>)}</div></div>
  );
}

export function BrandWall() {
  return (
    <div className="bw">
      {KBRANDS.map(([n, f]) => <div key={f} className="bw-i" title={n}><Image src={`/img/f/${f}.png`} alt={n} width={100} height={100} /></div>)}
    </div>
  );
}

/* Gifting / stay brief: opens the visitor's email app, addressed to the public business email */
export function BriefForm() {
  const [picked, setPicked] = useState<string[]>([]);
  const [f, setF] = useState({ type: "Corporate gifting", team: "", city: "", name: "", company: "", phone: "", note: "" });
  const [sent, setSent] = useState(false);
  const tog = (n: string) => setPicked((p) => (p.includes(n) ? p.filter((x) => x !== n) : [...p, n]));
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => setF({ ...f, [k]: e.target.value });
  const send = (e: React.FormEvent) => {
    e.preventDefault(); setSent(true);
    const body = `Enquiry type: ${f.type}\n${f.type === "Corporate gifting" ? `Categories of interest: ${picked.join(", ") || "Not decided yet"}\nNumber of recipients: ${f.team}\nDelivery locations: ${f.city}` : `Stay location and dates: ${f.city}\nNumber of guests: ${f.team}`}\n\n${f.note}\n\nName: ${f.name}\nCompany: ${f.company}\nPhone: ${f.phone}`;
    window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent("Enquiry: " + f.type)}&body=${encodeURIComponent(body)}`;
  };
  const gifting = f.type === "Corporate gifting";
  return (
    <form className="brief" onSubmit={send}>
      <div className="seg" role="tablist">
        {["Corporate gifting", "Service apartments"].map((t) => <button type="button" key={t} className={f.type === t ? "on" : ""} onClick={() => setF({ ...f, type: t })}>{t}</button>)}
      </div>
      {gifting && (
        <div className="chips" aria-label="Gift categories">
          {GIFTS.map((g) => <button type="button" key={g.n} className={picked.includes(g.n) ? "on" : ""} onClick={() => tog(g.n)} aria-pressed={picked.includes(g.n)}>{g.n}</button>)}
        </div>
      )}
      <div className="fg2">
        <label>{gifting ? "Number of recipients" : "Number of guests"}<input value={f.team} onChange={set("team")} placeholder={gifting ? "e.g. 250 employees" : "e.g. 3 guests"} /></label>
        <label>{gifting ? "Delivery locations" : "City and dates"}<input value={f.city} onChange={set("city")} placeholder={gifting ? "e.g. Pune, Mumbai, Bengaluru" : "e.g. Pune, 12 to 20 March"} /></label>
        <label>Your name<input required value={f.name} onChange={set("name")} /></label>
        <label>Company<input value={f.company} onChange={set("company")} /></label>
        <label className="full">Phone<input value={f.phone} onChange={set("phone")} inputMode="tel" /></label>
        <label className="full">Anything else we should know<textarea rows={3} value={f.note} onChange={set("note")} /></label>
      </div>
      <button className="btn btn-l" type="submit">Send brief by email <Ico name="arrow" size={18} /></button>
      {sent && <p className="fine">Your email app should open with the brief. If not, write to <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.</p>}
    </form>
  );
}

export function LinkArrow({ href, children }: { href: string; children: React.ReactNode }) {
  return <Link className="la" href={href}>{children} <Ico name="arrow" size={16} /></Link>;
}
