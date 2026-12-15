"use client";
import Image from "next/image";
import Link from "next/link";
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

/* Service index: big editorial list with a live image preview */
export function ServiceIndex() {
  const [a, setA] = useState(0); const [o, setO] = useState<number | null>(null);
  return (
    <div className="si">
      <ol className="si-l">
        {SERVICES.map((s, n) => (
          <li key={s.id} className={`${n === a ? "on" : ""} ${o === n ? "open" : ""}`} onMouseEnter={() => setA(n)}>
            <button onClick={() => { setA(n); setO(o === n ? null : n); }} aria-expanded={o === n}>
              <small>{String(n + 1).padStart(2, "0")}</small><b>{s.name}</b><span><Ico name="plus" size={20} stroke={2.4} /></span>
            </button>
            <div className="si-d"><div>
              <div className="si-m"><Image src={s.img} alt={s.name} width={600} height={400} /></div>
              <p>{s.lead}</p><ul>{s.items.map((x) => <li key={x}>{x}</li>)}</ul>
              <Link className="si-q" href="/contact#quote">Get a quote <Ico name="arrow" size={16} /></Link>
            </div></div>
          </li>))}
      </ol>
      <div className="si-p" aria-hidden="true">
        {SERVICES.map((s, n) => <div key={s.id} className={n === a ? "on" : ""}><Image src={s.img} alt="" fill sizes="(max-width:1000px) 0px, 520px" style={{ objectFit: "cover" }} /></div>)}
        <div className="si-c"><small>{String(a + 1).padStart(2, "0")} / {String(SERVICES.length).padStart(2, "0")}</small><b>{SERVICES[a].name}</b></div>
      </div>
    </div>
  );
}

/* Project planner: property + services -> quote request */
const PROPS = ["Villa", "Apartment", "Office", "Restaurant / cafe", "Retail / hotel", "Other"];
export function Planner() {
  const [prop, setProp] = useState(PROPS[0]); const [pick, setPick] = useState<string[]>([]);
  const [f, setF] = useState({ name: "", phone: "", notes: "" });
  const set = (k: string, v: string) => setF((o) => ({ ...o, [k]: v }));
  const toggle = (x: string) => setPick((p) => (p.includes(x) ? p.filter((y) => y !== x) : [...p, x]));
  const step = (prop ? 1 : 0) + (pick.length ? 1 : 0) + (f.name && f.phone ? 1 : 0);
  const send = () => { window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(`Quote request: ${prop}`)}&body=${encodeURIComponent(`Property: ${prop}\nServices: ${pick.join(", ") || "-"}\nNotes: ${f.notes || "-"}\n\nName: ${f.name || "-"}\nPhone: ${f.phone || "-"}`)}`; };
  return (
    <div className="pl">
      <div className="pl-prog"><i style={{ width: `${(step / 3) * 100}%` }} /></div>
      <div className="pl-g">
        <div>
          <h3><em>01</em> What are we working on?</h3>
          <div className="chips">{PROPS.map((x) => <button key={x} className={prop === x ? "on" : ""} onClick={() => setProp(x)}>{x}</button>)}</div>
          <h3><em>02</em> What do you need?</h3>
          <div className="chips">{SERVICES.map((x) => <button key={x.id} className={pick.includes(x.name) ? "on" : ""} onClick={() => toggle(x.name)}>{pick.includes(x.name) && <Ico name="check" size={14} stroke={3} />}{x.name}</button>)}</div>
        </div>
        <div className="pl-f">
          <h3><em>03</em> How do we reach you?</h3>
          <div className="two"><label className="fld">Name<input value={f.name} onChange={(e) => set("name", e.target.value)} /></label><label className="fld">Phone<input value={f.phone} onChange={(e) => set("phone", e.target.value)} /></label></div>
          <label className="fld">Project notes<textarea rows={3} value={f.notes} onChange={(e) => set("notes", e.target.value)} placeholder="Location, size, timeline…" /></label>
          <div className="pl-s"><span>{prop}</span>{pick.slice(0, 3).map((x) => <span key={x}>{x}</span>)}{pick.length > 3 && <span>+{pick.length - 3}</span>}</div>
          <button className="btn btn-m" onClick={send}>Send request <Ico name="arrow" size={18} /></button>
        </div>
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
