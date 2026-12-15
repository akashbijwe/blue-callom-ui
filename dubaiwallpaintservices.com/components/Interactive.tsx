"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import Ico from "./Ico";
import { Kinetic } from "./Modern";
import { COLOURS, FAQS, REVIEWS, SERVICES, SITE, TRUST, wa } from "@/lib/data";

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
      <a href={`tel:${SITE.tel}`}><Ico name="phone" size={18} /> Call</a>
      <a href={wa("Hello, I'd like a free painting quote.")} target="_blank" rel="noopener" className="w"><Ico name="chat" size={18} /> WhatsApp</a>
      <Link href="/contact#quote" className="q">Free quote</Link>
    </div>
  );
}

/* Hero: a "wall" that gets rolled over with a new colour every few seconds */
const HERO = ["Terracotta", "Sea Breeze", "Sage Green", "Rose Angel", "Deep Aqua", "Desert Beige"];
export function HeroStage() {
  const list = HERO.map((n) => COLOURS.find((c) => c.name === n)!);
  const [i, setI] = useState(0); const [prev, setPrev] = useState(list.length - 1); const [hold, setHold] = useState(false);
  useEffect(() => {
    if (hold || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => { setPrev(i); setI((v) => (v + 1) % list.length); }, 4200); return () => clearTimeout(t);
  }, [i, hold, list.length]);
  const pick = (n: number) => { if (n === i) return; setPrev(i); setI(n); };
  const c = list[i];
  return (
    <div className="stage" onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)}>
      <div className="stage-in">
        <Image src={list[prev].img} alt="" fill sizes="(max-width:900px) 90vw, 560px" priority style={{ objectFit: "cover" }} />
        <div key={i} className="roll"><Image src={c.img} alt={`${c.name} painted room`} fill sizes="(max-width:900px) 90vw, 560px" priority style={{ objectFit: "cover" }} /></div>
        <i className="roller" key={`r${i}`} style={{ background: c.hex }} />
      </div>
      <div className="stage-lab"><span className="dot" style={{ background: c.hex }} /><div><small>Colour in view</small><b>{c.name}</b></div></div>
      <div className="stage-dots">{list.map((x, n) => <button key={x.name} aria-label={x.name} className={n === i ? "on" : ""} style={{ background: x.hex }} onClick={() => pick(n)} />)}</div>
      <div className="seal"><b>{SITE.rating}</b><span>★★★★★<br />{SITE.reviews} Google<br />reviews</span></div>
    </div>
  );
}

export function TrustRow() {
  return <ul className="trust">{TRUST.map((t) => <li key={t}><Ico name="check" size={16} stroke={2.4} /> {t}</li>)}</ul>;
}

/* Colour visualiser */
export function Visualiser({ compact = false }: { compact?: boolean }) {
  const [i, setI] = useState(0); const [prev, setPrev] = useState(1);
  const c = COLOURS[i];
  const pick = (n: number) => { if (n === i) return; setPrev(i); setI(n); };
  return (
    <div className={`viz ${compact ? "compact" : ""}`}>
      <div className="viz-stage">
        <div className="viz-img">
          <Image src={COLOURS[prev].img} alt="" fill sizes="(max-width:900px) 92vw, 620px" style={{ objectFit: "cover" }} />
          <div key={i} className="roll"><Image src={c.img} alt={`${c.name} on the wall of a ${c.room.toLowerCase()}`} fill sizes="(max-width:900px) 92vw, 620px" style={{ objectFit: "cover" }} /></div>
          <i className="roller" key={`r${i}`} style={{ background: c.hex }} />
        </div>
        <div className="viz-card">
          <span className="viz-sw" style={{ background: c.hex }} />
          <div><small>{String(i + 1).padStart(2, "0")} / {COLOURS.length} · {c.room}</small><h3>{c.name}</h3><span className="hex">{c.hex.toUpperCase()}</span></div>
          <a className="btn btn-g sm" href={wa(`Hello, I'd like a quote to paint my walls in ${c.name}.`)} target="_blank" rel="noopener">Quote this colour</a>
        </div>
      </div>
      <div className="viz-chips" role="list">
        {COLOURS.map((x, n) => (
          <button key={x.name} role="listitem" className={n === i ? "on" : ""} onClick={() => pick(n)} aria-pressed={n === i}>
            <span style={{ background: x.hex }} /><b>{x.name}</b>
          </button>
        ))}
      </div>
      <p className="viz-note">Room photos are colour inspiration. Real shades vary with paint brand, finish, lighting and your screen. We can match a colour you bring, or advise in person.</p>
    </div>
  );
}

export function Faq() {
  const [o, setO] = useState<number | null>(0);
  return (
    <div className="faq">{FAQS.map((f, n) => (
      <div key={f.q} className={`fq ${o === n ? "on" : ""}`}>
        <button onClick={() => setO(o === n ? null : n)} aria-expanded={o === n}><span>{f.q}</span><Ico name="plus" size={22} /></button>
        <div className="fa"><div><p>{f.a}</p></div></div>
      </div>))}
    </div>
  );
}

export function Reviews() {
  return (
    <div className="rail">{REVIEWS.map((r) => (
      <figure key={r.n} className="rev">
        <div className="stars" aria-label="5 stars">★★★★★</div>
        <blockquote>{r.t}</blockquote>
        <figcaption><b>{r.n}</b><span>{r.w} · Google review</span></figcaption>
      </figure>))}
    </div>
  );
}

export function ServiceBento() {
  const list = SERVICES.slice(0, 9);
  return (
    <div className="bento">{list.map((s, n) => (
      <Link key={s.slug} href={`/services/${s.slug}`} className={`bt b${n}`}>
        <Image src={s.img} alt={s.name} fill sizes="(max-width:900px) 92vw, 420px" style={{ objectFit: "cover" }} />
        <div className="bt-b"><span className="bt-n">{String(n + 1).padStart(2, "0")}</span><h3>{s.name}</h3><p>{s.short}</p><span className="bt-l">Learn more <Ico name="arrow" size={16} /></span></div>
      </Link>))}
    </div>
  );
}

export function QuoteForm({ idPrefix = "q" }: { idPrefix?: string }) {
  const [sent, setSent] = useState(false);
  const [svc, setSvc] = useState(SERVICES[0].name);
  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const body = `Name: ${d.get("name")}\nPhone: ${d.get("phone")}\nService: ${d.get("service")}\nLocation: ${d.get("loc")}\nPreferred date: ${d.get("date") || "Flexible"}\n\n${d.get("msg") || ""}`;
    window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent("Painting quote request: " + d.get("service"))}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };
  return (
    <form className="cf" onSubmit={submit}>
      <div className="two">
        <label className="fld" htmlFor={`${idPrefix}n`}>Name<input id={`${idPrefix}n`} name="name" required autoComplete="name" /></label>
        <label className="fld" htmlFor={`${idPrefix}p`}>Phone<input id={`${idPrefix}p`} name="phone" type="tel" required autoComplete="tel" /></label>
      </div>
      <div className="two">
        <label className="fld" htmlFor={`${idPrefix}s`}>Service<select id={`${idPrefix}s`} name="service" value={svc} onChange={(e) => setSvc(e.target.value)}>{SERVICES.map((s) => <option key={s.slug}>{s.name}</option>)}</select></label>
        <label className="fld" htmlFor={`${idPrefix}d`}>Preferred date<input id={`${idPrefix}d`} name="date" type="date" /></label>
      </div>
      <label className="fld" htmlFor={`${idPrefix}l`}>Area / address<input id={`${idPrefix}l`} name="loc" placeholder="e.g. Dubai Marina, JVC…" /></label>
      <label className="fld" htmlFor={`${idPrefix}m`}>Message<textarea id={`${idPrefix}m`} name="msg" rows={3} placeholder="Rooms, colours, anything we should know" /></label>
      <button className="btn btn-g" type="submit">Request my quote <Ico name="arrow" size={18} /></button>
      {sent && <p className="ok">Your email app should open with the details. You can also WhatsApp us on {SITE.phone}.</p>}
    </form>
  );
}

export { Kinetic };
