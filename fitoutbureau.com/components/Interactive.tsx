"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import Ico from "./Ico";
import { CATS, FAQ, GALLERY, PROJECT_TYPES, SECTORS, SERVICE_OPTS, SITE, type Cat } from "@/lib/data";
import { CountUp } from "./Motion";

/* Hero frame: cross-fading project stills with a drawing-sheet caption */
const HERO = [
  { src: "/img/idp.jpg", cap: "IDP Education and IELTS Testing, Dubai" },
  { src: "/img/c09.jpg", cap: "Executive lounge, commercial" },
  { src: "/img/c02.jpg", cap: "Executive office, commercial" },
  { src: "/img/c04.jpg", cap: "Reception, commercial" },
];
export function HeroFrame() {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => setI((v) => (v + 1) % HERO.length), 5200);
    return () => clearTimeout(t);
  }, [i]);
  return (
    <div className="hf">
      <div className="hf-img">
        {HERO.map((s, n) => (
          <div key={s.src} className={`hf-s ${n === i ? "on" : ""}`} aria-hidden={n !== i}>
            <Image src={s.src} alt={s.cap} fill sizes="(max-width:900px) 92vw, 640px" priority={n === 0} style={{ objectFit: "cover" }} />
          </div>
        ))}
        <i className="hf-c tl" /><i className="hf-c tr" /><i className="hf-c bl" /><i className="hf-c br" />
      </div>
      <div className="hf-cap">
        <span className="mono">Fig. {String(i + 1).padStart(2, "0")} / {String(HERO.length).padStart(2, "0")}</span>
        <b>{HERO[i].cap}</b>
        <div className="hf-dots">{HERO.map((s, n) => <button key={s.src} aria-label={`Show image ${n + 1}`} className={n === i ? "on" : ""} onClick={() => setI(n)} />)}</div>
      </div>
    </div>
  );
}

/* Sector index: big type list with an image that follows the active row */
export function SectorIndex() {
  const [a, setA] = useState(0);
  return (
    <div className="si">
      <ul className="si-l">
        {SECTORS.map((s, n) => (
          <li key={s.t} className={n === a ? "on" : ""} onMouseEnter={() => setA(n)} onFocus={() => setA(n)}>
            <Link href={s.cat === "Furniture" ? "/services/bespoke-furniture" : `/projects?c=${encodeURIComponent(s.cat)}`} onClick={() => setA(n)}>
              <span className="mono si-i">{String(n + 1).padStart(2, "0")}</span>
              <span className="si-t">{s.t}</span>
              <span className="si-n"><b><CountUp to={s.n} suffix="+" /></b> projects</span>
              <Ico name="arrow" size={26} />
              <em className="si-d">{s.d}</em>
            </Link>
          </li>
        ))}
      </ul>
      <div className="si-p" aria-hidden="true">
        {SECTORS.map((s, n) => <div key={s.t} className={n === a ? "on" : ""}><Image src={s.img} alt="" fill sizes="(max-width:900px) 92vw, 520px" style={{ objectFit: "cover" }} /></div>)}
        <span className="mono">{SECTORS[a].t}</span>
      </div>
    </div>
  );
}

/* Filterable portfolio with lightbox */
export function Portfolio({ limit }: { limit?: number }) {
  const [f, setF] = useState<"All" | Cat>("All");
  const [o, setO] = useState<number | null>(null);
  useEffect(() => {
    const c = new URLSearchParams(window.location.search).get("c");
    if (c && (CATS as string[]).includes(c)) setF(c as Cat);
  }, []);
  const list = GALLERY.filter((s) => f === "All" || s.cat === f).slice(0, limit);
  useEffect(() => {
    if (o === null) return;
    const k = (e: KeyboardEvent) => {
      if (e.key === "Escape") setO(null);
      if (e.key === "ArrowRight") setO((v) => (v! + 1) % list.length);
      if (e.key === "ArrowLeft") setO((v) => (v! + list.length - 1) % list.length);
    };
    window.addEventListener("keydown", k); document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", k); document.body.style.overflow = ""; };
  }, [o, list.length]);
  const cur = o !== null ? list[o] : null;
  return (
    <div>
      <div className="chips" role="tablist" aria-label="Filter projects">
        {(["All", ...CATS] as const).map((x) => (
          <button key={x} role="tab" aria-selected={f === x} className={f === x ? "on" : ""} onClick={() => setF(x)}>
            {x}<sup>{x === "All" ? GALLERY.length : GALLERY.filter((s) => s.cat === x).length}</sup>
          </button>
        ))}
      </div>
      <div className="pf">
        {list.map((s, n) => (
          <button key={s.src} className={`pf-i ${n % 7 === 0 ? "w" : ""}`} onClick={() => setO(n)} aria-label={`Open ${s.title || s.alt}`}>
            <Image src={s.src} alt={s.alt} fill sizes="(max-width:700px) 92vw, (max-width:1100px) 46vw, 33vw" style={{ objectFit: "cover" }} />
            <span className="pf-c"><small className="mono">{s.cat}</small>{s.title && <b>{s.title}{s.place ? `, ${s.place}` : ""}</b>}</span>
          </button>
        ))}
      </div>
      {cur && (
        <div className="lb" role="dialog" aria-modal="true" onClick={() => setO(null)}>
          <div className="lb-in"><Image src={cur.src} alt={cur.alt} fill sizes="100vw" style={{ objectFit: "contain" }} /></div>
          <div className="lb-cap mono">{String(o! + 1).padStart(2, "0")} / {String(list.length).padStart(2, "0")} · {cur.title ? `${cur.title}${cur.place ? ", " + cur.place : ""}` : cur.cat}</div>
          <button className="lb-x" aria-label="Close" onClick={() => setO(null)}><Ico name="x" size={24} /></button>
          <button className="lb-p" aria-label="Previous" onClick={(e) => { e.stopPropagation(); setO((o! + list.length - 1) % list.length); }}><Ico name="arrow" size={22} /></button>
          <button className="lb-n" aria-label="Next" onClick={(e) => { e.stopPropagation(); setO((o! + 1) % list.length); }}><Ico name="arrow" size={22} /></button>
        </div>
      )}
    </div>
  );
}

/* Brief builder + indicative timeline (ranges taken from the site's own FAQ) */
const TYPES: { t: string; icon: string }[] = [
  { t: "Office", icon: "building" }, { t: "Retail store", icon: "box" }, { t: "Villa or apartment", icon: "home" }, { t: "Restaurant or hotel", icon: "sofa" },
];
const SCOPE = ["Interior design", "3D visualisation", "Authority approvals", "Joinery", "MEP", "Bespoke furniture"];
export function Planner() {
  const [t, setT] = useState(0); const [big, setBig] = useState(false); const [sc, setSc] = useState<string[]>(["Interior design", "Authority approvals"]);
  const [name, setName] = useState(""); const [phone, setPhone] = useState("");
  const toggle = (x: string) => setSc((v) => (v.includes(x) ? v.filter((y) => y !== x) : [...v, x]));
  const large = big || t >= 2; /* villas and hospitality are the "larger" case in the FAQ */
  const range = large ? "3–6 months" : "4–8 weeks";
  const pct = large ? [38, 100] : [8, 34];
  const brief = `Project: ${TYPES[t].t} (${big ? "larger" : "compact"} scale)\nScope: ${sc.join(", ") || "To be discussed"}\nIndicative timeline: ${range}\n\nName: ${name}\nPhone: ${phone}`;
  const href = `mailto:${SITE.email}?subject=${encodeURIComponent("Fit-out enquiry: " + TYPES[t].t)}&body=${encodeURIComponent(brief)}`;
  return (
    <div className="pl">
      <div className="pl-in">
        <fieldset><legend className="mono">01 · Space</legend>
          <div className="opt4">{TYPES.map((x, n) => <button key={x.t} type="button" className={n === t ? "on" : ""} onClick={() => setT(n)}><Ico name={x.icon} size={22} />{x.t}</button>)}</div>
        </fieldset>
        <fieldset><legend className="mono">02 · Scale</legend>
          <div className="opt2">
            <button type="button" className={!big ? "on" : ""} onClick={() => setBig(false)}>Compact<small>A single unit, small floor</small></button>
            <button type="button" className={big ? "on" : ""} onClick={() => setBig(true)}>Large<small>Whole villa, full floor or multi-room</small></button>
          </div>
        </fieldset>
        <fieldset><legend className="mono">03 · Scope</legend>
          <div className="chips2">{SCOPE.map((x) => <button key={x} type="button" className={sc.includes(x) ? "on" : ""} aria-pressed={sc.includes(x)} onClick={() => toggle(x)}>{sc.includes(x) && <Ico name="check" size={15} stroke={2.6} />}{x}</button>)}</div>
        </fieldset>
      </div>
      <div className="pl-out">
        <span className="mono">Indicative timeline</span>
        <b className="pl-r">{range}</b>
        <div className="pl-bar"><i style={{ left: `${pct[0]}%`, width: `${pct[1] - pct[0] + (large ? 0 : 6)}%` }} /></div>
        <div className="pl-ax mono"><span>4 wks</span><span>3 mo</span><span>6 mo</span></div>
        <ul>{sc.map((x) => <li key={x}><Ico name="check" size={15} stroke={2.4} />{x}</li>)}</ul>
        <div className="pl-f">
          <input aria-label="Your name" placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} />
          <input aria-label="Your phone" placeholder="Phone" value={phone} onChange={(e) => setPhone(e.target.value)} />
        </div>
        <a className="btn btn-b" href={href}>Send this brief by email <Ico name="arrow" size={18} /></a>
        <em>Illustrative only. Ranges follow the guidance on the Fitout Bureau FAQ; your actual timeline depends on scope and size and is confirmed by the project manager.</em>
      </div>
    </div>
  );
}

export function Faq() {
  const [o, setO] = useState(0);
  return (
    <div className="faq">
      {FAQ.map(([q, a], i) => (
        <div key={q} className={i === o ? "on" : ""}>
          <button onClick={() => setO(i === o ? -1 : i)} aria-expanded={i === o}><span className="mono">{String(i + 1).padStart(2, "0")}</span>{q}<Ico name="plus" size={20} stroke={2.2} /></button>
          <div><p>{a}</p></div>
        </div>
      ))}
    </div>
  );
}

export function ContactForm() {
  const [f, setF] = useState({ name: "", phone: "", email: "", svc: SERVICE_OPTS[2], type: PROJECT_TYPES[0], loc: "", msg: "" }); const [sent, setSent] = useState(false);
  const set = (k: string, v: string) => setF((o) => ({ ...o, [k]: v }));
  const send = (e: React.FormEvent) => {
    e.preventDefault(); setSent(true);
    window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent("Free consultation: " + f.type + " / " + f.svc)}&body=${encodeURIComponent(`Service: ${f.svc}\nType of project: ${f.type}\nLocation: ${f.loc}\n\n${f.msg}\n\nName: ${f.name}\nPhone: ${f.phone}\nEmail: ${f.email}`)}`;
  };
  return (
    <form className="cf" onSubmit={send} id="enquire">
      <div className="two">
        <label className="fld">Name<input required value={f.name} onChange={(e) => set("name", e.target.value)} /></label>
        <label className="fld">Phone<input required value={f.phone} onChange={(e) => set("phone", e.target.value)} /></label>
      </div>
      <label className="fld">Email<input type="email" value={f.email} onChange={(e) => set("email", e.target.value)} /></label>
      <div className="two">
        <label className="fld">Service you&rsquo;re looking for<select value={f.svc} onChange={(e) => set("svc", e.target.value)}>{SERVICE_OPTS.map((x) => <option key={x}>{x}</option>)}</select></label>
        <label className="fld">Type of project<select value={f.type} onChange={(e) => set("type", e.target.value)}>{PROJECT_TYPES.map((x) => <option key={x}>{x}</option>)}</select></label>
      </div>
      <label className="fld">Location<input value={f.loc} onChange={(e) => set("loc", e.target.value)} placeholder="e.g. Business Bay, Dubai" /></label>
      <label className="fld">Message<textarea rows={4} value={f.msg} onChange={(e) => set("msg", e.target.value)} placeholder="Tell us about the space." /></label>
      <button className="btn btn-b" type="submit">Request a free consultation <Ico name="arrow" size={18} /></button>
      {sent && <p className="ok">Opening your email app with the details…</p>}
    </form>
  );
}

export function StickyBar() {
  return (
    <div className="sbar">
      <a href={`tel:${SITE.tel}`}><Ico name="phone" size={18} /> Call</a>
      <a href={SITE.wa} target="_blank" rel="noopener"><Ico name="chat" size={18} /> WhatsApp</a>
      <Link href="/contact#enquire"><Ico name="arrow" size={18} /> Consult</Link>
    </div>
  );
}
