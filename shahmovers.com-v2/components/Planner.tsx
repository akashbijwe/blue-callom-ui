"use client";
import { useState } from "react";
import { ADDONS, MOVES, SITE } from "@/lib/data";

/* Build your move: picks fill the summary plate, the request opens the mail app with the same details. */
export default function Planner({ idp = "pl" }: { idp?: string }) {
  const [type, setType] = useState(1);
  const [add, setAdd] = useState<string[]>(["Packing"]);
  const [f, setF] = useState({ name: "", phone: "", date: "", from: "", to: "" });
  const set = (k: string, v: string) => setF((o) => ({ ...o, [k]: v }));
  const toggle = (a: string) => setAdd((s) => (s.includes(a) ? s.filter((x) => x !== a) : [...s, a]));
  const summary = `Move type: ${MOVES[type]}\nServices: ${add.length ? add.join(", ") : "Moving only"}\nMoving from: ${f.from || "-"}\nMoving to: ${f.to || "-"}\nPreferred date: ${f.date || "-"}\n\nName: ${f.name || "-"}\nPhone: ${f.phone || "-"}`;
  const send = () => { window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(`Moving quote: ${MOVES[type]}`)}&body=${encodeURIComponent(summary)}`; };
  return (
    <div className="plan">
      <div className="plate plan__form">
        <fieldset className="fieldset">
          <legend>1. What are you moving?</legend>
          <div className="seg">
            {MOVES.map((m, i) => (
              <span key={m}><input type="radio" name={`${idp}-type`} id={`${idp}-t${i}`} checked={i === type} onChange={() => setType(i)} /><label htmlFor={`${idp}-t${i}`}>{m}</label></span>
            ))}
          </div>
        </fieldset>
        <fieldset className="fieldset">
          <legend>2. What do you need help with?</legend>
          <div className="seg">
            {ADDONS.map((a, i) => (
              <span key={a}><input type="checkbox" id={`${idp}-a${i}`} checked={add.includes(a)} onChange={() => toggle(a)} /><label htmlFor={`${idp}-a${i}`}>{a}</label></span>
            ))}
          </div>
        </fieldset>
        <fieldset className="fieldset">
          <legend>3. Where and when?</legend>
          <div className="two">
            <label className="fld">Moving from<input value={f.from} onChange={(e) => set("from", e.target.value)} placeholder="Area, e.g. Dubai Marina" autoComplete="off" /></label>
            <label className="fld">Moving to<input value={f.to} onChange={(e) => set("to", e.target.value)} placeholder="Area or emirate" autoComplete="off" /></label>
            <label className="fld">Preferred date<input type="date" value={f.date} onChange={(e) => set("date", e.target.value)} /></label>
            <label className="fld">Phone<input type="tel" inputMode="tel" autoComplete="tel" value={f.phone} onChange={(e) => set("phone", e.target.value)} /></label>
          </div>
          <label className="fld">Your name<input autoComplete="name" value={f.name} onChange={(e) => set("name", e.target.value)} /></label>
        </fieldset>
      </div>
      <div className="plate plate--ink plan__sum" aria-live="polite">
        <h3>Your move</h3>
        <ul className="sum">
          <li>{MOVES[type]}</li>
          {add.map((a) => <li key={a}>{a}</li>)}
          {!add.length && <li>Moving only</li>}
        </ul>
        <p className="note">We confirm the details and come back with a quote.</p>
        <button type="button" className="btn btn--primary" onClick={send}>Request my quote</button>
        <a className="btn btn--secondary" href={SITE.wa} target="_blank" rel="noopener">Chat on WhatsApp</a>
      </div>
    </div>
  );
}
