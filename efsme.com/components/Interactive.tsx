"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import Ico from "./Ico";
import { CountUp } from "./Motion";
import { COUNTRIES, FAQS, GUIDE, REGIONS, SECTORS, SERVICES, SITE, STATS } from "@/lib/data";

export function StatsBar() {
  return (
    <div className="stats">
      {STATS.map((s) => (
        <div key={s.l} className="stat"><b><CountUp to={s.n} suffix={s.suf} /></b><span>{s.l}</span></div>
      ))}
    </div>
  );
}

/* Service index: editorial list, the photo follows the hovered row */
export function ServiceIndex() {
  const [a, setA] = useState(0);
  return (
    <div className="sidx">
      <ul className="sidx-l">
        {SERVICES.map((s, i) => (
          <li key={s.slug} className={a === i ? "on" : ""} onMouseEnter={() => setA(i)} onFocus={() => setA(i)}>
            <Link href={`/services/${s.slug}`}>
              <span className="n">{s.no}</span>
              <span className="t"><b>{s.name}</b><small>{s.tag}</small></span>
              <span className="th"><Image src={s.img} alt="" width={160} height={120} /></span>
              <span className="go"><Ico name="arrow" size={20} /></span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="sidx-p" aria-hidden="true">
        {SERVICES.map((s, i) => <Image key={s.slug} src={s.img} alt="" fill sizes="480px" className={a === i ? "on" : ""} style={{ objectFit: "cover" }} />)}
        <span className="cap">{SERVICES[a].no} / {SERVICES[a].short}</span>
      </div>
    </div>
  );
}

/* Scope guide: pick an industry, see the EFS service lines that usually apply */
export function ScopeGuide() {
  const [i, setI] = useState(0);
  const g = GUIDE[i];
  return (
    <div className="guide">
      <div className="guide-opts" role="tablist" aria-label="Industry">
        {GUIDE.map((x, n) => <button key={x.sector} role="tab" aria-selected={n === i} className={n === i ? "on" : ""} onClick={() => setI(n)}>{x.sector}</button>)}
      </div>
      <div className="guide-out" key={i}>
        <small className="mono">Indicative guide for: {g.sector}</small>
        <p className="guide-note">{g.note}</p>
        <div className="guide-cards">
          {g.services.map((slug, k) => {
            const s = SERVICES.find((x) => x.slug === slug)!;
            return (
              <Link key={slug} href={`/services/${slug}`} className="gc" style={{ animationDelay: `${k * 90}ms` }}>
                <Image src={s.img} alt="" fill sizes="300px" style={{ objectFit: "cover" }} />
                <span className="gc-b"><i>{s.no}</i><b>{s.name}</b><em>View scope <Ico name="arrow" size={14} /></em></span>
              </Link>
            );
          })}
        </div>
        <p className="fine">Illustrative only. Actual scope is defined per client and per region; speak to EFS for a proposal.</p>
      </div>
    </div>
  );
}

export function SectorTabs() {
  const [i, setI] = useState(0);
  const s = SECTORS[i];
  return (
    <div className="stabs">
      <div className="stabs-nav" role="tablist">
        {SECTORS.map((x, n) => <button key={x.id} role="tab" aria-selected={n === i} className={n === i ? "on" : ""} onClick={() => setI(n)}><i>0{n + 1}</i>{x.name}</button>)}
      </div>
      <div className="stabs-body" key={s.id}>
        <div className="stabs-img"><Image src={s.img} alt={s.name} fill sizes="(max-width:900px) 92vw, 420px" style={{ objectFit: "cover" }} /></div>
        <div className="stabs-txt">
          <h3>{s.name}</h3>
          <p>{s.blurb}</p>
          <ul>{s.verticals.map((v) => <li key={v.n}><b>{v.n}</b><span>{v.d}</span></li>)}</ul>
        </div>
      </div>
    </div>
  );
}

export function Footprint() {
  const keys = Object.keys(COUNTRIES);
  const [k, setK] = useState(keys[0]);
  return (
    <div className="fp">
      <div className="fp-tabs">{keys.map((x) => <button key={x} className={x === k ? "on" : ""} onClick={() => setK(x)}>{x}<i>{COUNTRIES[x].length}</i></button>)}</div>
      <div className="fp-chips" key={k}>{COUNTRIES[k].map((c, n) => <span key={c} style={{ animationDelay: `${n * 50}ms` }}>{c}</span>)}</div>
    </div>
  );
}

export function Faq({ items = FAQS }: { items?: { q: string; a: string }[] }) {
  const [o, setO] = useState<number | null>(0);
  return (
    <div className="faq">
      {items.map((f, i) => (
        <div key={f.q} className={`fq ${o === i ? "open" : ""}`}>
          <button aria-expanded={o === i} onClick={() => setO(o === i ? null : i)}><span>{f.q}</span><Ico name="plus" size={20} /></button>
          <div className="fa"><div><p>{f.a}</p></div></div>
        </div>
      ))}
    </div>
  );
}

export function EnquiryForm({ topic = "" }: { topic?: string }) {
  const [v, setV] = useState({ name: "", email: "", phone: "", org: "", svc: topic, msg: "" });
  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => setV({ ...v, [k]: e.target.value });
  const go = (e: React.FormEvent) => {
    e.preventDefault();
    const body = `Name: ${v.name}\nOrganisation: ${v.org}\nEmail: ${v.email}\nPhone: ${v.phone}\nService: ${v.svc}\n\n${v.msg}`;
    window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent("Enquiry from website" + (v.svc ? `: ${v.svc}` : ""))}&body=${encodeURIComponent(body)}`;
  };
  return (
    <form className="form" onSubmit={go}>
      <label>Name<input required value={v.name} onChange={set("name")} autoComplete="name" /></label>
      <label>Organisation<input value={v.org} onChange={set("org")} autoComplete="organization" /></label>
      <label>Email<input required type="email" value={v.email} onChange={set("email")} autoComplete="email" /></label>
      <label>Phone<input type="tel" value={v.phone} onChange={set("phone")} autoComplete="tel" /></label>
      <label className="full">Service of interest
        <select value={v.svc} onChange={set("svc")}><option value="">Select a service</option>{SERVICES.map((s) => <option key={s.slug}>{s.name}</option>)}<option>Security services</option><option>Staffing solutions</option></select>
      </label>
      <label className="full">Message<textarea rows={4} maxLength={180} value={v.msg} onChange={set("msg")} /><small>{v.msg.length} / 180</small></label>
      <button className="btn btn-hv full" type="submit">Send by email <Ico name="arrow" size={18} /></button>
      <p className="fine full">This opens your email app addressed to {SITE.email}.</p>
    </form>
  );
}

export function MobileBar() {
  return (
    <div className="mbar">
      <a href={`tel:${SITE.tel}`}><Ico name="phone" size={18} /> Call EFS</a>
      <a className="alt" href={`mailto:${SITE.email}`}><Ico name="mail" size={18} /> Email</a>
    </div>
  );
}
