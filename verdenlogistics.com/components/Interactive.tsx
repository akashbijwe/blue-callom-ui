"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import Ico from "./Ico";
import { Spot } from "./Modern";
import { DOTS } from "@/lib/dots";
import { HUB, REGIONS, REVIEWS, SERVICES, SITE, STEPS, STEP_IMGS, type Region } from "@/lib/data";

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

const arc = (to: [number, number]) => {
  const [x1, y1] = HUB, [x2, y2] = to;
  const d = Math.hypot(x2 - x1, y2 - y1);
  return `M${x1} ${y1} Q${(x1 + x2) / 2} ${Math.min(y1, y2) - d * 0.28} ${x2} ${y2}`;
};

/* ---------- Hero: crossfading shipment slider over a live route map ---------- */
const HERO = [
  { img: "/img/c-port-crane.jpg", t: "Global Automotive Shipping", s: "Buy and ship vehicles worldwide", href: "/services/global-automotive-shipping" },
  { img: "/img/c-plane.jpg", t: "Air Import & Export", s: "Time-critical cargo on major carriers", href: "/services/air-import-export" },
  { img: "/img/c-yard.jpg", t: "Freight Forwarding", s: "Air, sea and land, coordinated end to end", href: "/services/freight-forwarding" },
  { img: "/img/c-roro.jpg", t: "RoRo Shipping", s: "Roll-on/roll-off for vehicles in volume", href: "/services/roro-shipping" },
  { img: "/img/c-cargo.jpg", t: "Project Cargo", s: "Heavy and oversized consignments", href: "/services/project-cargo" },
];
export function HeroStage() {
  const [i, setI] = useState(0);
  const [hold, setHold] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (hold || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setTimeout(() => setI((v) => (v + 1) % HERO.length), 5200);
    return () => clearTimeout(id);
  }, [i, hold]);
  const move = (e: React.MouseEvent) => {
    const el = ref.current; if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--px", String((e.clientX - r.left) / r.width - 0.5));
    el.style.setProperty("--py", String((e.clientY - r.top) / r.height - 0.5));
  };
  return (
    <div className="hs" ref={ref} onMouseMove={move} onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)}>
      <div className="hs-card">
        {HERO.map((s, n) => (
          <div key={s.img} className={`hs-sl ${n === i ? "on" : ""}`} aria-hidden={n !== i}>
            <Image src={s.img} alt={s.t} fill sizes="(max-width:900px) 92vw, 640px" priority={n === 0} style={{ objectFit: "cover" }} />
          </div>
        ))}
        <div className="hs-shade" />
        <div className="hs-cap" key={i}><small>0{i + 1} / 0{HERO.length}</small><b>{HERO[i].t}</b><span>{HERO[i].s}</span><Link href={HERO[i].href} className="hs-go" aria-label={`Open ${HERO[i].t}`}><Ico name="arrow" size={18} /></Link></div>
        <div className="hs-bars">{HERO.map((s, n) => <button key={s.t} aria-label={s.t} className={n === i ? "on" : n < i ? "done" : ""} onClick={() => setI(n)}><i style={n === i && !hold ? { animationDuration: "5.2s" } : undefined} /></button>)}</div>
      </div>
      <div className="hs-chip c1"><span><Ico name="globe" size={18} /></span><div><b>130+</b><small>countries shipped to</small></div></div>
      <div className="hs-chip c2"><span><Ico name="car" size={18} /></span><div><b>5,000+</b><small>vehicles shipped</small></div></div>
      <div className="hs-car"><Image src="/img/special-vehicle-3.png" alt="Porsche prepared for export" width={347} height={323} /></div>
    </div>
  );
}

export function WorldDots({ className = "" }: { className?: string }) {
  return <svg className={className} viewBox="0 0 1307 738" aria-hidden="true" preserveAspectRatio="xMidYMid meet"><path d={DOTS} fill="none" stroke="currentColor" strokeWidth="3.6" strokeLinecap="round" /></svg>;
}

export function HeroMap() {
  return (
    <svg className="hm" viewBox="0 0 1307 738" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
      <path d={DOTS} fill="none" stroke="rgba(120,190,205,.22)" strokeWidth="3.4" strokeLinecap="round" />
      {REGIONS.map((r, n) => <path key={r.id} d={arc(r.to)} pathLength={1} className="hm-a" style={{ animationDelay: `${n * 0.5}s` }} />)}
      <circle cx={HUB[0]} cy={HUB[1]} r="5" fill="#14c8d6" />
      <circle cx={HUB[0]} cy={HUB[1]} r="5" className="pulse" />
    </svg>
  );
}

/* ---------- Services explorer ---------- */
export function ServiceExplorer() {
  const [a, setA] = useState(0);
  const s = SERVICES[a];
  return (
    <div className="sx">
      <div className="sx-list" role="tablist" aria-label="Services">
        {SERVICES.map((x, n) => (
          <button key={x.slug} role="tab" aria-selected={n === a} className={n === a ? "on" : ""} onClick={() => setA(n)} onMouseEnter={() => setA(n)}>
            <span className="sx-i"><Ico name={x.icon} size={22} /></span>
            <span><b>{x.name}</b><small>{x.short}</small></span>
            <Ico name="arrow" size={18} />
          </button>
        ))}
      </div>
      <div className="sx-panel" key={s.slug}>
        <div className="sx-img">
          <Image src={s.img} alt={s.name} fill sizes="(max-width:900px) 92vw, 560px" style={{ objectFit: "cover", objectPosition: s.pos || "center" }} />
          <span className="sx-badge"><Ico name={s.icon} size={20} /> {s.name}</span>
        </div>
        <div className="sx-body">
          <h3>{s.lead}</h3>
          <ul>{s.points.slice(0, 3).map(([t, d]) => <li key={t}><Ico name="check" size={18} /><span><b>{t}.</b> {d}</span></li>)}</ul>
          <Link className="btn btn-t" href={`/services/${s.slug}`}>Explore {s.name} <Ico name="arrow" size={18} /></Link>
        </div>
      </div>
    </div>
  );
}

/* ---------- Network map ---------- */
export function NetworkMap() {
  const [id, setId] = useState(REGIONS[0].id);
  const [auto, setAuto] = useState(true);
  useEffect(() => {
    if (!auto || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setId((cur) => REGIONS[(REGIONS.findIndex((r) => r.id === cur) + 1) % REGIONS.length].id), 4200);
    return () => clearInterval(t);
  }, [auto]);
  const r: Region = REGIONS.find((x) => x.id === id)!;
  const pick = (x: string) => { setAuto(false); setId(x); };
  return (
    <div className="nm">
      <div className="nm-map">
        <svg viewBox="0 0 1307 738" role="img" aria-label="Shipping routes from Dubai to six regions">
          <path d={DOTS} fill="none" stroke="rgba(150,200,215,.3)" strokeWidth="3.6" strokeLinecap="round" />
          {REGIONS.map((x) => <path key={x.id} d={arc(x.to)} fill="none" stroke="rgba(20,200,214,.18)" strokeWidth="1.5" strokeDasharray="3 6" />)}
          <path key={r.id} d={arc(r.to)} pathLength={1} className="nm-a" />
          <circle r="6" fill="#fff" key={`d${r.id}`}><animateMotion dur="2.6s" repeatCount="indefinite" path={arc(r.to)} /></circle>
          {REGIONS.map((x) => (
            <g key={x.id} className={`nm-p ${x.id === id ? "on" : ""}`} onClick={() => pick(x.id)} tabIndex={0} role="button" aria-label={x.name} onKeyDown={(e) => { if (e.key === "Enter") pick(x.id); }}>
              <circle cx={x.to[0]} cy={x.to[1]} r="22" fill="transparent" />
              <circle cx={x.to[0]} cy={x.to[1]} r="7" />
              <text x={x.to[0]} y={x.to[1] - 18} textAnchor="middle" className="nm-lbl">{x.name}</text>
            </g>
          ))}
          <circle cx={HUB[0]} cy={HUB[1]} r="9" fill="#ffa53b" />
          <circle cx={HUB[0]} cy={HUB[1]} r="9" className="pulse amber" />
          <text x={HUB[0] + 16} y={HUB[1] + 30} className="nm-hub">Dubai · Jebel Ali</text>
        </svg>
      </div>
      <div className="nm-side">
        <div className="nm-tabs">{REGIONS.map((x) => <button key={x.id} className={x.id === id ? "on" : ""} onClick={() => pick(x.id)}>{x.name}</button>)}</div>
        <div className="nm-card" key={r.id}>
          <div className="nm-ph"><Image src={r.img} alt={r.title} fill sizes="(max-width:900px) 92vw, 420px" style={{ objectFit: "cover" }} /></div>
          <h3>{r.title}</h3>
          <p>{r.copy}</p>
          <Link href={`/regions#${r.id}`} className="lnk">Region details <Ico name="arrow" size={16} /></Link>
        </div>
      </div>
    </div>
  );
}

/* ---------- Quote builder ---------- */
const KINDS: [string, string][] = [["Car shipping", "car"], ["Motorbike shipping", "bike"], ["Boat & yacht shipping", "boat"], ["Others", "box"]];
export function QuoteBuilder({ compact = false }: { compact?: boolean }) {
  const [step, setStep] = useState(0);
  const [f, setF] = useState({ kind: "", vehicle: "", from: "", to: "", date: "", name: "", phone: "", email: "", service: SERVICES[0].name, note: "" });
  const [sent, setSent] = useState(false);
  const set = (k: string, v: string) => setF((o) => ({ ...o, [k]: v }));
  const ok = [!!f.kind, true, !!f.from && !!f.to, true, !!f.name && (!!f.phone || !!f.email)][step];
  const send = () => {
    const body = `What are you shipping: ${f.kind}\nVehicle details: ${f.vehicle || "-"}\nMoving from: ${f.from}\nMoving to: ${f.to}\nMoving date: ${f.date || "-"}\nService: ${f.service}\n\nName: ${f.name}\nMobile: ${f.phone || "-"}\nEmail: ${f.email || "-"}\n\n${f.note}`;
    window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(`Quote request: ${f.kind} ${f.from} to ${f.to}`)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };
  const labels = ["What are you shipping?", "Vehicle details", "Where to and from?", "When are you moving?", "Contact details"];
  if (sent) return <div className={`qb ${compact ? "cp" : ""}`}><div className="qb-done"><span><Ico name="check" size={34} stroke={2.4} /></span><h3>Your email is ready.</h3><p>Your mail app opened with the request filled in. Send it and the Verden team will revert as soon as possible.</p><button className="btn btn-o" onClick={() => { setSent(false); setStep(0); }}>Start another</button></div></div>;
  return (
    <div className={`qb ${compact ? "cp" : ""}`}>
      <div className="qb-top"><span>Step {step + 1} of 5</span><div className="qb-bar"><i style={{ width: `${((step + 1) / 5) * 100}%` }} /></div></div>
      <h3 className="qb-q" key={step}>{labels[step]}</h3>
      <div className="qb-b" key={`b${step}`}>
        {step === 0 && <div className="qb-opts">{KINDS.map(([k, ic]) => <button key={k} className={f.kind === k ? "on" : ""} onClick={() => { set("kind", k); setStep(1); }}><span><Ico name={ic} size={26} /></span>{k}</button>)}</div>}
        {step === 1 && <label className="fld">Make, model and year<input value={f.vehicle} onChange={(e) => set("vehicle", e.target.value)} placeholder="e.g. 2022 Porsche Panamera" /></label>}
        {step === 2 && <div className="two"><label className="fld">Moving from<input value={f.from} onChange={(e) => set("from", e.target.value)} placeholder="City or country" /></label><label className="fld">Moving to<input value={f.to} onChange={(e) => set("to", e.target.value)} placeholder="City or country" /></label></div>}
        {step === 3 && <label className="fld">Preferred moving date<input type="date" value={f.date} onChange={(e) => set("date", e.target.value)} /></label>}
        {step === 4 && <>
          <div className="two"><label className="fld">Name<input value={f.name} onChange={(e) => set("name", e.target.value)} /></label><label className="fld">Mobile number<input value={f.phone} onChange={(e) => set("phone", e.target.value)} inputMode="tel" /></label></div>
          <div className="two"><label className="fld">Email<input type="email" value={f.email} onChange={(e) => set("email", e.target.value)} /></label><label className="fld">Service<select value={f.service} onChange={(e) => set("service", e.target.value)}>{SERVICES.map((s) => <option key={s.slug}>{s.name}</option>)}</select></label></div>
        </>}
      </div>
      <div className="qb-nav">
        <button className="btn btn-o sm" disabled={step === 0} onClick={() => setStep(step - 1)}>Back</button>
        {step < 4 ? <button className="btn btn-t" disabled={!ok} onClick={() => setStep(step + 1)}>Next <Ico name="arrow" size={18} /></button> : <button className="btn btn-t" disabled={!ok} onClick={send}>Request my quote <Ico name="arrow" size={18} /></button>}
      </div>
    </div>
  );
}

/* ---------- Process (sticky visual) ---------- */
export function Process() {
  const ref = useRef<HTMLOListElement>(null);
  const [p, setP] = useState(0);
  useEffect(() => {
    let raf = 0;
    const f = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => {
      const el = ref.current; if (!el) return;
      const r = el.getBoundingClientRect(); const vh = window.innerHeight;
      setP(Math.max(0, Math.min(1, (vh * 0.55 - r.top) / r.height)));
    }); };
    f(); window.addEventListener("scroll", f, { passive: true }); window.addEventListener("resize", f);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("scroll", f); window.removeEventListener("resize", f); };
  }, []);
  const act = Math.min(STEPS.length - 1, Math.floor(p * STEPS.length));
  return (
    <div className="pr">
      <ol ref={ref} className="ss">
        <span className="ss-line"><i style={{ height: `${p * 100}%` }} /></span>
        {STEPS.map((s, i) => (
          <li key={s.t} className={i <= act ? "on" : ""}><span className="ss-n">0{i + 1}</span><div><h4>{s.t}</h4><p>{s.d}</p></div></li>
        ))}
      </ol>
      <div className="pr-vis"><div className="pr-card">
        {STEP_IMGS.map((im, n) => <div key={im} className={`pr-im ${n === act ? "on" : ""}`}><Image src={im} alt="" fill sizes="(max-width:900px) 92vw, 480px" style={{ objectFit: "cover" }} /></div>)}
        <div className="pr-tag"><small>Step 0{act + 1}</small><b>{STEPS[act].t}</b></div>
      </div></div>
    </div>
  );
}

/* ---------- Reviews ---------- */
export function Reviews() {
  const [i, setI] = useState(0); const [hold, setHold] = useState(false);
  useEffect(() => { if (hold) return; const t = setTimeout(() => setI((v) => (v + 1) % REVIEWS.length), 8000); return () => clearTimeout(t); }, [i, hold]);
  return (
    <div className="rvw" onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)}>
      <div className="rvw-stage">
        {REVIEWS.map((r, n) => (
          <figure key={r.n} className={n === i ? "on" : ""} aria-hidden={n !== i}>
            <div className="stars" aria-label="5 out of 5 stars">★★★★★</div>
            <blockquote>“{r.t}”</blockquote>
            <figcaption><span>{r.n[0]}</span><b>{r.n}</b></figcaption>
          </figure>
        ))}
      </div>
      <div className="rvw-nav">
        <button aria-label="Previous review" onClick={() => setI((i + REVIEWS.length - 1) % REVIEWS.length)}><Ico name="arrow" size={18} /></button>
        {REVIEWS.map((r, n) => <i key={r.n} className={n === i ? "on" : ""} onClick={() => setI(n)} />)}
        <button aria-label="Next review" onClick={() => setI((i + 1) % REVIEWS.length)}><Ico name="arrow" size={18} /></button>
      </div>
    </div>
  );
}

/* ---------- Contact form ---------- */
export function ContactForm() {
  const [f, setF] = useState({ name: "", phone: "", email: "", service: SERVICES[0].name, msg: "" });
  const set = (k: string, v: string) => setF((o) => ({ ...o, [k]: v }));
  const [sent, setSent] = useState(false);
  const go = (e: React.FormEvent) => {
    e.preventDefault();
    window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(`Enquiry: ${f.service}`)}&body=${encodeURIComponent(`Name: ${f.name}\nMobile: ${f.phone}\nEmail: ${f.email}\nService: ${f.service}\n\n${f.msg}`)}`;
    setSent(true);
  };
  return (
    <form className="cf" onSubmit={go}>
      <div className="two"><label className="fld">Name<input required value={f.name} onChange={(e) => set("name", e.target.value)} /></label><label className="fld">Mobile number<input value={f.phone} onChange={(e) => set("phone", e.target.value)} inputMode="tel" /></label></div>
      <div className="two"><label className="fld">Email<input required type="email" value={f.email} onChange={(e) => set("email", e.target.value)} /></label><label className="fld">Service<select value={f.service} onChange={(e) => set("service", e.target.value)}>{SERVICES.map((s) => <option key={s.slug}>{s.name}</option>)}</select></label></div>
      <label className="fld">How can we help you?<textarea rows={5} value={f.msg} onChange={(e) => set("msg", e.target.value)} /></label>
      <button className="btn btn-t" type="submit">Send enquiry <Ico name="arrow" size={18} /></button>
      {sent && <p className="ok">Your mail app opened with the enquiry filled in. Send it and we will revert as soon as possible.</p>}
    </form>
  );
}

export function VehicleCard({ img, t, s, i }: { img: string; t: string; s: string; i: number }) {
  return (
    <Spot className={`vc vc${i % 2}`} tilt>
      <Image src={img} alt={`${t} prepared for shipping`} fill sizes="260px" style={{ objectFit: "cover" }} />
      <div className="vc-i"><b>{t}</b><span>{s}</span></div>
    </Spot>
  );
}
