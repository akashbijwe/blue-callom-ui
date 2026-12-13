"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { COMPARE, EMAIL, FAQ, MARKETS, MAIL } from "@/lib/data";
import Ico from "./Ico";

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

export function CompareToggle() {
  const [direct, setDirect] = useState(true);
  return (
    <div className="cmp">
      <div className="cmp-sw" role="tablist">
        <button role="tab" aria-selected={!direct} className={!direct ? "on" : ""} onClick={() => setDirect(false)}>Battery-dependent</button>
        <button role="tab" aria-selected={direct} className={direct ? "on" : ""} onClick={() => setDirect(true)}>Solar-direct</button>
      </div>
      <ul>{COMPARE.map((r) => <li key={r.k} className={direct ? "good" : "bad"}><span>{r.k}</span><b>{direct ? r.b : r.a}</b><i><Ico name={direct ? "check" : "x"} size={14} stroke={2.4} /></i></li>)}</ul>
    </div>
  );
}

export function EfficiencyBars() {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => { const el = ref.current; if (!el) return; const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); io.disconnect(); } }, { threshold: 0.4 }); io.observe(el); return () => io.disconnect(); }, []);
  return (
    <div className="eff" ref={ref}>
      <div><span>Vroom solar-direct</span><i style={{ width: on ? "98%" : "0%" }} className="hi"><b>up to 98%</b></i></div>
      <div><span>Battery-dependent systems</span><i style={{ width: on ? "82.5%" : "0%" }}><b>80–85%</b></i></div>
    </div>
  );
}

export function MarketBars() {
  const [a, setA] = useState(0);
  const max = 187;
  return (
    <div className="mk">
      <ul className="mk-l">
        {MARKETS.map((m, n) => (
          <li key={m.k} className={n === a ? "on" : ""} onMouseEnter={() => setA(n)} onClick={() => setA(n)} tabIndex={0} onFocus={() => setA(n)}>
            <span className="mk-i"><Ico name={m.i} size={20} /></span>
            <div className="mk-b"><div className="mk-t"><b>{m.k}</b><em>${m.v}B</em></div><div className="mk-bar"><i style={{ width: `${(m.v / max) * 100}%` }} /></div></div>
          </li>
        ))}
      </ul>
      <div className="mk-d" key={a}><span className="mk-big"><Ico name={MARKETS[a].i} size={44} stroke={1.5} /></span><span>${MARKETS[a].v}B market</span><h3>{MARKETS[a].k}</h3><p>{MARKETS[a].d}</p><small>Market sizes as published by Vroom Power.</small></div>
    </div>
  );
}

export function Faq() {
  const [o, setO] = useState(0);
  return (
    <ul className="faq">
      {FAQ.map((f, i) => (
        <li key={f.q} className={o === i ? "on" : ""}>
          <button aria-expanded={o === i} onClick={() => setO(o === i ? -1 : i)}><span>{f.q}</span><i><Ico name="plus" size={18} /></i></button>
          <div className="faq-a"><p>{f.a}</p></div>
        </li>
      ))}
    </ul>
  );
}

export function QuoteForm() {
  const [f, setF] = useState({ name: "", email: "", zip: "", need: "VS3000 only", msg: "" });
  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setF({ ...f, [k]: e.target.value });
  const href = MAIL(`Quote request: ${f.need}`, `Name: ${f.name}\nEmail: ${f.email}\nZIP / location: ${f.zip}\nI need: ${f.need}\n\n${f.msg}`);
  return (
    <form className="form" onSubmit={(e) => { e.preventDefault(); window.location.href = href; }}>
      <div className="two"><label>Name<input required value={f.name} onChange={set("name")} /></label><label>Email<input type="email" required value={f.email} onChange={set("email")} /></label></div>
      <div className="two"><label>ZIP / location<input value={f.zip} onChange={set("zip")} placeholder="So we can find your nearest dealer" /></label>
        <label>I&apos;m interested in<select value={f.need} onChange={set("need")}><option>VS3000 only</option><option>Full kit: panels, racking and install</option><option>Trailer or Vroom Rack setup</option><option>Becoming a dealer</option></select></label></div>
      <label>Tell us about your project<textarea rows={4} value={f.msg} onChange={set("msg")} /></label>
      <button className="btn btn-o2" type="submit">Request a quote <Ico name="arrow" size={18} /></button>
      <small>Opens your email app addressed to {EMAIL}. Quotes are prepared by your closest Authorized Dealer.</small>
    </form>
  );
}

export function Shot({ src, alt, w, h }: { src: string; alt: string; w: number; h: number }) {
  return <Image src={src} alt={alt} width={w} height={h} style={{ width: "100%", height: "auto" }} />;
}
