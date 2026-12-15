"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import Ico from "./Ico";
import { Kinetic } from "./Modern";
import { BHK, PROJECTS, SITE, SLIDES, VERTICALS } from "@/lib/data";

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

/* Full-screen hero slider with Ken Burns and a thumbnail rail */
export function HeroSlider() {
  const [i, setI] = useState(0); const [hold, setHold] = useState(false);
  useEffect(() => { if (hold || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return; const t = setTimeout(() => setI((v) => (v + 1) % SLIDES.length), 6200); return () => clearTimeout(t); }, [i, hold]);
  return (
    <div className="hero" onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)}>
      {SLIDES.map((s, n) => <div key={s.img} className={`hs ${n === i ? "on" : ""}`} aria-hidden={n !== i}><Image src={s.img} alt={s.cap} fill sizes="100vw" priority={n === 0} style={{ objectFit: "cover" }} /></div>)}
      <div className="hero-sh" />
      <div className="wrap hero-c">
        <span className="eyebrow">Pune · since {SITE.since}</span>
        <h1><Kinetic text="Crafting legacy, *elevating luxury.*" /></h1>
        <p className="lead">Luxury residences, commercial spaces and lifestyle amenities across Pimpri-Chinchwad, built on trust, quality and transparency.</p>
        <div className="cta"><Link className="btn btn-m" href="/projects">Explore projects <Ico name="arrow" size={18} /></Link><Link className="btn btn-gh" href="/contact#enquire">Book a site visit</Link></div>
      </div>
      <div className="hero-r wrap">
        <div className="hero-cap"><small>{String(i + 1).padStart(2, "0")} / {String(SLIDES.length).padStart(2, "0")}</small><b>{SLIDES[i].cap}</b></div>
        <div className="hero-th">{SLIDES.map((s, n) => <button key={s.img} aria-label={s.cap} className={n === i ? "on" : n < i ? "done" : ""} onClick={() => setI(n)}><Image src={s.img} alt="" width={120} height={70} /><i /></button>)}</div>
      </div>
    </div>
  );
}

export function ProjectGrid({ limit }: { limit?: number }) {
  const [f, setF] = useState("All");
  const list = PROJECTS.filter((p) => f === "All" || p.status === f).slice(0, limit);
  return (
    <div>
      <div className="chips">{["All", "Ongoing", "Completed"].map((x) => <button key={x} className={f === x ? "on" : ""} onClick={() => setF(x)}>{x}</button>)}</div>
      <div className="pgrid">{list.map((p, n) => (
        <Link key={p.slug} href={`/projects/${p.slug}`} className={`pc ${n === 0 && f === "All" ? "big" : ""}`}>
          <Image src={p.img} alt={p.name} fill sizes="(max-width:900px) 92vw, 600px" style={{ objectFit: "cover" }} />
          <span className={`pc-s ${p.status === "Ongoing" ? "on" : ""}`}>{p.status}</span>
          <div className="pc-b"><small>{p.beds} · {p.area}</small><h3>{p.name}</h3><p>{p.tag}</p><span className="pc-l">View project <Ico name="arrow" size={16} /></span></div>
        </Link>))}
      </div>
    </div>
  );
}

/* Expanding panels */
export function Verticals() {
  const [a, setA] = useState(0);
  return (
    <div className="vt">{VERTICALS.map((v, n) => (
      <button key={v.t} className={n === a ? "on" : ""} onMouseEnter={() => setA(n)} onClick={() => setA(n)} aria-expanded={n === a}>
        <Image src={v.img} alt="" fill sizes="(max-width:900px) 92vw, 700px" style={{ objectFit: "cover" }} />
        <span className="vt-n">0{n + 1}</span>
        <div className="vt-t"><h3>{v.t}</h3><p>{v.d}</p></div>
      </button>))}
    </div>
  );
}

/* Gallery with lightbox */
export function Gallery({ imgs, name }: { imgs: string[]; name: string }) {
  const [o, setO] = useState<number | null>(null);
  useEffect(() => {
    if (o === null) return; const k = (e: KeyboardEvent) => { if (e.key === "Escape") setO(null); if (e.key === "ArrowRight") setO((v) => (v! + 1) % imgs.length); if (e.key === "ArrowLeft") setO((v) => (v! + imgs.length - 1) % imgs.length); };
    window.addEventListener("keydown", k); return () => window.removeEventListener("keydown", k);
  }, [o, imgs.length]);
  return (
    <>
      <div className="gal">{imgs.map((s, n) => <button key={s} className={n === 0 ? "g0" : ""} onClick={() => setO(n)} aria-label={`Open image ${n + 1}`}><Image src={s} alt={`${name} render ${n + 1}`} fill sizes="(max-width:900px) 46vw, 400px" style={{ objectFit: "cover" }} /></button>)}</div>
      {o !== null && (
        <div className="lb" role="dialog" aria-modal="true" onClick={() => setO(null)}>
          <Image src={imgs[o]} alt={`${name} render ${o + 1}`} fill sizes="100vw" style={{ objectFit: "contain" }} />
          <button className="lb-x" aria-label="Close" onClick={() => setO(null)}><Ico name="x" size={24} /></button>
          <button className="lb-p" aria-label="Previous" onClick={(e) => { e.stopPropagation(); setO((o + imgs.length - 1) % imgs.length); }}><Ico name="arrow" size={22} /></button>
          <button className="lb-n" aria-label="Next" onClick={(e) => { e.stopPropagation(); setO((o + 1) % imgs.length); }}><Ico name="arrow" size={22} /></button>
        </div>)}
    </>
  );
}

/* EMI calculator (illustrative) */
export function Emi() {
  const [p, setP] = useState(6000000); const [r, setR] = useState(8.5); const [y, setY] = useState(20);
  const m = r / 1200, n = y * 12; const emi = m ? (p * m * Math.pow(1 + m, n)) / (Math.pow(1 + m, n) - 1) : p / n;
  const total = emi * n; const ip = Math.round(((total - p) / total) * 100);
  const fmt = (v: number) => "₹" + Math.round(v).toLocaleString("en-IN");
  return (
    <div className="emi">
      <div className="emi-i">
        <label>Loan amount <b>{fmt(p)}</b><input type="range" min={1000000} max={30000000} step={100000} value={p} onChange={(e) => setP(+e.target.value)} /></label>
        <label>Interest rate <b>{r.toFixed(1)}% p.a.</b><input type="range" min={6} max={12} step={0.1} value={r} onChange={(e) => setR(+e.target.value)} /></label>
        <label>Tenure <b>{y} years</b><input type="range" min={5} max={30} step={1} value={y} onChange={(e) => setY(+e.target.value)} /></label>
      </div>
      <div className="emi-o">
        <small>Estimated monthly EMI</small><b>{fmt(emi)}</b>
        <div className="emi-bar"><i style={{ width: `${100 - ip}%` }} /></div>
        <div className="emi-k"><span><i />Principal {fmt(p)}</span><span><i className="b" />Interest {fmt(total - p)}</span></div>
        <em>Illustrative calculation only. Actual rates and eligibility depend on your lender.</em>
      </div>
    </div>
  );
}

export function EnquiryForm({ project }: { project?: string }) {
  const [f, setF] = useState({ name: "", phone: "", email: "", proj: project || "Any project", bhk: BHK[0], msg: "" }); const [sent, setSent] = useState(false);
  const set = (k: string, v: string) => setF((o) => ({ ...o, [k]: v }));
  const send = (e: React.FormEvent) => { e.preventDefault(); setSent(true); window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent("Enquiry: " + f.proj)}&body=${encodeURIComponent(`Project: ${f.proj}\nLooking for: ${f.bhk}\n${f.msg}\n\nName: ${f.name}\nPhone: ${f.phone}\nEmail: ${f.email}`)}`; };
  return (
    <form className="cf" onSubmit={send} id="enquire">
      <div className="chips2">{BHK.map((x) => <button type="button" key={x} className={f.bhk === x ? "on" : ""} onClick={() => set("bhk", x)}>{x}</button>)}</div>
      <div className="two"><label className="fld">Name<input required value={f.name} onChange={(e) => set("name", e.target.value)} /></label><label className="fld">Phone<input required value={f.phone} onChange={(e) => set("phone", e.target.value)} /></label></div>
      <label className="fld">Email<input type="email" value={f.email} onChange={(e) => set("email", e.target.value)} /></label>
      <label className="fld">Project<select value={f.proj} onChange={(e) => set("proj", e.target.value)}><option>Any project</option>{PROJECTS.map((p) => <option key={p.slug}>{p.name}</option>)}</select></label>
      <label className="fld">Message<textarea rows={3} value={f.msg} onChange={(e) => set("msg", e.target.value)} placeholder="Preferred visit time, questions…" /></label>
      <button className="btn btn-m" type="submit">Request a callback <Ico name="arrow" size={18} /></button>
      {sent && <p className="ok">Opening your email app with the details…</p>}
    </form>
  );
}
