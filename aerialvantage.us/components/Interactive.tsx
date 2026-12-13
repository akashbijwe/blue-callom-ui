"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { EMAIL, INDUSTRIES, MAIL, PLATFORM_TABS } from "@/lib/data";
import Ico from "./Ico";

/* ---- Click ripple on every .btn ---- */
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

/* ---- Accelerate capability tabs ---- */
export function PlatformTabs() {
  const [a, setA] = useState(0);
  const t = PLATFORM_TABS[a];
  return (
    <div className="ptabs">
      <div className="pt-l" role="tablist">
        {PLATFORM_TABS.map((x, n) => (
          <button key={x.k} role="tab" aria-selected={n === a} className={n === a ? "on" : ""} onClick={() => setA(n)}>
            <span>0{n + 1}</span>{x.k}
          </button>
        ))}
      </div>
      <div className="pt-r" key={t.k}>
        <div className="pt-shot"><Image src={t.img} alt={`Accelerate ${t.k} screen`} fill sizes="(max-width:900px) 100vw, 55vw" style={{ objectFit: "contain" }} /></div>
        <p>{t.d}</p>
        <ul>{t.pts.map((p) => <li key={p}><Ico name="check" size={16} /> {p}</li>)}</ul>
      </div>
    </div>
  );
}

/* ---- Expanding industry panels ---- */
export function IndustryPanels() {
  const [a, setA] = useState(0);
  return (
    <div className="ind">
      {INDUSTRIES.map((x, n) => (
        <article key={x.k} className={`ip ${n === a ? "on" : ""}`} onMouseEnter={() => setA(n)} onFocus={() => setA(n)} onClick={() => setA(n)} tabIndex={0}>
          <Image src={x.img} alt="" fill sizes="(max-width:900px) 100vw, 50vw" style={{ objectFit: "cover" }} />
          <div className="ip-shade" />
          <div className="ip-lab"><span className="ip-ic"><Ico name={x.i} size={20} /></span><h3>{x.k}</h3></div>
          <div className="ip-body">
            <p>{x.d}</p>
            <ul>{x.pts.map((p) => <li key={p}>{p}</li>)}</ul>
            <Link href="/industries" className="lnk">Explore {x.k.toLowerCase()} <Ico name="arrow" size={16} /></Link>
          </div>
        </article>
      ))}
    </div>
  );
}

/* ---- True colour vs vegetation-index view ---- */
export function NdviCompare() {
  const [v, setV] = useState(50);
  const ref = useRef<HTMLDivElement>(null);
  return (
    <div className="nd" ref={ref}>
      <Image src="/img/crop.jpg" alt="Crop rows, true colour" fill sizes="(max-width:900px) 100vw, 50vw" style={{ objectFit: "cover" }} />
      <div className="nd-idx" style={{ clipPath: `inset(0 0 0 ${v}%)` }}>
        <Image src="/img/crop.jpg" alt="" fill sizes="(max-width:900px) 100vw, 50vw" style={{ objectFit: "cover", filter: "grayscale(1) contrast(1.5) brightness(.95)" }} />
        <div className="nd-map" />
      </div>
      <span className="nd-t l">True colour</span><span className="nd-t r">Vegetation index (illustrative)</span>
      <div className="nd-line" style={{ left: `${v}%` }}><i><Ico name="arrow" size={14} /></i></div>
      <input type="range" min={0} max={100} value={v} onChange={(e) => setV(+e.target.value)} aria-label="Compare true colour with vegetation index view" />
    </div>
  );
}

/* ---- Contact form (mailto) ---- */
export function ContactForm() {
  const [f, setF] = useState({ first: "", last: "", company: "", email: "", interest: "Accelerate demo", msg: "" });
  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setF({ ...f, [k]: e.target.value });
  const href = MAIL(`${f.interest} - ${f.company || f.first}`.trim(), `Name: ${f.first} ${f.last}\nCompany: ${f.company}\nEmail: ${f.email}\n\n${f.msg}`);
  return (
    <form className="form" onSubmit={(e) => { e.preventDefault(); window.location.href = href; }}>
      <div className="two"><label>First name<input required value={f.first} onChange={set("first")} /></label><label>Last name<input value={f.last} onChange={set("last")} /></label></div>
      <div className="two"><label>Company<input value={f.company} onChange={set("company")} /></label><label>Business email<input type="email" required value={f.email} onChange={set("email")} /></label></div>
      <label>I&apos;m interested in
        <select value={f.interest} onChange={set("interest")}><option>Accelerate demo</option><option>FLOE mission planning</option><option>Drone Flights as a Service</option><option>Data &amp; imagery analytics</option><option>Agriculture program</option><option>Something else</option></select>
      </label>
      <label>Message<textarea rows={4} value={f.msg} onChange={set("msg")} /></label>
      <button className="btn btn-p" type="submit">Send message <Ico name="arrow" size={18} /></button>
      <small>Opens your email app addressed to {EMAIL}.</small>
    </form>
  );
}
