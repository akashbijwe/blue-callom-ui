"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import Ico from "./Ico";
import { ADDONS, FAQ, MATERIALS, MOVES, SERVICES, SITE, STEPS } from "@/lib/data";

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

/* Hero: their own truck illustration with parallax and floating facts */
export function HeroArt() {
  const ref = useRef<HTMLDivElement>(null);
  const move = (e: React.MouseEvent) => {
    const el = ref.current; if (!el) return; const r = el.getBoundingClientRect();
    el.style.setProperty("--px", String((e.clientX - r.left) / r.width - 0.5)); el.style.setProperty("--py", String((e.clientY - r.top) / r.height - 0.5));
  };
  return (
    <div className="ha" ref={ref} onMouseMove={move}>
      <div className="ha-blob" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="ha-truck" src="/img/hero.svg" alt="Shah Movers truck loaded with boxes" width={1400} height={1000} />
      <div className="ha-road"><i /><i /><i /><i /><i /></div>
      <div className="ha-chip ca"><span><Ico name="clock" size={20} /></span><div><b>24/7</b><small>We work around the clock</small></div></div>
      <div className="ha-chip cb"><span><Ico name="award" size={20} /></span><div><b>Since 2003</b><small>Moving across the UAE</small></div></div>
      <div className="ha-chip cc"><span><Ico name="snow" size={20} /></span><div><b>Climate-protected</b><small>storage facilities</small></div></div>
    </div>
  );
}

/* Build-your-move planner */
export function MovePlanner() {
  const [type, setType] = useState(1);
  const [add, setAdd] = useState<string[]>(["Packing"]);
  const [f, setF] = useState({ name: "", phone: "", date: "", from: "", to: "" });
  const set = (k: string, v: string) => setF((o) => ({ ...o, [k]: v }));
  const toggle = (a: string) => setAdd((s) => (s.includes(a) ? s.filter((x) => x !== a) : [...s, a]));
  const boxes = 4 + type * 2 + add.length * 2;
  const summary = `Move type: ${MOVES[type]}\nServices: ${add.length ? add.join(", ") : "Moving only"}\nMoving from: ${f.from || "-"}\nMoving to: ${f.to || "-"}\nPreferred date: ${f.date || "-"}\n\nName: ${f.name || "-"}\nPhone: ${f.phone || "-"}`;
  const send = () => { window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(`Moving quote: ${MOVES[type]}`)}&body=${encodeURIComponent(summary)}`; };
  return (
    <div className="mp">
      <div className="mp-l">
        <h3>1. What are you moving?</h3>
        <div className="mp-types">{MOVES.map((m, i) => <button key={m} className={i === type ? "on" : ""} onClick={() => setType(i)}><Ico name={i === 5 ? "building" : "home"} size={20} />{m}</button>)}</div>
        <h3>2. What do you need help with?</h3>
        <div className="mp-add">{ADDONS.map(([a, ic]) => <button key={a} className={add.includes(a) ? "on" : ""} onClick={() => toggle(a)} aria-pressed={add.includes(a)}><span><Ico name={add.includes(a) ? "check" : ic} size={18} stroke={add.includes(a) ? 2.4 : 1.7} /></span>{a}</button>)}</div>
        <h3>3. Where and when?</h3>
        <div className="two"><label className="fld">Moving from<input value={f.from} onChange={(e) => set("from", e.target.value)} placeholder="Area, e.g. Dubai Marina" /></label><label className="fld">Moving to<input value={f.to} onChange={(e) => set("to", e.target.value)} placeholder="Area or emirate" /></label></div>
        <div className="two"><label className="fld">Preferred date<input type="date" value={f.date} onChange={(e) => set("date", e.target.value)} /></label><label className="fld">Phone<input inputMode="tel" value={f.phone} onChange={(e) => set("phone", e.target.value)} /></label></div>
        <label className="fld">Your name<input value={f.name} onChange={(e) => set("name", e.target.value)} /></label>
      </div>
      <div className="mp-r">
        <div className="mp-truck" aria-hidden="true">
          <div className="mp-bed">{Array.from({ length: Math.min(boxes, 30) }).map((_, i) => <i key={i} style={{ animationDelay: `${(i % 6) * 40}ms` }} className={`bx${i % 3}`} />)}</div>
          <div className="mp-cab" /><div className="mp-w w1" /><div className="mp-w w2" />
        </div>
        <h3>Your move</h3>
        <ul className="mp-sum"><li><Ico name="home" size={16} /> {MOVES[type]}</li>{add.map((a) => <li key={a}><Ico name="check" size={16} /> {a}</li>)}{!add.length && <li><Ico name="truck" size={16} /> Moving only</li>}</ul>
        <p className="mp-note">We will confirm the details and revert with a quote. No prices are shown here.</p>
        <button className="btn btn-o" onClick={send}>Request my quote <Ico name="arrow" size={18} /></button>
        <a className="btn btn-g" href={SITE.wa} target="_blank" rel="noopener"><Ico name="chat" size={18} /> Chat on WhatsApp</a>
      </div>
    </div>
  );
}

/* Truck journey */
export function Journey() {
  const [a, setA] = useState(0); const [hold, setHold] = useState(false); const [vis, setVis] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => { const el = ref.current; if (!el) return; const io = new IntersectionObserver(([e]) => setVis(e.isIntersecting), { threshold: 0.3 }); io.observe(el); return () => io.disconnect(); }, []);
  useEffect(() => { if (hold || !vis || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return; const t = setTimeout(() => setA((v) => (v + 1) % STEPS.length), 3200); return () => clearTimeout(t); }, [a, hold, vis]);
  const s = STEPS[a];
  return (
    <div className="jr" ref={ref} onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)}>
      <div className="jr-road">
        <span className="jr-line"><i style={{ width: `${(a / (STEPS.length - 1)) * 100}%` }} /></span>
        <div className="jr-truck" style={{ left: `${(a / (STEPS.length - 1)) * 100}%` }}><Ico name="truck" size={30} stroke={1.8} /></div>
        {STEPS.map(([ic, t], i) => <button key={t} className={`jr-s ${i <= a ? "on" : ""} ${i === a ? "cur" : ""}`} style={{ left: `${(i / (STEPS.length - 1)) * 100}%` }} onClick={() => setA(i)} aria-label={t}><Ico name={ic} size={20} /></button>)}
      </div>
      <div className="jr-card" key={a}><small>Step {a + 1} of {STEPS.length}</small><h3>{s[1]}</h3><p>{s[2]}</p></div>
    </div>
  );
}

/* Materials list */
export function MaterialsPicker() {
  const [q, setQ] = useState<Record<string, number>>({});
  const set = (n: string, d: number) => setQ((o) => { const v = Math.max(0, (o[n] || 0) + d); const c = { ...o }; if (v) c[n] = v; else delete c[n]; return c; });
  const items = Object.entries(q); const total = items.reduce((s, [, v]) => s + v, 0);
  const send = () => { window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent("Packing materials request")}&body=${encodeURIComponent(`I would like to request:\n\n${items.map(([n, v]) => `${v} x ${n}`).join("\n")}\n\nDelivery area / date:\n`)}`; };
  return (
    <div className="mt">
      <div className="mt-g">{MATERIALS.map((m) => (
        <div key={m.n} className={`mt-c ${q[m.n] ? "on" : ""}`}>
          <div className="mt-i"><Image src={m.img} alt={m.n} fill sizes="(max-width:700px) 92vw, 300px" style={{ objectFit: "cover", objectPosition: "35% 60%" }} /></div>
          <div className="mt-b"><h3>{m.n}</h3><p>{m.d}</p>
            {q[m.n] ? <div className="mt-q"><button aria-label={`Remove one ${m.n}`} onClick={() => set(m.n, -1)}>−</button><b>{q[m.n]}</b><button aria-label={`Add one ${m.n}`} onClick={() => set(m.n, 1)}>+</button></div> : <button className="btn btn-o sm" onClick={() => set(m.n, 1)}><Ico name="plus" size={16} /> Add to list</button>}
          </div>
        </div>))}
      </div>
      <aside className="mt-l"><h3>Your list <span>{total}</span></h3>{items.length ? <ul>{items.map(([n, v]) => <li key={n}><span>{n}</span><b>×{v}</b></li>)}</ul> : <p>Add what you need. We will confirm availability and arrange delivery ahead of your move.</p>}<button className="btn btn-o" disabled={!items.length} onClick={send}>Request these materials <Ico name="arrow" size={18} /></button></aside>
    </div>
  );
}

export function Faq() {
  const [o, setO] = useState(0);
  return (
    <div className="faq">{FAQ.map(([q, a], i) => (
      <div key={q} className={`fq ${o === i ? "on" : ""}`}><button onClick={() => setO(o === i ? -1 : i)} aria-expanded={o === i}><span>{q}</span><i><Ico name="plus" size={18} /></i></button><div className="fq-a"><p>{a}</p></div></div>
    ))}</div>
  );
}

export function ContactForm() {
  const [f, setF] = useState({ name: "", phone: "", email: "", service: "House move", msg: "" });
  const set = (k: string, v: string) => setF((o) => ({ ...o, [k]: v }));
  const [sent, setSent] = useState(false);
  const go = (e: React.FormEvent) => { e.preventDefault(); window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(`Enquiry: ${f.service}`)}&body=${encodeURIComponent(`Name: ${f.name}\nPhone: ${f.phone}\nEmail: ${f.email}\nService: ${f.service}\n\n${f.msg}`)}`; setSent(true); };
  return (
    <form className="cf" onSubmit={go}>
      <div className="two"><label className="fld">Name<input required value={f.name} onChange={(e) => set("name", e.target.value)} /></label><label className="fld">Phone<input value={f.phone} onChange={(e) => set("phone", e.target.value)} inputMode="tel" /></label></div>
      <div className="two"><label className="fld">Email<input required type="email" value={f.email} onChange={(e) => set("email", e.target.value)} /></label><label className="fld">Service type<select value={f.service} onChange={(e) => set("service", e.target.value)}><option>House move</option><option>Office move</option><option>Purchase of packing materials</option><option>Others</option></select></label></div>
      <label className="fld">Message<textarea rows={5} value={f.msg} onChange={(e) => set("msg", e.target.value)} /></label>
      <button className="btn btn-o" type="submit">Send enquiry <Ico name="arrow" size={18} /></button>
      {sent && <p className="ok">Your mail app opened with the enquiry filled in. Send it and we will revert.</p>}
    </form>
  );
}

export const SERVICE_LIST = SERVICES;
