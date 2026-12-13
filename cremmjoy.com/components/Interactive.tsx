"use client";
import { useEffect, useState } from "react";
import { COMPARE, FAQS, MAIL, PATENTS, PRODUCTS } from "@/lib/data";
import Icon from "./Icon";
import { CountUp } from "./Motion";

export function Swirl({ c, c2 }: { c: string; c2: string }) {
  return (
    <svg viewBox="0 0 200 260" className="swirl" style={{ ["--c" as string]: c, ["--c2" as string]: c2 }} aria-hidden="true">
      <defs><linearGradient id="cone" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#e8b66b" /><stop offset="1" stopColor="#c98b3f" /></linearGradient></defs>
      <path d="M52 132h96l-48 118z" fill="url(#cone)" />
      <path d="M62 150l76 0M72 172l56 0M82 194l36 0M70 138l30 100M100 134l0 112M130 138l-30 100" stroke="#a96f2c" strokeWidth="2" opacity=".5" />
      <g className="sw-body">
        <ellipse cx="100" cy="124" rx="62" ry="22" fill="var(--c2)" />
        <ellipse cx="100" cy="104" rx="52" ry="20" fill="var(--c)" />
        <ellipse cx="100" cy="84" rx="40" ry="17" fill="var(--c2)" />
        <ellipse cx="100" cy="66" rx="28" ry="14" fill="var(--c)" />
        <path d="M100 30c10 8 8 20-2 26 8 0 14 3 14 8H88c0-5 6-8 12-8-8-6-6-18 0-26z" fill="var(--c2)" />
        <ellipse cx="82" cy="100" rx="14" ry="4" fill="#fff" opacity=".35" />
      </g>
    </svg>
  );
}

export function ProductTabs() {
  const [a, setA] = useState(0); const p = PRODUCTS[a];
  return (
    <div className="ptabs">
      <div className="ptab-list">{PRODUCTS.map((x, i) => <button key={x.k} className={i === a ? "on" : ""} onClick={() => setA(i)} onMouseEnter={() => setA(i)}><i style={{ background: x.c2 }} />{x.k}</button>)}</div>
      <div className="ptab-panel" style={{ background: `radial-gradient(circle at 70% 30%, ${p.c}, #fff 70%)` }}>
        <div><span className="chip">Switch in minutes</span><h3>{p.k}</h3><p>{p.d}</p><ul className="ticks"><li><Icon name="check" size={18} />No disassembly</li><li><Icon name="check" size={18} />No cleaning of the product path</li><li><Icon name="check" size={18} />Sealed, disposable packaging</li></ul></div>
        <Swirl key={p.k} c={p.c} c2={p.c2} />
      </div>
    </div>
  );
}

export function CompareToggle() {
  const [m, setM] = useState<"old" | "neu">("neu");
  const rows = COMPARE[m];
  return (
    <div className="cmpbox">
      <div className="seg"><button className={m === "old" ? "on" : ""} onClick={() => setM("old")}>Conventional machine</button><button className={m === "neu" ? "on" : ""} onClick={() => setM("neu")}>Cremmjoy</button></div>
      <ul className="cmp-list" key={m}>{rows.map((t) => <li key={t} className={m === "neu" ? "good" : "bad"}><i>{m === "neu" ? "✓" : "✕"}</i>{t}</li>)}</ul>
    </div>
  );
}

export function RoiCalc() {
  const [n, setN] = useState(3);
  const yr = n * 10000;
  return (
    <div className="roi">
      <div>
        <span className="eyebrow">Savings estimator</span><h3>What could cleaning be costing you?</h3>
        <p className="roi-sub">Cremmjoy states that conventional machines can cost operators $10,000 or more per machine each year in labour, supplies, wasted product and lost sales.</p>
        <label className="roi-l">Machines in your operation <b>{n}</b></label>
        <input type="range" min={1} max={25} value={n} onChange={(e) => setN(+e.target.value)} aria-label="Number of machines" />
        <div className="rng"><span>1</span><span>25</span></div>
      </div>
      <div className="roi-out">
        <small>Estimated cleaning-related cost per year</small>
        <div className="big">${yr.toLocaleString("en-US")}<span>+</span></div>
        <div className="bar"><i style={{ width: `${(n / 25) * 100}%` }} /></div>
        <p>Over five years: <b>${(yr * 5).toLocaleString("en-US")}+</b></p>
        <a className="btn btn-white" href={`/contact?i=machine&n=${n}`}>Talk to us about {n} machine{n > 1 ? "s" : ""} <Icon name="arrow" size={18} /></a>
        <small>Estimate based on Cremmjoy&apos;s published figure. Actual costs vary by operation.</small>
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

export function PatentGrid() {
  const regions = ["All", ...Array.from(new Set(PATENTS.map((p) => p.r)))];
  const [r, setR] = useState("All");
  const list = PATENTS.filter((p) => r === "All" || p.r === r);
  return (
    <div>
      <div className="pstats"><div><b>{PATENTS.length}</b><span>Patents listed</span></div><div><b>{regions.length - 1}</b><span>Jurisdictions</span></div><div><b>+</b><span>More patents pending</span></div></div>
      <div className="fcats">{regions.map((x) => <button key={x} className={x === r ? "on" : ""} onClick={() => setR(x)}>{x === "All" ? "All regions" : x}</button>)}</div>
      <div className="pgrid">{list.map((p, i) => (
        <article key={p.num} className="pat" data-r={p.r} style={{ animationDelay: `${i * 60}ms` }}>
          <b className="pat-wm" aria-hidden="true">{p.r}</b>
          <div className="pat-top"><span className="pat-r"><Icon name="globe" size={15} />{p.reg}</span><span className="pat-ic"><Icon name="award" size={22} /></span></div>
          <h4>{p.t}</h4>
          <div className="pat-foot"><small>{p.k}</small><code>{p.num}</code></div>
        </article>
      ))}</div>
      <p className="muted" style={{ textAlign: "center", marginTop: 26 }}>Additional US and international patents pending. Federally and internationally registered trademark No. 8346010.</p>
    </div>
  );
}

const TYPES: Record<string, string> = { machine: "I want a Cremmjoy machine", distributor: "Distributor / manufacturer's agent", general: "General question" };

export function EnquiryForm({ initial = "machine", distributor = false }: { initial?: string; distributor?: boolean }) {
  const [f, setF] = useState({ type: distributor ? "distributor" : initial, name: "", company: "", email: "", phone: "", msg: "" });
  useEffect(() => {
    const q = new URLSearchParams(window.location.search); const i = q.get("i"); const n = q.get("n");
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (i && TYPES[i]) setF((o) => ({ ...o, type: i, msg: n ? `We operate ${n} machines and would like to learn more.` : o.msg }));
  }, []);
  const u = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => setF({ ...f, [k]: e.target.value });
  const send = (e: React.FormEvent) => { e.preventDefault(); window.location.href = MAIL(`Cremmjoy enquiry: ${TYPES[f.type]}`, `Name: ${f.name}\nCompany: ${f.company}\nPhone: ${f.phone}\nEmail: ${f.email}\nInterest: ${TYPES[f.type]}\n\n${f.msg}`); };
  return (
    <form className="cform" onSubmit={send}>
      {!distributor && <select value={f.type} onChange={u("type")} aria-label="I am interested in">{Object.entries(TYPES).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select>}
      <div className="two"><input required placeholder="Full name" value={f.name} onChange={u("name")} /><input placeholder="Company" value={f.company} onChange={u("company")} /></div>
      <div className="two"><input required type="email" placeholder="Email" value={f.email} onChange={u("email")} /><input placeholder="Mobile phone" inputMode="tel" value={f.phone} onChange={u("phone")} /></div>
      <textarea rows={4} placeholder={distributor ? "Tell us about your territory and customers" : "How can we help?"} value={f.msg} onChange={u("msg")} />
      <button className="btn btn-primary" type="submit">Send enquiry <Icon name="arrow" size={18} /></button>
      <small className="muted">This opens your email app with the message ready to send to info@cremmjoy.com.</small>
    </form>
  );
}

export function StatBlock() {
  return (
    <div className="sgrid">
      <div className="st"><b>$<CountUp to={10000} suffix="+" /></b><span>Yearly cleaning cost per conventional machine</span></div>
      <div className="st"><b><CountUp to={180} /></b><span>Year-old freezing process, replaced</span></div>
      <div className="st"><b><CountUp to={6} /></b><span>Patents listed across US, EU, China and Japan</span></div>
      <div className="st"><b><CountUp to={0} /></b><span>Disassembly required</span></div>
    </div>
  );
}

export function DragCompare() {
  const [v, setV] = useState(55);
  return (
    <div className="dc">
      <div className="dc-new">
        <span className="dc-tag">Cremmjoy</span>
        <h3>Pour. Freeze. Serve.</h3>
        <ul>{COMPARE.neu.slice(0, 4).map((t) => <li key={t}><Icon name="check" size={18} />{t}</li>)}</ul>
      </div>
      <div className="dc-old" style={{ clipPath: `inset(0 ${100 - v}% 0 0)` }}>
        <span className="dc-tag">Conventional</span>
        <h3>Disassemble. Clean. Sanitise. Repeat.</h3>
        <ul>{COMPARE.old.slice(0, 4).map((t) => <li key={t}><i>✕</i>{t}</li>)}</ul>
      </div>
      <div className="dc-handle" style={{ left: `${v}%` }}><span><Icon name="arrow" size={16} /></span></div>
      <input className="dc-range" type="range" min={8} max={92} value={v} onChange={(e) => setV(+e.target.value)} aria-label="Drag to compare conventional machines with Cremmjoy" />
    </div>
  );
}
