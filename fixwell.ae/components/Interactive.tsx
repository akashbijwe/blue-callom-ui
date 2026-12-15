"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import Ico from "./Ico";
import { BOOK, FAQ, PROJECTS, REVIEWS, SERVICES, SITE, STEPS } from "@/lib/data";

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

/* Quick booking: mailto or WhatsApp */
export function BookCard({ id }: { id?: string }) {
  const [f, setF] = useState({ svc: BOOK[0], name: "", phone: "", note: "" });
  const set = (k: string, v: string) => setF((o) => ({ ...o, [k]: v }));
  const text = `Service: ${f.svc}\nName: ${f.name || "-"}\nPhone: ${f.phone || "-"}\nDetails: ${f.note || "-"}`;
  return (
    <form className="book" id={id} onSubmit={(e) => { e.preventDefault(); window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent("Service request: " + f.svc)}&body=${encodeURIComponent(text)}`; }}>
      <h3>Book a technician</h3><p>Tell us what you need and we’ll call you back.</p>
      <div className="chips">{BOOK.slice(0, 8).map((x) => <button type="button" key={x} className={f.svc === x ? "on" : ""} onClick={() => set("svc", x)}>{x}</button>)}</div>
      <label className="fld">Other services<select value={f.svc} onChange={(e) => set("svc", e.target.value)}>{BOOK.map((x) => <option key={x}>{x}</option>)}</select></label>
      <div className="two"><label className="fld">Name<input value={f.name} onChange={(e) => set("name", e.target.value)} /></label><label className="fld">Phone<input required value={f.phone} onChange={(e) => set("phone", e.target.value)} /></label></div>
      <label className="fld">Details<textarea rows={2} value={f.note} onChange={(e) => set("note", e.target.value)} placeholder="Area, size, what needs fixing…" /></label>
      <div className="two"><button className="btn btn-m" type="submit">Send by email</button><a className="btn btn-wa" href={`${SITE.wa}?text=${encodeURIComponent(text)}`} target="_blank" rel="noopener">WhatsApp</a></div>
    </form>
  );
}

/* Service grid with inline expand */
export function ServiceGrid() {
  const [open, setOpen] = useState<string | null>(null);
  return (
    <div className="svg">
      {SERVICES.map((s) => (
        <div key={s.id} className={`sv ${open === s.id ? "on" : ""}`} id={s.id}>
          <button onClick={() => setOpen(open === s.id ? null : s.id)} aria-expanded={open === s.id}>
            <span className="sv-i"><Ico name={s.ic} size={26} /></span><b>{s.name}</b><i><Ico name="plus" size={18} stroke={2.6} /></i>
          </button>
          <div className="sv-d"><div>
            {s.img && <div className="sv-ph"><Image src={s.img} alt={s.name} fill sizes="320px" style={{ objectFit: "cover" }} /></div>}
            <p>{s.text}</p>
            {s.subs && <ul>{s.subs.map((x) => <li key={x}>{x}</li>)}</ul>}
            <a className="sv-l" href={`${SITE.wa}?text=${encodeURIComponent("Hi Fixwell, I need: " + s.name)}`} target="_blank" rel="noopener">Enquire on WhatsApp <Ico name="arrow" size={16} /></a>
          </div></div>
        </div>))}
    </div>
  );
}

export function Projects({ limit }: { limit?: number }) {
  const cats = ["All", ...Array.from(new Set(PROJECTS.map((p) => p.cat)))]; const [c, setC] = useState("All");
  const list = PROJECTS.filter((p) => c === "All" || p.cat === c).slice(0, limit);
  return (
    <div>
      <div className="chips fl">{cats.map((x) => <button key={x} className={c === x ? "on" : ""} onClick={() => setC(x)}>{x}</button>)}</div>
      <div className="pg">{list.map((p) => (
        <figure key={p.id}><Image src={p.img} alt={p.t} fill sizes="(max-width:700px) 92vw, 380px" style={{ objectFit: "cover" }} /><figcaption><small>{p.cat}</small><b>{p.t}</b></figcaption></figure>))}
      </div>
    </div>
  );
}

export function Process() {
  const [a, setA] = useState(0); const [hold, setHold] = useState(false);
  useEffect(() => { if (hold || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return; const t = setTimeout(() => setA((v) => (v + 1) % STEPS.length), 3400); return () => clearTimeout(t); }, [a, hold]);
  return (
    <div className="pr" onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)}>
      <div className="pr-line"><i style={{ width: `${(a / (STEPS.length - 1)) * 100}%` }} /></div>
      <div className="pr-g">{STEPS.map((s, i) => (
        <button key={s.t} className={`pr-s ${i === a ? "on" : i < a ? "done" : ""}`} onClick={() => setA(i)}>
          <span>{i < a ? <Ico name="check" size={20} stroke={3} /> : i + 1}</span><b>{s.t}</b><p>{s.d}</p>
        </button>))}
      </div>
    </div>
  );
}

export function Reviews() {
  const [i, setI] = useState(0); const [hold, setHold] = useState(false);
  useEffect(() => { if (hold) return; const t = setTimeout(() => setI((v) => (v + 1) % REVIEWS.length), 8000); return () => clearTimeout(t); }, [i, hold]);
  return (
    <div className="rvw" onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)}>
      <div className="rvw-stage">{REVIEWS.map((r, n) => (
        <figure key={r.n} className={n === i ? "on" : ""} aria-hidden={n !== i}>
          <div className="stars" aria-label="5 out of 5 stars">★★★★★</div>
          <blockquote>“{r.t}”</blockquote>
          <figcaption><span>{r.n[0]}</span><div><b>{r.n}</b><small>Google review · {r.d}</small></div></figcaption>
        </figure>))}
      </div>
      <div className="rvw-nav">
        <button aria-label="Previous review" onClick={() => setI((i + REVIEWS.length - 1) % REVIEWS.length)}><Ico name="arrow" size={18} /></button>
        {REVIEWS.map((r, n) => <i key={r.n} className={n === i ? "on" : ""} onClick={() => setI(n)} />)}
        <button aria-label="Next review" onClick={() => setI((i + 1) % REVIEWS.length)}><Ico name="arrow" size={18} /></button>
      </div>
    </div>
  );
}

export function Faq() {
  const [o, setO] = useState(0);
  return <div className="faq">{FAQ.map(([q, a], i) => (
    <div key={q} className={i === o ? "on" : ""}><button onClick={() => setO(i === o ? -1 : i)} aria-expanded={i === o}>{q}<Ico name="plus" size={20} stroke={2.6} /></button><div><p>{a}</p></div></div>))}</div>;
}

export function ContactForm() {
  const [f, setF] = useState({ name: "", phone: "", email: "", svc: BOOK[0], msg: "" }); const [sent, setSent] = useState(false);
  const set = (k: string, v: string) => setF((o) => ({ ...o, [k]: v }));
  const send = (e: React.FormEvent) => { e.preventDefault(); setSent(true); window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent("Enquiry: " + f.svc)}&body=${encodeURIComponent(`Service: ${f.svc}\n${f.msg}\n\nName: ${f.name}\nPhone: ${f.phone}\nEmail: ${f.email}`)}`; };
  return (
    <form className="cf" onSubmit={send}>
      <div className="two"><label className="fld">Name<input required value={f.name} onChange={(e) => set("name", e.target.value)} /></label><label className="fld">Phone<input required value={f.phone} onChange={(e) => set("phone", e.target.value)} /></label></div>
      <label className="fld">Email<input type="email" value={f.email} onChange={(e) => set("email", e.target.value)} /></label>
      <label className="fld">Service<select value={f.svc} onChange={(e) => set("svc", e.target.value)}>{BOOK.map((x) => <option key={x}>{x}</option>)}</select></label>
      <label className="fld">Message<textarea rows={4} value={f.msg} onChange={(e) => set("msg", e.target.value)} placeholder="Tell us what you need." /></label>
      <button className="btn btn-m" type="submit">Send enquiry <Ico name="arrow" size={18} /></button>
      {sent && <p className="ok">Opening your email app with the details…</p>}
    </form>
  );
}
