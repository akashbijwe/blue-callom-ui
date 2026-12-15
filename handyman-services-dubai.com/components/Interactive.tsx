"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import Ico from "./Ico";
import { AREAS, SERVICES, SITE, waLink } from "@/lib/data";

export function StickyBar() {
  return (
    <div className="sbar">
      <a href={`tel:${SITE.tel}`}><Ico name="phone" size={18} /> Call now</a>
      <a className="wa" href={waLink("Hi HMSD, I need a handyman quote.")} target="_blank" rel="noopener"><Ico name="chat" size={18} /> WhatsApp</a>
    </div>
  );
}

/* Editorial service index: hover (or tap) a row to preview */
export function ServiceIndex() {
  const [a, setA] = useState(0);
  const s = SERVICES[a];
  return (
    <div className="sidx">
      <ol className="sidx-l">
        {SERVICES.map((x, i) => (
          <li key={x.slug} className={i === a ? "on" : ""} onMouseEnter={() => setA(i)} onFocus={() => setA(i)}>
            <Link href={`/services/${x.slug}`}>
              <span className="n">{String(i + 1).padStart(2, "0")}</span>
              <span className="t">{x.name}</span>
              <span className="go"><Ico name="arrow" size={22} /></span>
            </Link>
            <div className="m-chips">{x.subs.slice(0, 4).map((c) => <i key={c}>{c}</i>)}</div>
          </li>
        ))}
      </ol>
      <aside className="sidx-p" aria-live="polite">
        <div className="pv" key={s.slug}>
          <div className="pv-img">
            {s.img ? <Image src={s.img} alt={s.name} fill sizes="(max-width:900px) 100vw, 480px" style={{ objectFit: "cover" }} /> : <span className="pv-ico"><Ico name={s.icon} size={84} stroke={1.2} /></span>}
            <span className="pv-tag">{s.tag}</span>
          </div>
          <h3>{s.name}</h3>
          <p>{s.short}</p>
          <div className="chips">{s.subs.slice(0, 8).map((c) => <i key={c}>{c}</i>)}</div>
          <Link className="btn btn-o sm" href={`/services/${s.slug}`}>See all {s.name.toLowerCase()} <Ico name="arrow" size={16} /></Link>
        </div>
      </aside>
    </div>
  );
}

/* Hourly estimator, based on the published rate. Illustrative only. */
export function Estimator() {
  const [n, setN] = useState(2); const [h, setH] = useState(2);
  const total = Math.max(300, 75 * n * h);
  return (
    <div className="est">
      <div className="est-c">
        <div className="est-row">
          <label>Handymen</label>
          <div className="seg">{[2, 3, 4].map((v) => <button key={v} type="button" className={n === v ? "on" : ""} onClick={() => setN(v)}>{v}</button>)}</div>
        </div>
        <div className="est-row">
          <label htmlFor="hrs">Hours on site <b>{h}</b></label>
          <input id="hrs" type="range" min={2} max={10} value={h} onChange={(e) => setH(+e.target.value)} />
          <div className="ticks"><span>2</span><span>4</span><span>6</span><span>8</span><span>10</span></div>
        </div>
      </div>
      <div className="est-r">
        <span className="mono">Labour estimate</span>
        <div className="big"><small>AED</small><span key={total}>{total.toLocaleString("en-US")}</span></div>
        <p>{n} handymen × {h} hours × AED 75. Materials, if any, are billed at market cost.</p>
        <p className="ill">Illustrative only. Based on the published rate of AED 75 per handyman per hour when booking two handymen for at least two hours. Confirm your exact quote on WhatsApp.</p>
        <a className="btn btn-m" href={waLink(`Hi HMSD, I'd like a quote for ${n} handymen for about ${h} hours.`)} target="_blank" rel="noopener">Get my exact quote <Ico name="arrow" size={18} /></a>
      </div>
    </div>
  );
}

/* Job ticker: cycles through real service types */
export function JobTicker() {
  const items = ["Mounting a TV on a gypsum wall", "Hanging curtain rails", "Assembling an IKEA wardrobe", "Fixing a leaking tap", "Installing floating shelves", "Replacing a door lock", "Hiding TV cables"];
  const [i, setI] = useState(0);
  useEffect(() => { const t = setInterval(() => setI((x) => (x + 1) % items.length), 2600); return () => clearInterval(t); }, [items.length]);
  return (
    <div className="tick"><span className="dot" /><span className="mono">Popular job</span><b key={i}>{items[i]}</b></div>
  );
}

/* WhatsApp booking composer */
export function BookCard({ id, svc }: { id?: string; svc?: string }) {
  const [f, setF] = useState({ svc: svc || SERVICES[0].name, area: AREAS[0], when: "Today", note: "" });
  const set = (k: string, v: string) => setF((p) => ({ ...p, [k]: v }));
  const text = `Hi HMSD, I need: ${f.svc}.\nArea: ${f.area}\nWhen: ${f.when}\n${f.note ? "Details: " + f.note + "\n" : ""}I will send a photo or short video of the job.`;
  return (
    <form className="book" id={id} onSubmit={(e) => { e.preventDefault(); window.open(waLink(text), "_blank", "noopener"); }}>
      <h3>Get a quick quote</h3>
      <p className="sm-t">Pick the job, then send it on WhatsApp with a photo.</p>
      <label>Service<select value={f.svc} onChange={(e) => set("svc", e.target.value)}>{SERVICES.map((s) => <option key={s.slug}>{s.name}</option>)}<option>Something else</option></select></label>
      <div className="two">
        <label>Area<select value={f.area} onChange={(e) => set("area", e.target.value)}>{AREAS.map((a) => <option key={a}>{a}</option>)}<option>Elsewhere in Dubai</option></select></label>
        <label>When<select value={f.when} onChange={(e) => set("when", e.target.value)}><option>Today</option><option>Tomorrow</option><option>This week</option><option>Emergency, now</option></select></label>
      </div>
      <label>Details (optional)<textarea rows={3} value={f.note} onChange={(e) => set("note", e.target.value)} placeholder="e.g. 65 inch TV on a gypsum wall" /></label>
      <button className="btn btn-m" type="submit"><Ico name="chat" size={18} /> Send on WhatsApp</button>
      <a className="alt" href={`tel:${SITE.tel}`}>or call {SITE.phone}</a>
    </form>
  );
}
