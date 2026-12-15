"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import Ico from "./Ico";
import { SERVICES, SITE, STEPS } from "@/lib/data";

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

const HERO = [["/img/h1.jpg", "Bright modern living room"], ["/img/h2.jpg", "Open-plan renovated lounge"], ["/img/h3.jpg", "Luxury bathroom renovation"]];
export function HeroStage() {
  const [i, setI] = useState(0); const [hold, setHold] = useState(false); const ref = useRef<HTMLDivElement>(null);
  useEffect(() => { if (hold || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return; const t = setTimeout(() => setI((v) => (v + 1) % HERO.length), 5200); return () => clearTimeout(t); }, [i, hold]);
  const move = (e: React.MouseEvent) => { const el = ref.current; if (!el) return; const r = el.getBoundingClientRect(); el.style.setProperty("--px", String((e.clientX - r.left) / r.width - 0.5)); el.style.setProperty("--py", String((e.clientY - r.top) / r.height - 0.5)); };
  return (
    <div className="hs" ref={ref} onMouseMove={move} onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)}>
      <div className="hs-card">
        {HERO.map(([src, alt], n) => <div key={src} className={`hs-sl ${n === i ? "on" : ""}`} aria-hidden={n !== i}><Image src={src} alt={alt} fill sizes="(max-width:900px) 92vw, 640px" priority={n === 0} style={{ objectFit: "cover" }} /></div>)}
        <div className="hs-bars">{HERO.map(([s], n) => <button key={s} aria-label={`Slide ${n + 1}`} className={n === i ? "on" : n < i ? "done" : ""} onClick={() => setI(n)}><i /></button>)}</div>
      </div>
      <div className="hs-photo"><Image src="/img/kitchen.jpg" alt="Renovated kitchen" fill sizes="220px" style={{ objectFit: "cover" }} /></div>
      <div className="hs-chip ca"><span><Ico name="award" size={18} /></span><div><b>25+ years</b><small>in pools & landscaping</small></div></div>
      <div className="hs-chip cb"><span><Ico name="shield" size={18} /></span><div><b>Free quotation</b><small>for every project</small></div></div>
    </div>
  );
}

/* Service explorer: pick services, build a quote request */
export function ServiceExplorer() {
  const [a, setA] = useState(0); const [pick, setPick] = useState<string[]>([]);
  const [f, setF] = useState({ name: "", phone: "", notes: "" });
  const set = (k: string, v: string) => setF((o) => ({ ...o, [k]: v }));
  const s = SERVICES[a];
  const toggle = (x: string) => setPick((p) => (p.includes(x) ? p.filter((y) => y !== x) : [...p, x]));
  const send = () => { window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent("Quote request: " + (pick.slice(0, 3).join(", ") || "renovation"))}&body=${encodeURIComponent(`Services: ${pick.join(", ") || "-"}\nProject notes: ${f.notes || "-"}\n\nName: ${f.name || "-"}\nPhone: ${f.phone || "-"}`)}`; };
  return (
    <div className="sx">
      <div className="sx-tabs" role="tablist" aria-label="Service categories">
        {SERVICES.map((x, n) => <button key={x.id} role="tab" aria-selected={n === a} className={n === a ? "on" : ""} onClick={() => setA(n)} onMouseEnter={() => setA(n)}><Ico name={x.ic} size={20} /><span>{x.name}</span></button>)}
      </div>
      <div className="sx-main">
        <div className="sx-card" key={s.id}>
          <div className="sx-ph"><Image src={s.img} alt={s.name} fill sizes="(max-width:900px) 92vw, 520px" style={{ objectFit: "cover" }} /></div>
          <div className="sx-b">
            <h3>{s.name}</h3><p>{s.lead}</p>
            <div className="chips">{s.items.map((x) => <button key={x} className={pick.includes(x) ? "on" : ""} onClick={() => toggle(x)}>{pick.includes(x) ? <Ico name="check" size={14} stroke={3} /> : <Ico name="plus" size={14} />}{x}</button>)}</div>
            <small className="hint">Tap the items you are interested in to add them to your quote request.</small>
          </div>
        </div>
        <aside className="sx-q">
          <h3>Your quote request <span>{pick.length}</span></h3>
          {pick.length ? <ul className="chips2">{pick.map((b) => <li key={b}>{b}<button aria-label={`Remove ${b}`} onClick={() => toggle(b)}><Ico name="x" size={12} /></button></li>)}</ul> : <p className="td-e">Select services on the left to build your request.</p>}
          <label className="fld">Tell us about the project<textarea rows={3} value={f.notes} onChange={(e) => set("notes", e.target.value)} placeholder="Location, size, timeline…" /></label>
          <div className="two"><label className="fld">Name<input value={f.name} onChange={(e) => set("name", e.target.value)} /></label><label className="fld">Phone<input value={f.phone} onChange={(e) => set("phone", e.target.value)} /></label></div>
          <button className="btn btn-m" onClick={send}>Send request <Ico name="arrow" size={18} /></button>
        </aside>
      </div>
    </div>
  );
}

/* Drag-to-compare: work in progress vs finished space */
export function Compare() {
  const [p, setP] = useState(50); const ref = useRef<HTMLDivElement>(null); const drag = useRef(false);
  const move = (x: number) => { const r = ref.current!.getBoundingClientRect(); setP(Math.max(2, Math.min(98, ((x - r.left) / r.width) * 100))); };
  return (
    <div className="cmp" ref={ref}
      onPointerDown={(e) => { drag.current = true; (e.target as HTMLElement).setPointerCapture?.(e.pointerId); move(e.clientX); }}
      onPointerMove={(e) => drag.current && move(e.clientX)} onPointerUp={() => (drag.current = false)}>
      <Image src="/img/after.jpg" alt="Finished space" fill sizes="(max-width:900px) 92vw, 600px" style={{ objectFit: "cover" }} draggable={false} />
      <div className="cmp-b" style={{ clipPath: `inset(0 ${100 - p}% 0 0)` }}><Image src="/img/before.jpg" alt="Space during works" fill sizes="(max-width:900px) 92vw, 600px" style={{ objectFit: "cover" }} draggable={false} /></div>
      <span className="cmp-l a">During works</span><span className="cmp-l b">Finished</span>
      <div className="cmp-h" style={{ left: `${p}%` }}><i><Ico name="chev" size={16} /></i></div>
      <input type="range" aria-label="Compare" min={2} max={98} value={p} onChange={(e) => setP(+e.target.value)} className="cmp-r" />
    </div>
  );
}

export function Process() {
  const [a, setA] = useState(0); const [hold, setHold] = useState(false);
  useEffect(() => { if (hold || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return; const t = setTimeout(() => setA((v) => (v + 1) % STEPS.length), 3600); return () => clearTimeout(t); }, [a, hold]);
  return (
    <div className="pr" onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)}>
      <div className="pr-line"><i style={{ width: `${(a / (STEPS.length - 1)) * 100}%` }} /></div>
      <div className="pr-g">{STEPS.map((s, i) => (
        <button key={s.t} className={`pr-s ${i === a ? "on" : i < a ? "done" : ""}`} onClick={() => setA(i)}>
          <span>{i < a ? <Ico name="check" size={20} stroke={3} /> : i + 1}</span><b>{s.t}</b><p>{s.d}</p>
        </button>))}
      </div>
    </div>
  );
}

export function ContactForm() {
  const [f, setF] = useState({ name: "", phone: "", email: "", type: "Villa renovation", msg: "" }); const [sent, setSent] = useState(false);
  const set = (k: string, v: string) => setF((o) => ({ ...o, [k]: v }));
  const send = (e: React.FormEvent) => { e.preventDefault(); setSent(true); window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent("Quote request: " + f.type)}&body=${encodeURIComponent(`Project: ${f.type}\n${f.msg}\n\nName: ${f.name}\nPhone: ${f.phone}\nEmail: ${f.email}`)}`; };
  return (
    <form className="cf" onSubmit={send}>
      <div className="two"><label className="fld">Name<input required value={f.name} onChange={(e) => set("name", e.target.value)} /></label><label className="fld">Phone<input required value={f.phone} onChange={(e) => set("phone", e.target.value)} /></label></div>
      <label className="fld">Email<input type="email" value={f.email} onChange={(e) => set("email", e.target.value)} /></label>
      <label className="fld">Project type<select value={f.type} onChange={(e) => set("type", e.target.value)}>{["Villa renovation", "Apartment renovation", "Kitchen or bathroom", "Office fit-out", "Flooring or painting", "Pool or landscaping", "Other"].map((x) => <option key={x}>{x}</option>)}</select></label>
      <label className="fld">Message<textarea rows={4} value={f.msg} onChange={(e) => set("msg", e.target.value)} placeholder="Tell us about the space, size and timeline." /></label>
      <button className="btn btn-m" type="submit">Request a free quote <Ico name="arrow" size={18} /></button>
      {sent && <p className="ok">Opening your email app with the details…</p>}
    </form>
  );
}
