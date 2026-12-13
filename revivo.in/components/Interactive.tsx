"use client";
import { useState } from "react";
import { CALC, CITIES, FAQS, PRICES, REVIEWS, SERVICES, WA } from "@/lib/data";
import Icon from "./Icon";
import { Spot } from "./Modern";

export function BookBar() {
  const [city, setCity] = useState(CITIES[0]);
  const [s, setS] = useState(SERVICES[0].name);
  const [when, setWhen] = useState("Tomorrow morning");
  const go = () => window.open(WA(`Hi Revivo, I would like to book a pickup.\nCity: ${city}\nService: ${s}\nSlot: ${when}`), "_blank");
  return (
    <div className="bookbar">
      <div className="bf"><label>City</label><select value={city} onChange={(e) => setCity(e.target.value)}>{CITIES.map((x) => <option key={x}>{x}</option>)}</select></div>
      <div className="bf"><label>Service</label><select value={s} onChange={(e) => setS(e.target.value)}>{SERVICES.map((x) => <option key={x.slug}>{x.name}</option>)}</select></div>
      <div className="bf"><label>Pickup slot</label><select value={when} onChange={(e) => setWhen(e.target.value)}>{["Today evening", "Tomorrow morning", "Tomorrow evening", "This weekend"].map((x) => <option key={x}>{x}</option>)}</select></div>
      <button className="btn btn-primary" onClick={go}>Book now <Icon name="arrow" size={18} /></button>
    </div>
  );
}

export function PriceTabs() {
  const [a, setA] = useState(0); const g = PRICES[a];
  return (
    <div className="ptabs">
      <div className="seg">{PRICES.map((x, i) => <button key={x.g} className={i === a ? "on" : ""} onClick={() => setA(i)}>{x.g}</button>)}</div>
      <ul className="plist" key={g.g}>{g.items.map((i) => <li key={i.n}><span>{i.n}</span><i /><b>₹{i.p}{i.plus ? "+" : ""}</b></li>)}</ul>
      <p className="muted">Indicative prices, subject to change. Minimum order ₹400 + GST. Premium garments (designer, couture, leather, wedding wear) are priced after in-store inspection.</p>
    </div>
  );
}

export function Calculator() {
  const [q, setQ] = useState<Record<string, number>>({ "Shirt": 3, "Pant": 2 });
  const sub = CALC.reduce((t, i) => t + (q[i.n] || 0) * i.p, 0);
  const total = Math.max(sub, sub ? 400 : 0);
  const set = (n: string, d: number) => setQ((o) => ({ ...o, [n]: Math.max(0, (o[n] || 0) + d) }));
  const msg = `Hi Revivo, I would like a pickup for: ${CALC.filter((i) => q[i.n]).map((i) => `${q[i.n]} ${i.n}`).join(", ") || "my clothes"}.`;
  return (
    <div className="calc">
      <div className="calc-l">
        <h3>Estimate your order</h3><p className="muted">Dry cleaning, indicative rates.</p>
        <div className="items">{CALC.map((i) => (
          <div key={i.n} className="item"><span><b>{i.n}</b><small>₹{i.p}</small></span>
            <div className="qty"><button aria-label={`less ${i.n}`} onClick={() => set(i.n, -1)}>−</button><i>{q[i.n] || 0}</i><button aria-label={`more ${i.n}`} onClick={() => set(i.n, 1)}>+</button></div></div>
        ))}</div>
      </div>
      <div className="est">
        <small>Estimated total</small>
        <div className="big">₹{total.toLocaleString("en-IN")}<span> + GST</span></div>
        <div className="bar"><i style={{ width: `${Math.min(100, (sub / 400) * 100)}%` }} /></div>
        <p className={sub >= 400 ? "ok" : ""}>{sub === 0 ? "Add items to see your estimate" : sub >= 400 ? "Minimum order reached. Pickup and drop are free ✓" : `Add ₹${400 - sub} more to reach the ₹400 minimum order`}</p>
        <a className="btn btn-primary" href={WA(msg)} target="_blank" rel="noreferrer">Book this order <Icon name="arrow" size={18} /></a>
        <small>Estimate only. Up to 20% off your first dry cleaning order.</small>
      </div>
    </div>
  );
}

export function Faq() {
  const [o, setO] = useState(0);
  return (
    <div className="faq">{FAQS.map((f, i) => (
      <div key={f.q} className={`fq ${o === i ? "open" : ""}`}><button onClick={() => setO(o === i ? -1 : i)} aria-expanded={o === i}>{f.q}<span>+</span></button><div className="fa"><p>{f.a}</p></div></div>
    ))}</div>
  );
}

export function Reviews() {
  return (
    <div className="rev-row r4">{REVIEWS.map((r) => (
      <Spot key={r.n} className="rev"><div className="stars">★★★★★</div><p>“{r.q}”</p><div className="who"><i>{r.n[0]}</i><span><b>{r.n}</b></span></div></Spot>
    ))}</div>
  );
}

export function ContactForm({ topic = "" }: { topic?: string }) {
  const [f, setF] = useState({ name: "", phone: "", city: "", msg: topic });
  const send = (e: React.FormEvent) => { e.preventDefault(); window.open(WA(`Hi Revivo, I'm ${f.name} (${f.phone}) from ${f.city}.\n${f.msg}`), "_blank"); };
  const u = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setF({ ...f, [k]: e.target.value });
  return (
    <form className="cform" onSubmit={send}>
      <div className="two"><input required placeholder="Your name" value={f.name} onChange={u("name")} /><input required placeholder="Phone number" inputMode="tel" value={f.phone} onChange={u("phone")} /></div>
      <input required placeholder="City" value={f.city} onChange={u("city")} />
      <textarea rows={3} required placeholder="How can we help?" value={f.msg} onChange={u("msg")} />
      <button className="btn btn-primary" type="submit">Send on WhatsApp <Icon name="arrow" size={18} /></button>
    </form>
  );
}
