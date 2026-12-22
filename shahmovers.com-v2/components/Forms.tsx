"use client";
import Image from "next/image";
import { useState } from "react";
import { MATERIALS, SITE } from "@/lib/data";

export function MaterialsPicker() {
  const [q, setQ] = useState<Record<string, number>>({});
  const set = (n: string, d: number) => setQ((o) => { const v = Math.max(0, (o[n] || 0) + d); const c = { ...o }; if (v) c[n] = v; else delete c[n]; return c; });
  const items = Object.entries(q);
  const total = items.reduce((s, [, v]) => s + v, 0);
  const send = () => { window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent("Packing materials request")}&body=${encodeURIComponent(`I would like to request:\n\n${items.map(([n, v]) => `${v} x ${n}`).join("\n")}\n\nDelivery area / date:\n`)}`; };
  return (
    <div className="mt">
      <ul className="mt__grid">
        {MATERIALS.map((m) => (
          <li key={m.n} className="mt__item">
            <figure className="photo"><Image src={m.img} alt={m.n} fill sizes="(max-width: 60rem) 92vw, 40vw" style={{ objectPosition: "35% 60%" }} /></figure>
            <h3>{m.n}</h3>
            <p>{m.d}</p>
            {q[m.n] ? (
              <div className="mt__q">
                <button type="button" className="btn btn--secondary btn--sm" aria-label={`Remove one ${m.n}`} onClick={() => set(m.n, -1)}>−</button>
                <b>{q[m.n]}</b>
                <button type="button" className="btn btn--secondary btn--sm" aria-label={`Add one ${m.n}`} onClick={() => set(m.n, 1)}>+</button>
              </div>
            ) : (
              <div><button type="button" className="btn btn--secondary btn--sm" onClick={() => set(m.n, 1)}>Add to list</button></div>
            )}
          </li>
        ))}
      </ul>
      <aside className="plate plate--ink mt__list" aria-live="polite">
        <h3>Your list ({total})</h3>
        {items.length ? <ul>{items.map(([n, v]) => <li key={n}><span>{n}</span><b>×{v}</b></li>)}</ul> : <p className="note">Add what you need. We confirm availability and arrange delivery ahead of your move.</p>}
        <button type="button" className="btn btn--primary" disabled={!items.length} onClick={send}>Request these materials</button>
      </aside>
    </div>
  );
}

export function ContactForm() {
  const [f, setF] = useState({ name: "", phone: "", email: "", service: "House move", msg: "" });
  const set = (k: string, v: string) => setF((o) => ({ ...o, [k]: v }));
  const [sent, setSent] = useState(false);
  const go = (e: React.FormEvent) => { e.preventDefault(); window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(`Enquiry: ${f.service}`)}&body=${encodeURIComponent(`Name: ${f.name}\nPhone: ${f.phone}\nEmail: ${f.email}\nService: ${f.service}\n\n${f.msg}`)}`; setSent(true); };
  return (
    <form className="cf" onSubmit={go}>
      <div className="two">
        <label className="fld">Name<input required autoComplete="name" value={f.name} onChange={(e) => set("name", e.target.value)} /></label>
        <label className="fld">Phone<input type="tel" autoComplete="tel" value={f.phone} onChange={(e) => set("phone", e.target.value)} inputMode="tel" /></label>
        <label className="fld">Email<input required type="email" autoComplete="email" value={f.email} onChange={(e) => set("email", e.target.value)} /></label>
        <label className="fld">Service type<select value={f.service} onChange={(e) => set("service", e.target.value)}><option>House move</option><option>Office move</option><option>Purchase of packing materials</option><option>Others</option></select></label>
      </div>
      <label className="fld">Message<textarea rows={5} value={f.msg} onChange={(e) => set("msg", e.target.value)} /></label>
      <div><button className="btn btn--primary" type="submit">Send enquiry</button></div>
      {sent && <p className="ok" role="status">Your mail app opened with the enquiry filled in. Send it and we will revert.</p>}
    </form>
  );
}
