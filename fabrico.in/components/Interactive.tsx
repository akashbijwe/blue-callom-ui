"use client";
import Image from "next/image";
import { useMemo, useState } from "react";
import { CITIES, FAQS, ITEMS, REVIEWS, SERVICES, WA, slug } from "@/lib/data";
import Icon from "./Icon";
import { Spot } from "./Modern";

const svc = SERVICES;

export function BookBar() {
  const [city, setCity] = useState("");
  const [s, setS] = useState("Wash & Fold");
  const [when, setWhen] = useState("Tomorrow morning");
  const go = () => window.open(WA(`Hi Fabrico, I would like a pickup.\nCity: ${city || "-"}\nService: ${s}\nSlot: ${when}`), "_blank");
  return (
    <div className="bookbar">
      <div className="bf"><label>Your city</label><input list="cl" value={city} onChange={(e) => setCity(e.target.value)} placeholder="Type your city" /><datalist id="cl">{CITIES.map((c) => <option key={c} value={c} />)}</datalist></div>
      <div className="bf"><label>Service</label><select value={s} onChange={(e) => setS(e.target.value)}>{svc.map((x) => <option key={x.slug}>{x.name}</option>)}</select></div>
      <div className="bf"><label>Pickup slot</label><select value={when} onChange={(e) => setWhen(e.target.value)}>{["Today evening", "Tomorrow morning", "Tomorrow evening", "This weekend"].map((x) => <option key={x}>{x}</option>)}</select></div>
      <button className="btn btn-primary" onClick={go}>Book pickup <Icon name="arrow" size={18} /></button>
    </div>
  );
}

export function ServiceTabs({ ids }: { ids: string[] }) {
  const list = ids.map((i) => svc.find((x) => x.slug === i)!);
  const [a, setA] = useState(0); const x = list[a];
  return (
    <div className="stabs">
      <div className="stab-list">{list.map((o, i) => (
        <button key={o.slug} className={i === a ? "on" : ""} onClick={() => setA(i)} onMouseEnter={() => setA(i)}><span className="ic"><Icon name={o.icon} /></span><span><b>{o.name}</b><small>{o.tag} · {o.time}</small></span></button>
      ))}</div>
      <div className="stab-panel" key={x.slug}>
        <div className="sp-media">{x.img ? <Image src={`/img/${x.img}.png`} alt={x.name} fill sizes="(max-width:900px) 100vw,380px" className="contain" /> : <div className="sp-ic"><Icon name={x.icon} size={120} stroke={1.1} /></div>}</div>
        <div className="sp-body">
          <span className="chip">{x.tag}</span><h3>{x.name}</h3><p>{x.blurb}</p>
          <ul className="ticks">{x.points.map((p) => <li key={p}><Icon name="check" size={18} />{p}</li>)}</ul>
          <div className="sp-foot"><div className="pr">{x.from ? <><b>from ₹{x.from}</b><small>Prices vary by city</small></> : <><b>{x.time}</b><small>Price confirmed by your store</small></>}</div>
            <a className="btn btn-primary sm" href={WA(`Hi Fabrico, I would like to book ${x.name}.`)} target="_blank" rel="noreferrer">Book this</a></div>
        </div>
      </div>
    </div>
  );
}

export function DeliveryToggle() {
  const [m, setM] = useState<"reg" | "exp">("reg");
  const rows = m === "reg"
    ? [["Delivery in 48 to 72 hours", 1], ["Normal service charge", 1], ["Free pickup and delivery above ₹349", 1], ["Best for everyday laundry", 1]]
    : [["Delivery in 24 hours", 1], ["50% extra on the service charge", 0], ["Perfect for last-minute events", 1], ["Subject to store availability", 0]];
  return (
    <div className="cmpbox">
      <div className="seg"><button className={m === "reg" ? "on" : ""} onClick={() => setM("reg")}>Regular</button><button className={m === "exp" ? "on" : ""} onClick={() => setM("exp")}>Express</button></div>
      <h3>{m === "reg" ? "Relaxed and economical" : "When you need it tomorrow"}</h3>
      <ul className="cmp-list" key={m}>{rows.map(([t, g]) => <li key={t as string} className={g ? "good" : "bad"}><i>{g ? "✓" : "!"}</i>{t}</li>)}</ul>
    </div>
  );
}

export function Calculator() {
  const [q, setQ] = useState<Record<string, number>>({ Shirt: 4, Jeans: 2 });
  const [exp, setExp] = useState(false);
  const base = ITEMS.reduce((t, i) => t + (q[i.n] || 0) * i.p, 0);
  const total = Math.round(base * (exp ? 1.5 : 1));
  const need = Math.max(0, 349 - total);
  const set = (n: string, d: number) => setQ((o) => ({ ...o, [n]: Math.max(0, (o[n] || 0) + d) }));
  const msg = `Hi Fabrico, I would like a pickup for: ${ITEMS.filter((i) => q[i.n]).map((i) => `${q[i.n]} ${i.n}`).join(", ") || "my clothes"} (${exp ? "Express" : "Regular"}).`;
  return (
    <div className="calc">
      <div className="calc-l">
        <h3>Estimate your order</h3><p className="muted">Indicative per-piece rates for dry cleaning. Prices vary by city; your store confirms the final amount.</p>
        <div className="items">{ITEMS.map((i) => (
          <div key={i.n} className="item"><span><b>{i.n}</b><small>₹{i.p}</small></span>
            <div className="qty"><button aria-label={`less ${i.n}`} onClick={() => set(i.n, -1)}>−</button><i>{q[i.n] || 0}</i><button aria-label={`more ${i.n}`} onClick={() => set(i.n, 1)}>+</button></div></div>
        ))}</div>
      </div>
      <div className="est">
        <div className="seg dark"><button className={!exp ? "on" : ""} onClick={() => setExp(false)}>Regular</button><button className={exp ? "on" : ""} onClick={() => setExp(true)}>Express +50%</button></div>
        <div className="big">₹{total.toLocaleString("en-IN")}</div>
        <div className="bar"><i style={{ width: `${Math.min(100, (total / 349) * 100)}%` }} /></div>
        <p className={need ? "" : "ok"}>{total === 0 ? "Add items to see your estimate" : need ? `Add ₹${need} more for free pickup and delivery` : "You unlocked free pickup and delivery ✓"}</p>
        <a className="btn btn-primary" href={WA(msg)} target="_blank" rel="noreferrer">Book this order <Icon name="arrow" size={18} /></a>
        <small>Estimate only. Up to 20% off your first order.</small>
      </div>
    </div>
  );
}

export function Locator() {
  const [qy, setQy] = useState("");
  const list = useMemo(() => CITIES.filter((c) => c.toLowerCase().includes(qy.toLowerCase())), [qy]);
  return (
    <div>
      <div className="search"><Icon name="pin" /><input value={qy} onChange={(e) => setQy(e.target.value)} placeholder="Search your city" aria-label="Search city" /><span>{list.length} cities</span></div>
      <div className="cities">{list.map((c) => <a key={c} href={`https://fabrico.in/best-laundry-in-${slug(c)}`} target="_blank" rel="noreferrer" className="city"><Icon name="pin" size={16} />{c}</a>)}</div>
      {!list.length && <p className="muted">Not listed yet? Message us on WhatsApp and we will check coverage for you.</p>}
    </div>
  );
}

export function Faq() {
  const cats = ["All", ...Array.from(new Set(FAQS.map((f) => f.c)))];
  const [c, setC] = useState("All"); const [o, setO] = useState(0);
  const list = FAQS.filter((f) => c === "All" || f.c === c);
  return (
    <div>
      <div className="fcats">{cats.map((x) => <button key={x} className={x === c ? "on" : ""} onClick={() => { setC(x); setO(0); }}>{x}</button>)}</div>
      <div className="faq">{list.map((f, i) => (
        <div key={f.q} className={`fq ${o === i ? "open" : ""}`}><button onClick={() => setO(o === i ? -1 : i)} aria-expanded={o === i}>{f.q}<span>+</span></button><div className="fa"><p>{f.a}</p></div></div>
      ))}</div>
    </div>
  );
}

export function Reviews() {
  return (
    <div className="rev-row">{REVIEWS.map((r) => (
      <Spot key={r.n} className="rev"><div className="stars">★★★★★</div><p>“{r.q}”</p><div className="who"><i>{r.n[0]}</i><span><b>{r.n}</b><small>{r.c}</small></span></div></Spot>
    ))}</div>
  );
}

export function ContactForm({ topic = "" }: { topic?: string }) {
  const [f, setF] = useState({ name: "", phone: "", city: "", msg: topic });
  const send = (e: React.FormEvent) => { e.preventDefault(); window.open(WA(`Hi Fabrico, I'm ${f.name} (${f.phone}) from ${f.city}.\n${f.msg}`), "_blank"); };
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

export function PhoneMock() {
  return (
    <div className="phone"><div className="notch" />
      <div className="ph-top"><span>9:41</span><b>Fabrico</b></div>
      <div className="ph-card"><small>YOUR ORDER</small><b>Wash &amp; Iron · 8 items</b></div>
      <div className="ph-track">{["Order placed", "Picked up", "Being cleaned", "Out for delivery"].map((t, i) => <div key={t} className={`ts t${i}`}><i />{t}</div>)}</div>
    </div>
  );
}
