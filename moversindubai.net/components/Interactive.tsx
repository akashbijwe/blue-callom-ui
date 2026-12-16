"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { BIZ, FAQ, MOVE_TYPES, SERVICES, waLink } from "@/lib/data";
import Ico from "./Ico";

/* ---------- Move planner (illustrative) ---------- */
const EXTRAS = [
  { id: "pack", l: "Full packing", n: "Packing with proper materials" },
  { id: "dis", l: "Dismantle and reassemble", n: "Beds, wardrobes and furniture" },
  { id: "permit", l: "Building permit help", n: "Move permit, lift booking, parking" },
  { id: "fragile", l: "Fragile / art items", n: "Separate padded truck sections" },
  { id: "storage", l: "Storage between homes", n: "Monitored short or long-term" },
  { id: "urgent", l: "Same-day / urgent", n: "Subject to crew availability" },
];

export function Planner() {
  const [type, setType] = useState("1br");
  const [ex, setEx] = useState<string[]>(["pack"]);
  const t = MOVE_TYPES.find((m) => m.id === type)!;
  const tog = (id: string) => setEx((e) => (e.includes(id) ? e.filter((x) => x !== id) : [...e, id]));
  const msg = `Hi Movers in Dubai, I would like a fixed quote. Move type: ${t.label}. Extras: ${ex.length ? EXTRAS.filter((e) => ex.includes(e.id)).map((e) => e.l).join(", ") : "none"}.`;
  const custom = t.range === "Custom quote";
  return (
    <div className="plan">
      <div className="plan-l">
        <div className="lab">01 / What are you moving?</div>
        <div className="chips">
          {MOVE_TYPES.map((m) => (
            <button key={m.id} className={`chip ${type === m.id ? "on" : ""}`} onClick={() => setType(m.id)}>{m.label}</button>
          ))}
        </div>
        <div className="lab" style={{ marginTop: 26 }}>02 / Add what you need</div>
        <div className="xtras">
          {EXTRAS.map((e) => (
            <button key={e.id} className={`xt ${ex.includes(e.id) ? "on" : ""}`} onClick={() => tog(e.id)} aria-pressed={ex.includes(e.id)}>
              <span className="xt-box"><Ico name="check" size={14} stroke={3} /></span>
              <span><b>{e.l}</b><small>{e.n}</small></span>
            </button>
          ))}
        </div>
      </div>
      <div className="plan-r">
        <div className="ticket">
          <div className="ticket-h"><span>MOVE TICKET</span><span className="stamp">Illustrative only</span></div>
          <div className="ticket-t">{t.label}</div>
          <div className="ticket-p" key={type}>{t.range}</div>
          <div className="ticket-s">{custom ? "Priced per site visit or photos" : "Published market range, not a guaranteed quote"}</div>
          <dl>
            <div><dt>Typically includes</dt><dd>{t.incl}</dd></div>
            <div><dt>Time on the day</dt><dd>{t.time}</dd></div>
            <div><dt>Extras chosen</dt><dd>{ex.length ? ex.length : "None"}</dd></div>
          </dl>
          <p className="ticket-n">Ranges are indicative market ranges shown by Movers in Dubai. Extras change the final figure, so your fixed quote on WhatsApp is the only number that counts: what is quoted is what you pay.</p>
          <a className="btn btn-or btn-block" href={waLink(msg)} target="_blank" rel="noopener">Get my fixed quote on WhatsApp <Ico name="arrow" size={16} /></a>
        </div>
      </div>
    </div>
  );
}

/* ---------- Best day to move ---------- */
const DAYS = [
  { d: "Mon", r: 2, n: "Fine. Book a few days ahead." },
  { d: "Tue", r: 3, n: "One of the best days: cheaper and more slots." },
  { d: "Wed", r: 3, n: "One of the best days: cheaper and more slots." },
  { d: "Thu", r: 3, n: "One of the best days: cheaper and more slots." },
  { d: "Fri", r: 1, n: "Avoid for commercial areas like DIFC and Downtown: parking and loading bays are harder to manage." },
  { d: "Sat", r: 2, n: "Weekends cost more than Tuesday to Thursday." },
  { d: "Sun", r: 2, n: "Weekends cost more than Tuesday to Thursday." },
];
export function DayPicker() {
  const [day, setDay] = useState(2);
  const [dom, setDom] = useState(15);
  const peak = dom >= 26;
  const verdict = useMemo(() => {
    const base = DAYS[day].r;
    if (peak) return { k: "Peak", c: "bad", t: "Last five days of the month are when most tenant leases end. Demand peaks, prices go up and building lifts get booked solid." };
    if (base === 3) return { k: "Sweet spot", c: "good", t: "Mid-month slots are almost always more available and cheaper." };
    if (base === 1) return { k: "Tricky", c: "mid", t: DAYS[day].n };
    return { k: "Good", c: "mid", t: "Aim for early morning, before 9am, in buildings with lift restrictions." };
  }, [day, peak]);
  return (
    <div className="dayp">
      <div className="lab">Pick a weekday</div>
      <div className="dayrow">
        {DAYS.map((x, i) => (
          <button key={x.d} onClick={() => setDay(i)} className={`dy ${day === i ? "on" : ""} r${x.r}`}>
            <b>{x.d}</b><i style={{ height: `${x.r * 30}%` }} />
          </button>
        ))}
      </div>
      <div className="lab" style={{ marginTop: 22 }}>Day of month: <b>{dom}</b></div>
      <input type="range" min={1} max={31} value={dom} onChange={(e) => setDom(+e.target.value)} className="rng" aria-label="Day of month" />
      <div className="rng-s"><span>1</span><span>mid-month</span><span className="pk">26 to 31 peak</span></div>
      <div className={`verdict ${verdict.c}`}><span>{verdict.k}</span><p>{verdict.t}</p></div>
      <small className="src">Timing guidance published by Movers in Dubai. Ramadan: morning moves before Iftar go smoothest.</small>
    </div>
  );
}

/* ---------- FAQ ---------- */
export function Faq() {
  const [o, setO] = useState(0);
  return (
    <div className="faq">
      {FAQ.map((f, i) => (
        <div key={f.q} className={`fq ${o === i ? "open" : ""}`}>
          <button onClick={() => setO(o === i ? -1 : i)} aria-expanded={o === i}><span className="fq-n">Q{i + 1}</span><span>{f.q}</span><Ico name="plus" size={22} /></button>
          <div className="fq-a"><div><p>{f.a}</p></div></div>
        </div>
      ))}
    </div>
  );
}

/* ---------- Services filter ---------- */
export function ServiceFilter() {
  const tags = ["All", "Home", "Business", "Specialist", "Add-on"];
  const [tag, setTag] = useState("All");
  const list = SERVICES.filter((s) => tag === "All" || s.tag === tag);
  return (
    <div>
      <div className="chips" style={{ marginBottom: 28 }}>{tags.map((t) => <button key={t} className={`chip ${tag === t ? "on" : ""}`} onClick={() => setTag(t)}>{t}{t === "All" ? ` (${SERVICES.length})` : ""}</button>)}</div>
      <div className="svc-grid">
        {list.map((s, i) => (
          <Link key={s.slug} href={`/services/${s.slug}`} className="svc" style={{ animationDelay: `${i * 40}ms` }}>
            <div className="svc-img"><Image src={`/img/${s.img}.jpg`} alt={s.title} fill sizes="(max-width:700px) 100vw, 33vw" /><span className="svc-tag">{s.tag}</span></div>
            <div className="svc-b"><h3>{s.title}</h3><p>{s.short}</p><span className="svc-go">Details <Ico name="arrow" size={15} /></span></div>
          </Link>
        ))}
      </div>
    </div>
  );
}

/* ---------- Quote form (WhatsApp / mailto) ---------- */
export function QuoteForm({ compact = false }: { compact?: boolean }) {
  const [f, setF] = useState({ name: "", phone: "", from: "", to: "", date: "", type: "1 bedroom apartment", note: "" });
  const set = (k: string, v: string) => setF((s) => ({ ...s, [k]: v }));
  const text = `Hi Movers in Dubai, I need a moving quote.\nName: ${f.name}\nPhone: ${f.phone}\nMoving from: ${f.from}\nMoving to: ${f.to}\nDate: ${f.date}\nMove type: ${f.type}${f.note ? `\nNotes: ${f.note}` : ""}`;
  const mail = `mailto:${BIZ.email}?subject=${encodeURIComponent("Moving quote request")}&body=${encodeURIComponent(text)}`;
  return (
    <form className={`qf ${compact ? "compact" : ""}`} onSubmit={(e) => { e.preventDefault(); window.open(waLink(text), "_blank", "noopener"); }}>
      <div className="qf-h"><span>Get a fixed quote</span><small>Free. No advance payment.</small></div>
      <div className="qf-g">
        <label>Name<input value={f.name} onChange={(e) => set("name", e.target.value)} required autoComplete="name" /></label>
        <label>Phone<input value={f.phone} onChange={(e) => set("phone", e.target.value)} type="tel" autoComplete="tel" /></label>
        <label>Moving from<input value={f.from} onChange={(e) => set("from", e.target.value)} placeholder="e.g. Dubai Marina" required /></label>
        <label>Moving to<input value={f.to} onChange={(e) => set("to", e.target.value)} placeholder="e.g. JVC" required /></label>
        <label>Expected moving date<input type="date" value={f.date} onChange={(e) => set("date", e.target.value)} /></label>
        <label>Move type
          <select value={f.type} onChange={(e) => set("type", e.target.value)}>
            {MOVE_TYPES.map((m) => <option key={m.id}>{m.label}</option>)}
          </select>
        </label>
        {!compact && <label className="full">Anything we should know?<textarea rows={3} value={f.note} onChange={(e) => set("note", e.target.value)} placeholder="Building names, piano, lift restrictions…" /></label>}
      </div>
      <div className="qf-a">
        <button className="btn btn-or" type="submit"><Ico name="chat" size={17} /> Send on WhatsApp</button>
        <a className="btn btn-line" href={mail}><Ico name="mail" size={17} /> Email instead</a>
      </div>
    </form>
  );
}

/* ---------- Sticky mobile bar ---------- */
export function MobileBar() {
  return (
    <div className="mbar">
      <a href={`tel:${BIZ.tel}`}><Ico name="phone" size={18} /> Call</a>
      <a className="wa" href={waLink()} target="_blank" rel="noopener"><Ico name="chat" size={18} /> WhatsApp quote</a>
    </div>
  );
}
