"use client";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import Ico from "./Ico";
import { SITE, SERVICES, aed, rateTxt, waFor, waLink } from "@/lib/data";
import { LISTINGS, type Listing } from "@/lib/listings";


export function MobileBar() {
  return (
    <div className="mbar" role="navigation" aria-label="Quick contact">
      <a href={`tel:${SITE.tel}`}><Ico name="phone" size={18} /> Call</a>
      <a className="wa" href={waLink(SITE.wa, "Hello, I would like to speak to a RedRock property advisor.")} target="_blank" rel="noopener"><Ico name="chat" size={18} /> WhatsApp</a>
    </div>
  );
}

/* Hero search: rent/sale + area -> /properties */
export function HeroFinder() {
  const r = useRouter();
  const [mode, setMode] = useState<"rent" | "sale">("rent");
  const [area, setArea] = useState("");
  const areas = useMemo(() => Array.from(new Set(LISTINGS.filter((l) => l.mode === mode).map((l) => l.area.split(",")[0]))).sort(), [mode]);
  return (
    <form className="hf" onSubmit={(e) => { e.preventDefault(); r.push(`/properties?mode=${mode}${area ? `&area=${encodeURIComponent(area)}` : ""}`); }}>
      <div className="seg" role="tablist" aria-label="Rent or sale">
        {(["rent", "sale"] as const).map((m) => <button key={m} type="button" role="tab" aria-selected={mode === m} className={mode === m ? "on" : ""} onClick={() => { setMode(m); setArea(""); }}>{m === "rent" ? "For rent" : "For sale"}</button>)}
      </div>
      <label><span>Location</span>
        <select value={area} onChange={(e) => setArea(e.target.value)}>
          <option value="">All locations</option>
          {areas.map((a) => <option key={a} value={a}>{a}</option>)}
        </select>
      </label>
      <button className="btn btn-r" type="submit">Search listings <Ico name="arrow" size={18} /></button>
    </form>
  );
}

/* Rotating featured listing ticket in the hero */
export function HeroTicket() {
  const picks = useMemo(() => ["FA-28000-DIC", "AQ-3251-12", "RZ-6183-JA", "AQ-4788-D"].map((r) => LISTINGS.find((l) => l.ref === r)!), []);
  const [i, setI] = useState(0);
  useEffect(() => { const t = setInterval(() => setI((x) => (x + 1) % picks.length), 4800); return () => clearInterval(t); }, [picks.length]);
  const l = picks[i];
  return (
    <div className="ticket">
      <div className="tk-head"><span>FEATURED LISTING</span><span>{String(i + 1).padStart(2, "0")} / {String(picks.length).padStart(2, "0")}</span></div>
      <Link href={`/properties/${l.slug}`} className="tk-img" key={l.ref}>
        <Image src={l.img} alt={l.title} fill sizes="(max-width:900px) 90vw, 440px" priority={i === 0} />
        <span className="tk-tag">{l.mode === "rent" ? "FOR RENT" : "FOR SALE"}</span>
      </Link>
      <div className="tk-body">
        <h3>{l.title}</h3>
        <div className="tk-row">
          <div><small>AREA</small><b>{aed(l.sqft)}<i> sqft</i></b></div>
          <div><small>{l.mode === "rent" ? "RATE / YEAR" : "RATE"}</small><b><i>AED </i>{rateTxt(l)}<i> /sqft</i></b></div>
        </div>
        <div className="tk-loc"><Ico name="pin" size={14} /> {l.area}</div>
      </div>
      <div className="tk-dots">{picks.map((p, k) => <button key={p.ref} aria-label={`Show ${p.title}`} className={k === i ? "on" : ""} onClick={() => setI(k)} />)}</div>
    </div>
  );
}

export function ListingCard({ l }: { l: Listing }) {
  return (
    <article className="lc">
      <Link href={`/properties/${l.slug}`} className="lc-img">
        <Image src={l.img} alt={l.title} fill sizes="(max-width:700px) 92vw, (max-width:1100px) 46vw, 380px" />
        <span className={`lc-tag ${l.mode}`}>{l.mode === "rent" ? "For rent" : "For sale"}</span>
        <span className="lc-type">{l.type}</span>
      </Link>
      <div className="lc-body">
        <div className="lc-ref">{l.ref}</div>
        <h3><Link href={`/properties/${l.slug}`}>{l.title}</Link></h3>
        <div className="lc-loc"><Ico name="pin" size={14} /> {l.area}</div>
        <dl className="lc-spec">
          <div><dt>Size</dt><dd>{aed(l.sqft)} <i>sqft</i></dd></div>
          <div><dt>{l.mode === "rent" ? "Rate / yr" : "Rate"}</dt><dd><i>AED</i> {rateTxt(l)}<i>/sqft</i></dd></div>
        </dl>
        <div className="lc-foot">
          <span>{l.total ? `${l.mode === "rent" ? "AED" : "Asking AED"} ${aed(l.total)}${l.mode === "rent" ? " / yr" : ""}` : ""}</span>
          <div className="lc-act">
            <a href={`tel:${l.tel}`} aria-label={`Call about ${l.title}`}><Ico name="phone" size={16} /></a>
            <a href={`mailto:${l.mail}`} aria-label={`Email about ${l.title}`}><Ico name="mail" size={16} /></a>
            <a href={waFor(l)} target="_blank" rel="noopener" aria-label={`WhatsApp about ${l.title}`}><Ico name="chat" size={16} /></a>
          </div>
        </div>
      </div>
    </article>
  );
}

const SIZES: [string, number, number][] = [["Any size", 0, Infinity], ["Under 1,000 sqft", 0, 1000], ["1,000 to 5,000", 1000, 5000], ["5,000 to 20,000", 5000, 20000], ["20,000+ sqft", 20000, Infinity]];

export function Finder({ initialMode = "rent", initialArea = "", limit }: { initialMode?: "rent" | "sale"; initialArea?: string; limit?: number }) {
  const [mode, setMode] = useState<"rent" | "sale">(initialMode);
  const [area, setArea] = useState(initialArea);
  const [size, setSize] = useState(0);
  const [sort, setSort] = useState("rec");
  const inMode = LISTINGS.filter((l) => l.mode === mode);
  const areas = useMemo(() => {
    const m = new Map<string, number>();
    inMode.forEach((l) => { const a = l.area.split(",")[0]; m.set(a, (m.get(a) || 0) + 1); });
    return Array.from(m.entries());
  }, [inMode]);
  const [lo, hi] = [SIZES[size][1], SIZES[size][2]];
  let rows = inMode.filter((l) => (!area || l.area.startsWith(area)) && l.sqft >= lo && l.sqft < hi);
  if (sort === "size-a") rows = [...rows].sort((a, b) => a.sqft - b.sqft);
  if (sort === "size-d") rows = [...rows].sort((a, b) => b.sqft - a.sqft);
  if (sort === "rate-a") rows = [...rows].sort((a, b) => a.rate - b.rate);
  const shown = limit ? rows.slice(0, limit) : rows;
  return (
    <div className="finder">
      <div className="fbar">
        <div className="seg big" role="tablist" aria-label="Rent or sale">
          {(["rent", "sale"] as const).map((m) => <button key={m} role="tab" aria-selected={mode === m} className={mode === m ? "on" : ""} onClick={() => { setMode(m); setArea(""); }}>{m === "rent" ? "For rent" : "For sale"} <em>{LISTINGS.filter((l) => l.mode === m).length}</em></button>)}
        </div>
        <div className="fsel">
          <label><span>Size</span><select value={size} onChange={(e) => setSize(+e.target.value)}>{SIZES.map((s, i) => <option key={s[0]} value={i}>{s[0]}</option>)}</select></label>
          <label><span>Sort</span><select value={sort} onChange={(e) => setSort(e.target.value)}><option value="rec">Featured</option><option value="size-a">Size: small to large</option><option value="size-d">Size: large to small</option><option value="rate-a">Rate: low to high</option></select></label>
        </div>
      </div>
      <div className="chips" role="group" aria-label="Location">
        <button className={!area ? "on" : ""} onClick={() => setArea("")}>All <em>{inMode.length}</em></button>
        {areas.map(([a, n]) => <button key={a} className={area === a ? "on" : ""} onClick={() => setArea(a)}>{a} <em>{n}</em></button>)}
      </div>
      <div className="lgrid" key={`${mode}${area}${size}${sort}`}>
        {shown.map((l, i) => <div className="lw" key={l.ref} style={{ animationDelay: `${i * 55}ms` }}><ListingCard l={l} /></div>)}
      </div>
      {limit && rows.length > limit && <div className="more"><Link className="btn btn-k" href={`/properties?mode=${mode}${area ? `&area=${encodeURIComponent(area)}` : ""}`}>View all {rows.length} {mode === "rent" ? "rentals" : "sale listings"} <Ico name="arrow" size={18} /></Link></div>}
      {!rows.length && <p className="none">No listings match these filters. <button onClick={() => { setArea(""); setSize(0); }}>Reset filters</button> or <Link href="/contact#enquire">tell an advisor what you need</Link>.</p>}
    </div>
  );
}

/* Illustrative estimator based on listed rates */
export function Estimator() {
  const [mode, setMode] = useState<"rent" | "sale">("rent");
  const areas = useMemo(() => {
    const m = new Map<string, number[]>();
    LISTINGS.filter((l) => l.mode === mode).forEach((l) => { const a = l.area.split(",")[0]; m.set(a, [...(m.get(a) || []), l.rate]); });
    return Array.from(m.entries()).map(([a, r]) => ({ a, avg: r.reduce((x, y) => x + y, 0) / r.length, n: r.length }));
  }, [mode]);
  const [area, setArea] = useState("Al Quoz");
  const [sqft, setSqft] = useState(5000);
  const cur = areas.find((x) => x.a === area) ?? areas[0];
  const est = Math.round(cur.avg * sqft);
  const wa = waLink(SITE.wa, `Hello, I am looking for about ${aed(sqft)} sqft in ${cur.a} (${mode}). Kindly assist!`);
  return (
    <div className="est">
      <div className="est-l">
        <div className="seg" role="tablist" aria-label="Rent or sale">
          {(["rent", "sale"] as const).map((m) => <button key={m} role="tab" aria-selected={mode === m} className={mode === m ? "on" : ""} onClick={() => { setMode(m); setArea(""); }}>{m === "rent" ? "Rent" : "Buy"}</button>)}
        </div>
        <label className="ef"><span>Location</span>
          <select value={cur.a} onChange={(e) => setArea(e.target.value)}>{areas.map((x) => <option key={x.a} value={x.a}>{x.a} ({x.n} listed)</option>)}</select>
        </label>
        <label className="ef"><span>Space needed</span><b>{aed(sqft)} sqft</b>
          <input type="range" min={400} max={50000} step={100} value={sqft} onChange={(e) => setSqft(+e.target.value)} aria-label="Space needed in square feet" />
        </label>
        <p className="est-note">Illustrative only. Based on the average listed AED per sqft across RedRock&apos;s current {mode === "rent" ? "rental" : "sale"} listings in {cur.a}. Real figures depend on the unit, power, condition and terms.</p>
      </div>
      <div className="est-r">
        <small>{mode === "rent" ? "ESTIMATED ANNUAL RENT" : "ESTIMATED PRICE"}</small>
        <div className="est-n"><i>AED</i> {aed(est)}</div>
        <div className="est-m">{aed(sqft)} sqft × AED {cur.avg.toFixed(0)} /sqft{mode === "rent" ? " / year" : ""}</div>
        <a className="btn btn-w" href={wa} target="_blank" rel="noopener">Get a real quote on WhatsApp <Ico name="arrow" size={18} /></a>
      </div>
    </div>
  );
}

const WANT = ["Rent a warehouse", "Buy a warehouse", "Self storage", "Office", "Showroom or shop", "Labour camp", "Commercial plot", "List my property", "Head lease my compound", ...SERVICES.filter((s) => s.group === "property" && s.slug !== "head-lease").map((s) => s.name)];

export function ContactForm({ preset = "" }: { preset?: string }) {
  const [f, setF] = useState({ name: "", phone: "", email: "", want: preset || WANT[0], msg: "" });
  const set = (k: string, v: string) => setF({ ...f, [k]: v });
  const body = `Name: ${f.name}\nPhone: ${f.phone}\nEmail: ${f.email}\nInterested in: ${f.want}\n\n${f.msg}`;
  return (
    <form className="cf" onSubmit={(e) => { e.preventDefault(); window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent("Enquiry: " + f.want)}&body=${encodeURIComponent(body)}`; }}>
      <label><span>Full name</span><input required value={f.name} onChange={(e) => set("name", e.target.value)} autoComplete="name" /></label>
      <label><span>Contact number</span><input required type="tel" value={f.phone} onChange={(e) => set("phone", e.target.value)} autoComplete="tel" /></label>
      <label className="full"><span>Email address</span><input required type="email" value={f.email} onChange={(e) => set("email", e.target.value)} autoComplete="email" /></label>
      <label className="full"><span>I am interested in</span><select value={f.want} onChange={(e) => set("want", e.target.value)}>{WANT.map((w) => <option key={w}>{w}</option>)}</select></label>
      <label className="full"><span>Message</span><textarea rows={4} value={f.msg} onChange={(e) => set("msg", e.target.value)} placeholder="Size, location, timeline..." /></label>
      <div className="full cf-act">
        <button className="btn btn-r" type="submit">Send by email <Ico name="arrow" size={18} /></button>
        <a className="btn btn-o" href={waLink(SITE.wa, `Hello, I am interested in: ${f.want}. ${f.msg}`)} target="_blank" rel="noopener"><Ico name="chat" size={18} /> WhatsApp</a>
      </div>
      <p className="full cf-note">Opens your email app addressed to {SITE.email}. Nothing is stored on this demo site.</p>
    </form>
  );
}

