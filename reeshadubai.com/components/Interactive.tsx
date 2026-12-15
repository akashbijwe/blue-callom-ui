"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import Ico from "./Ico";
import { FLOW, PL_STEPS, PRODUCTS, REVIEWS, SITE } from "@/lib/data";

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

const HERO = [["/img/hero1.jpg", "The everyday pantry"], ["/img/hero2.jpg", "Your health, our promise"], ["/img/hero3.jpg", "Premium basmati rice range"]];
export function HeroStage() {
  const [i, setI] = useState(0); const [hold, setHold] = useState(false); const ref = useRef<HTMLDivElement>(null);
  useEffect(() => { if (hold || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return; const t = setTimeout(() => setI((v) => (v + 1) % HERO.length), 5200); return () => clearTimeout(t); }, [i, hold]);
  const move = (e: React.MouseEvent) => { const el = ref.current; if (!el) return; const r = el.getBoundingClientRect(); el.style.setProperty("--px", String((e.clientX - r.left) / r.width - 0.5)); el.style.setProperty("--py", String((e.clientY - r.top) / r.height - 0.5)); };
  return (
    <div className="hs" ref={ref} onMouseMove={move} onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)}>
      <div className="hs-card">
        {HERO.map(([src, alt], n) => <div key={src} className={`hs-sl ${n === i ? "on" : ""}`} aria-hidden={n !== i}><Image src={src} alt={alt} fill sizes="(max-width:900px) 92vw, 620px" priority={n === 0} style={{ objectFit: "cover" }} /></div>)}
        <div className="hs-bars">{HERO.map(([s], n) => <button key={s} aria-label={`Slide ${n + 1}`} className={n === i ? "on" : n < i ? "done" : ""} onClick={() => setI(n)}><i /></button>)}</div>
      </div>
      <div className="hs-photo"><Image src="/img/grains.jpg" alt="Bowls of grains, pulses and seeds" fill sizes="220px" style={{ objectFit: "cover" }} /></div>
      <div className="hs-chip ca"><span><Ico name="star" size={18} /></span><div><b>{SITE.rating} on Google</b><small>based on {SITE.reviews} reviews</small></div></div>
      <div className="hs-chip cb"><span><Ico name="globe" size={18} /></span><div><b>{SITE.partners}+</b><small>global partners</small></div></div>
    </div>
  );
}

/* Trade desk: explore commodities, build an enquiry */
export function TradeDesk() {
  const [a, setA] = useState(0); const [basket, setBasket] = useState<string[]>([]);
  const [f, setF] = useState({ dest: "", qty: "", name: "", email: "" });
  const set = (k: string, v: string) => setF((o) => ({ ...o, [k]: v }));
  const p = PRODUCTS[a]; const inB = basket.includes(p.name);
  const toggle = (n: string) => setBasket((b) => (b.includes(n) ? b.filter((x) => x !== n) : [...b, n]));
  const send = () => { window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent("Trade enquiry: " + (basket.join(", ") || "commodities"))}&body=${encodeURIComponent(`Products: ${basket.join(", ") || "-"}\nDestination: ${f.dest || "-"}\nQuantity / notes: ${f.qty || "-"}\n\nName: ${f.name || "-"}\nEmail: ${f.email || "-"}`)}`; };
  return (
    <div className="td">
      <div className="td-l">
        <div className="td-list" role="tablist" aria-label="Products">
          {PRODUCTS.map((x, n) => (
            <button key={x.id} role="tab" aria-selected={n === a} className={n === a ? "on" : ""} onClick={() => setA(n)} onMouseEnter={() => setA(n)}>
              <Image src={x.icon} alt="" width={44} height={44} /><span>{x.name}</span>{basket.includes(x.name) && <i><Ico name="check" size={14} stroke={3} /></i>}
            </button>))}
        </div>
        <div className="td-d" key={p.id}>
          <div className="td-ph">{p.photo ? <Image src={p.photo} alt={p.name} fill sizes="(max-width:900px) 92vw, 380px" style={{ objectFit: "cover" }} /> : <Image className="td-ic" src={p.icon} alt={p.name} width={200} height={200} />}</div>
          <div className="td-b">
            <h3>{p.name}</h3><p>{p.lead}</p>
            <ul>{p.tags.map((t) => <li key={t}>{t}</li>)}</ul>
            <button className={`btn ${inB ? "btn-d" : "btn-m"} sm`} onClick={() => toggle(p.name)}><Ico name={inB ? "check" : "plus"} size={16} /> {inB ? "Added to enquiry" : "Add to enquiry"}</button>
          </div>
        </div>
      </div>
      <aside className="td-r" id="enquire">
        <h3>Your enquiry <span>{basket.length}</span></h3>
        {basket.length ? <ul className="td-b2">{basket.map((b) => <li key={b}>{b}<button aria-label={`Remove ${b}`} onClick={() => toggle(b)}><Ico name="x" size={14} /></button></li>)}</ul> : <p className="td-e">Pick products on the left and add them here.</p>}
        <label className="fld">Destination country<input value={f.dest} onChange={(e) => set("dest", e.target.value)} placeholder="e.g. Kenya" /></label>
        <label className="fld">Quantity / notes<textarea rows={3} value={f.qty} onChange={(e) => set("qty", e.target.value)} placeholder="Volumes, packaging, private label…" /></label>
        <div className="two"><label className="fld">Name<input value={f.name} onChange={(e) => set("name", e.target.value)} /></label><label className="fld">Email<input type="email" value={f.email} onChange={(e) => set("email", e.target.value)} /></label></div>
        <button className="btn btn-g" onClick={send}>Send enquiry <Ico name="arrow" size={18} /></button>
      </aside>
    </div>
  );
}

/* Animated sourcing -> logistics -> distribution route */
export function TradeFlow() {
  const [a, setA] = useState(0); const [hold, setHold] = useState(false);
  useEffect(() => { if (hold || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return; const t = setTimeout(() => setA((v) => (v + 1) % FLOW.length), 3400); return () => clearTimeout(t); }, [a, hold]);
  return (
    <div className="tf" onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)}>
      <div className="tf-line"><i style={{ width: `${(a / (FLOW.length - 1)) * 100}%` }} /></div>
      <div className="tf-g">{FLOW.map(([ic, t, d], i) => (
        <button key={t} className={`tf-s ${i === a ? "on" : i < a ? "done" : ""}`} onClick={() => setA(i)}>
          <span><Ico name={ic} size={28} /></span><b>{t}</b><p>{d}</p>
        </button>))}
      </div>
    </div>
  );
}

export function PrivateLabel() {
  const [a, setA] = useState(0);
  return (
    <div className="pl">
      {PL_STEPS.map(([t, d], i) => (
        <button key={t} className={`pl-s ${i === a ? "on" : ""}`} onMouseEnter={() => setA(i)} onClick={() => setA(i)}>
          <span>0{i + 1}</span><div><h4>{t}</h4><p>{d}</p></div><Ico name="arrow" size={20} />
        </button>))}
    </div>
  );
}

export function Reviews() {
  const [i, setI] = useState(0); const [hold, setHold] = useState(false);
  useEffect(() => { if (hold) return; const t = setTimeout(() => setI((v) => (v + 1) % REVIEWS.length), 7500); return () => clearTimeout(t); }, [i, hold]);
  return (
    <div className="rvw" onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)}>
      <div className="rvw-stage">{REVIEWS.map((r, n) => (
        <figure key={r.n} className={n === i ? "on" : ""} aria-hidden={n !== i}>
          <div className="stars" aria-label="5 out of 5 stars">★★★★★</div>
          <blockquote>“{r.t}”</blockquote>
          <figcaption><span>{r.n[0]}</span><div><b>{r.n}</b><small>Google review · {r.d}</small></div></figcaption>
        </figure>))}
      </div>
      <div className="rvw-nav">
        <button aria-label="Previous review" onClick={() => setI((i + REVIEWS.length - 1) % REVIEWS.length)}><Ico name="arrow" size={18} /></button>
        {REVIEWS.map((r, n) => <i key={r.n} className={n === i ? "on" : ""} onClick={() => setI(n)} />)}
        <button aria-label="Next review" onClick={() => setI((i + 1) % REVIEWS.length)}><Ico name="arrow" size={18} /></button>
      </div>
    </div>
  );
}

export function ContactForm() {
  const [f, setF] = useState({ name: "", email: "", phone: "", msg: "" }); const [sent, setSent] = useState(false);
  const set = (k: string, v: string) => setF((o) => ({ ...o, [k]: v }));
  const go = (e: React.FormEvent) => { e.preventDefault(); window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent("Website enquiry")}&body=${encodeURIComponent(`Name: ${f.name}\nEmail: ${f.email}\nPhone: ${f.phone}\n\n${f.msg}`)}`; setSent(true); };
  return (
    <form className="cf" onSubmit={go}>
      <div className="two"><label className="fld">Name<input required value={f.name} onChange={(e) => set("name", e.target.value)} /></label><label className="fld">Email<input required type="email" value={f.email} onChange={(e) => set("email", e.target.value)} /></label></div>
      <label className="fld">Contact number<input value={f.phone} onChange={(e) => set("phone", e.target.value)} inputMode="tel" /></label>
      <label className="fld">Comment or message<textarea required rows={5} value={f.msg} onChange={(e) => set("msg", e.target.value)} /></label>
      <button className="btn btn-m" type="submit">Send message <Ico name="arrow" size={18} /></button>
      {sent && <p className="ok">Your mail app opened with the message filled in. Send it and the team will revert.</p>}
    </form>
  );
}
