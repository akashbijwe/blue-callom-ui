"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Kinetic } from "./Modern";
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

const SLIDES = [
  { img: "/img/shelf2.jpg", top: "#e9c0e2", mid: "#c992a4", k: "Only with Reesha", t: "Your health, *our promise.*", d: "Experience the taste of premium quality: rice, flour, oil, sugar and spices from a trusted Dubai trading house.", dark: false },
  { img: "/img/shelf3.jpg", top: "#eac1e4", mid: "#c08fa9", k: "Premium range", t: "Basmati rice, *the royal grain.*", d: "Long-grain and 1121 Sella basmati, sourced carefully and supplied in bulk for trade and retail.", dark: false },
  { img: "/img/shelf1.jpg", top: "#5f92ba", mid: "#ada69c", k: "Bonding sweet moments", t: "Everyday staples, *done right.*", d: "Chakki atta, edible oil, sugar, lentils and spices, packed to international quality standards.", dark: true },
];
export function HeroStage() {
  const [i, setI] = useState(0); const [hold, setHold] = useState(false);
  useEffect(() => { if (hold || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return; const t = setTimeout(() => setI((v) => (v + 1) % SLIDES.length), 6500); return () => clearTimeout(t); }, [i, hold]);
  return (
    <div className="hero-st" onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)}>
      {SLIDES.map((s, n) => (
        <div key={s.img} className={`hs-slide ${n === i ? "on" : ""} ${s.dark ? "dk" : ""}`} style={{ background: `linear-gradient(180deg, ${s.top}, ${s.mid} 70%)` }} aria-hidden={n !== i}>
          <div className="hs-shelf"><Image src={s.img} alt="" fill sizes="(max-width:900px) 900px, 100vw" priority={n === 0} style={{ objectFit: "cover", objectPosition: "50% 100%" }} /></div>
          <div className="wrap hs-txt">
            <span className="eyebrow">{s.k}</span>
            <h1 key={n === i ? "a" : "b"}><Kinetic text={s.t} /></h1>
            <div className="cta">
              <Link className="btn btn-m" href="/products">Explore products <Ico name="arrow" size={18} /></Link>
              <Link className="btn btn-o" href="/contact#enquire">Request a quote</Link>
            </div>
          </div>
        </div>))}
      <div className="hs-bars">{SLIDES.map((s, n) => <button key={s.img} aria-label={`Slide ${n + 1}`} className={n === i ? "on" : n < i ? "done" : ""} onClick={() => setI(n)}><i /></button>)}</div>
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
              <Image src={x.icon} alt="" width={40} height={40} /><span>{x.name}</span>{basket.includes(x.name) && <i><Ico name="check" size={14} stroke={3} /></i>}
            </button>))}
        </div>
        <div className="td-d" key={p.id} data-id={p.id}>
          <div className="td-ph">{p.photo ? <Image src={p.photo} alt={p.name} fill sizes="(max-width:900px) 92vw, 380px" style={{ objectFit: "cover" }} /> : <Image className="td-ic" src={p.icon.replace(".png", "-w.png")} alt={p.name} width={180} height={180} />}</div>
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
  const ref = useRef<HTMLDivElement>(null);
  const go = (d: number) => { const el = ref.current; if (el) el.scrollBy({ left: d * Math.min(420, el.clientWidth * 0.85), behavior: "smooth" }); };
  return (
    <div className="rail">
      <div className="rail-t" ref={ref}>{REVIEWS.map((r, n) => (
        <figure key={r.n} className={`rc c${n % 4}`}>
          <div className="stars" aria-label="5 out of 5 stars">★★★★★</div>
          <blockquote>“{r.t}”</blockquote>
          <figcaption><span>{r.n[0]}</span><div><b>{r.n}</b><small>Google review · {r.d}</small></div></figcaption>
        </figure>))}
      </div>
      <div className="rail-n"><button aria-label="Previous reviews" onClick={() => go(-1)}><Ico name="arrow" size={18} /></button><button aria-label="Next reviews" onClick={() => go(1)}><Ico name="arrow" size={18} /></button></div>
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
