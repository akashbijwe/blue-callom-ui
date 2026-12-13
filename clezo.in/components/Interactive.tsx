"use client";
import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { CENTRES, COMPARE, FAQS, PRICES, SERVICES, WA } from "@/lib/data";
import Icon from "./Icon";

/* Quick booking bar -> WhatsApp prefilled */
export function BookBar() {
  const [area, setArea] = useState("");
  const [svc, setSvc] = useState("");
  const [name, setName] = useState("");
  const msg = `Hi Clezo, I would like to book a doorstep pickup.${name ? ` Name: ${name}.` : ""}${area ? ` Area: ${area}.` : ""}${svc ? ` Service: ${svc}.` : ""}`;
  return (
    <div className="bookbar">
      <div className="bf"><label>Your name</label><input value={name} onChange={(e) => setName(e.target.value)} placeholder="Full name" /></div>
      <div className="bf"><label>Pickup area</label>
        <select value={area} onChange={(e) => setArea(e.target.value)}><option value="">Select centre area</option>{CENTRES.map((c) => <option key={c.name}>{c.name}, {c.city}</option>)}</select></div>
      <div className="bf"><label>Service</label>
        <select value={svc} onChange={(e) => setSvc(e.target.value)}><option value="">Select service</option>{SERVICES.map((s) => <option key={s.slug}>{s.name}</option>)}</select></div>
      <a className="btn btn-primary" href={WA(msg)} target="_blank" rel="noreferrer">Book on WhatsApp <Icon name="arrow" size={18} /></a>
    </div>
  );
}

/* Service tabs */
export function ServiceTabs() {
  const [i, setI] = useState(0);
  const s = SERVICES[i];
  return (
    <div className="stabs">
      <div className="stab-list" role="tablist">
        {SERVICES.map((x, k) => (
          <button key={x.slug} role="tab" aria-selected={k === i} className={k === i ? "on" : ""} onClick={() => setI(k)} onMouseEnter={() => setI(k)}>
            <span className="ic"><Icon name={x.icon} /></span><span><b>{x.name}</b><small>{x.price}</small></span>
          </button>
        ))}
      </div>
      <div className="stab-panel" key={s.slug}>
        <div className="sp-media">{s.img ? <Image src={s.img} alt={s.name} fill sizes="(max-width:900px) 100vw, 40vw" style={{ objectFit: "cover" }} /> : <div className="sp-ic"><Icon name={s.icon} size={96} stroke={1.2} /></div>}</div>
        <div className="sp-body">
          <span className="chip">{s.eyebrow}</span>
          <h3>{s.name}</h3>
          <p>{s.intro}</p>
          <ul className="ticks">{s.sections[0].items.slice(0, 4).map((t) => <li key={t}><Icon name="check" size={16} stroke={2.4} />{t}</li>)}</ul>
          <div className="sp-foot"><div className="pr"><b>{s.price}</b><small>{s.priceNote}</small></div>
            <div className="cta"><Link className="btn btn-primary sm" href={`/services/${s.slug}`}>View details</Link><a className="btn btn-line sm" href={WA(`Hi Clezo, I am inquiring about your ${s.name} service.`)} target="_blank" rel="noreferrer">WhatsApp</a></div></div>
        </div>
      </div>
    </div>
  );
}

/* Compare toggle */
export function CompareToggle() {
  const [on, setOn] = useState(true);
  const c = on ? COMPARE.clezo : COMPARE.conv;
  return (
    <div className="cmpbox">
      <div className="seg" role="group"><button className={!on ? "on" : ""} onClick={() => setOn(false)}>Conventional</button><button className={on ? "on" : ""} onClick={() => setOn(true)}>Clezo hydrocarbon</button></div>
      <h3>{c.name}</h3>
      <ul key={String(on)} className="cmp-list">{c.rows.map((r, k) => <li key={r} style={{ animationDelay: `${k * 70}ms` }} className={on ? "good" : "bad"}><i>{on ? "✓" : "✕"}</i>{r}</li>)}</ul>
    </div>
  );
}

/* Price cards + laundry estimator */
export function Pricing() {
  const [kg, setKg] = useState(6);
  const total = kg * 199;
  const free = total >= 500;
  const pct = Math.min(100, (total / 500) * 100);
  return (
    <div className="pgrid">
      <div className="pcards">{PRICES.map((p) => (
        <div key={p.n} className="pcard"><span>{p.n}</span><b>{p.p}<small> {p.u}</small></b><em>{p.note}</em></div>
      ))}</div>
      <div className="est">
        <h3>Laundry by kilo estimator</h3>
        <div className="big">₹{total.toLocaleString("en-IN")}<small> for {kg} kg</small></div>
        <input type="range" min={1} max={20} value={kg} onChange={(e) => setKg(+e.target.value)} aria-label="Kilograms of laundry" />
        <div className="rng"><span>1 kg</span><span>20 kg</span></div>
        <div className="bar"><i style={{ width: `${pct}%` }} /></div>
        <p className={free ? "ok" : ""}>{free ? "Free pickup & delivery unlocked." : `Add ₹${(500 - total).toLocaleString("en-IN")} more for free pickup & delivery.`}</p>
        <a className="btn btn-primary" href={WA(`Hi Clezo, I would like to book laundry by kilo (about ${kg} kg).`)} target="_blank" rel="noreferrer">Book this laundry</a>
        <small>Estimate at ₹199/kg. Offers and final weight may vary.</small>
      </div>
    </div>
  );
}

/* Coupon */
export function Coupon({ code = "CLEZO20" }: { code?: string }) {
  const [done, setDone] = useState(false);
  return (
    <button className={`coupon ${done ? "done" : ""}`} onClick={() => { navigator.clipboard?.writeText(code); setDone(true); setTimeout(() => setDone(false), 1800); }}>
      <span>Promo code</span><b>{code}</b><em><Icon name={done ? "check" : "copy"} size={16} /> {done ? "Copied!" : "Tap to copy"}</em>
    </button>
  );
}

/* Centres */
export function Centres({ light = false }: { light?: boolean }) {
  const [city, setCity] = useState<"Thane" | "Pune">("Thane");
  const list = CENTRES.filter((c) => c.city === city);
  return (
    <div className={light ? "centres light" : "centres"}>
      <div className="seg"><button className={city === "Thane" ? "on" : ""} onClick={() => setCity("Thane")}>Thane · 3</button><button className={city === "Pune" ? "on" : ""} onClick={() => setCity("Pune")}>Pune · 2</button></div>
      <div className="clist" key={city}>{list.map((c, k) => (
        <div className="cc" key={c.name} style={{ animationDelay: `${k * 80}ms` }}>
          <div className="pin"><Icon name="pin" /></div>
          <div><h4>{c.name}</h4><p>{c.addr}</p>{c.phone && <p className="ph">{c.phone}</p>}</div>
          <a href={c.map} target="_blank" rel="noreferrer" className="go">Open in Maps <Icon name="arrow" size={15} /></a>
        </div>))}</div>
    </div>
  );
}

/* FAQ */
export function Faq({ limit }: { limit?: number }) {
  const cats = ["All", ...Array.from(new Set(FAQS.map((f) => f.c)))];
  const [cat, setCat] = useState("All");
  const [open, setOpen] = useState(0);
  const list = useMemo(() => (cat === "All" ? FAQS : FAQS.filter((f) => f.c === cat)).slice(0, limit), [cat, limit]);
  return (
    <div>
      <div className="fchips">{cats.map((c) => <button key={c} className={c === cat ? "on" : ""} onClick={() => { setCat(c); setOpen(0); }}>{c}</button>)}</div>
      <div className="faq">{list.map((f, i) => (
        <div key={f.q} className={open === i ? "qa on" : "qa"}>
          <button onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}><span>{f.q}</span><i><Icon name="plus" size={18} /></i></button>
          <div className="ans"><p>{f.a}</p></div>
        </div>))}</div>
    </div>
  );
}

/* Contact form -> WhatsApp */
export function ContactForm() {
  const [f, setF] = useState({ name: "", phone: "", subject: "General enquiry", msg: "" });
  const href = WA(`Hi Clezo, ${f.subject}. ${f.msg} (Name: ${f.name}, Phone: ${f.phone})`);
  return (
    <form className="cform" onSubmit={(e) => e.preventDefault()}>
      <h3>Send an enquiry</h3>
      <div className="two"><input placeholder="Your name" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} /><input placeholder="Phone number" inputMode="tel" value={f.phone} onChange={(e) => setF({ ...f, phone: e.target.value })} /></div>
      <select value={f.subject} onChange={(e) => setF({ ...f, subject: e.target.value })}><option>General enquiry</option><option>Pickup booking</option><option>Complaint</option><option>Bulk or family package</option></select>
      <textarea placeholder="How can we help?" value={f.msg} onChange={(e) => setF({ ...f, msg: e.target.value })} />
      <a className="btn btn-primary" href={href} target="_blank" rel="noreferrer">Send on WhatsApp <Icon name="arrow" size={18} /></a>
      <small>Demo: this opens WhatsApp with your message prefilled.</small>
    </form>
  );
}

/* Animated phone tracker */
export function PhoneMock() {
  return (
    <div className="phone">
      <div className="notch" />
      <div className="ph-top"><span>9:41</span><b>Clezo Express</b></div>
      <div className="ph-card"><small>PICKUP CONFIRMED</small><b>Tomorrow · 10:00 AM</b></div>
      <div className="ph-track">
        {["Picked up", "Hydrocarbon care", "Steam press & fold", "Out for delivery"].map((s, i) => <div key={s} className={`ts t${i}`}><i /><span>{s}</span></div>)}
      </div>
      <div className="ph-order"><small>Order #CLZ-9812</small><b>In sanitization drum</b><div className="pb"><i /></div></div>
    </div>
  );
}
