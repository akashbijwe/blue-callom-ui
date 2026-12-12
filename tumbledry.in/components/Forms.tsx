"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { CITIES, TOP_CITIES, FAQS, TESTIMONIALS, SERVICES, TIERS } from "@/lib/data";

export function PickupForm({ title = "Schedule free pickup" }: { title?: string }) {
  const [sent, setSent] = useState(false);
  return (
    <form className="card form" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
      <h3>{title}</h3>
      <input className="input" placeholder="Name" required />
      <input className="input" placeholder="Mobile number" inputMode="tel" required />
      <select className="input" defaultValue="">
        <option value="" disabled>Select city</option>{CITIES.map((c) => <option key={c}>{c}</option>)}
      </select>
      <select className="input" defaultValue="">
        <option value="" disabled>Service</option>{SERVICES.map((s) => <option key={s.slug}>{s.name}</option>)}
      </select>
      {sent ? <div className="ok">Thanks! This is a demo form, nothing was sent.</div> : <button className="btn btn-orange">Schedule free pickup</button>}
    </form>
  );
}

export function LeadForm({ kind }: { kind: "franchise" | "contact" }) {
  const [sent, setSent] = useState(false);
  return (
    <form className="card form" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
      <h3>{kind === "franchise" ? "Get franchise details" : "Get in touch"}</h3>
      <div className="two"><input className="input" placeholder="Full name" required /><input className="input" placeholder="Mobile number" inputMode="tel" required /></div>
      <div className="two"><input className="input" type="email" placeholder="Email" required />
        <select className="input" defaultValue=""><option value="" disabled>Select city</option>{CITIES.map((c) => <option key={c}>{c}</option>)}</select></div>
      <textarea className="input" placeholder={kind === "franchise" ? "Tell us about your plans" : "How can we help?"} />
      {sent ? <div className="ok">Thanks! This is a demo form, nothing was sent.</div> : <button className="btn btn-green">{kind === "franchise" ? "Request callback" : "Send message"}</button>}
    </form>
  );
}

export function Locator() {
  const [q, setQ] = useState("");
  const list = useMemo(() => CITIES.filter((c) => c.toLowerCase().includes(q.toLowerCase())), [q]);
  return (
    <div>
      <div className="search"><input className="input" placeholder="Search your city, e.g. Pune" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search city" /></div>
      {!q && <div className="chips"><span>Popular:</span>{TOP_CITIES.map((c) => <button key={c} className="chip" onClick={() => setQ(c)}>{c}</button>)}</div>}
      <p className="muted">{list.length} {list.length === 1 ? "city" : "cities"} found</p>
      <div className="cities">{list.slice(0, 240).map((c) => <Link key={c} href="/contact" className="city">{c}</Link>)}</div>
      {list.length > 240 && <p className="muted">Refine your search to see more cities.</p>}
    </div>
  );
}

export function CityPrice() {
  const [city, setCity] = useState("");
  return (
    <div className="card cityprice">
      <h3>Find your city&apos;s rates</h3>
      <select className="input" value={city} onChange={(e) => setCity(e.target.value)} aria-label="City"><option value="">Select your city</option>{CITIES.map((c) => <option key={c}>{c}</option>)}</select>
      {city && <div className="ok">The live rate card for <b>{city}</b> appears here. Chat with us on WhatsApp for today&apos;s prices.</div>}
    </div>
  );
}

export function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <div className="faq">
      {FAQS.map((f, i) => (
        <div key={f.q} className={open === i ? "qa on" : "qa"}>
          <button onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}>{f.q}<span>{open === i ? "−" : "+"}</span></button>
          {open === i && <p>{f.a}</p>}
        </div>
      ))}
    </div>
  );
}

export function Testimonials() {
  const [i, setI] = useState(0);
  const t = TESTIMONIALS[i];
  return (
    <div className="tm">
      <blockquote key={i} className="fade">{t.q}</blockquote>
      <p><b>{t.n}</b> · {t.r}</p>
      <div className="dots">{TESTIMONIALS.map((_, k) => <button key={k} aria-label={`Review ${k + 1}`} className={k === i ? "dot on" : "dot"} onClick={() => setI(k)} />)}</div>
    </div>
  );
}

export function Savings() {
  const [spend, setSpend] = useState(3000);
  const plan = spend >= 6000 ? TIERS[2] : spend >= 2500 ? TIERS[1] : TIERS[0];
  const save = Math.round((spend * plan.off) / 100);
  return (
    <div className="calc">
      <div>
        <label htmlFor="sp">Monthly dry cleaning &amp; steam ironing spend</label>
        <div className="big">₹{spend.toLocaleString("en-IN")}</div>
        <input id="sp" type="range" min={500} max={12000} step={250} value={spend} onChange={(e) => setSpend(+e.target.value)} />
        <div className="rng"><span>₹500</span><span>₹12,000</span></div>
      </div>
      <div className="res">
        <span>Best plan for you</span>
        <h3>{plan.name} · recharge ₹{plan.pay.toLocaleString("en-IN")}</h3>
        <div className="sv">You could save about <b>₹{save.toLocaleString("en-IN")}</b> a month</div>
        <small>Estimate at {plan.off}% off. Not applicable on laundry services.</small>
      </div>
    </div>
  );
}
