"use client";
import { useState } from "react";
import { CITIES } from "@/lib/data";

export function LeadForm({ kind }: { kind: "franchise" | "contact" }) {
  const [sent, setSent] = useState(false);
  return (
    <form className="form" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
      <h3>{kind === "franchise" ? "Submit application for UClean franchise" : "Get in touch"}</h3>
      <div className="row">
        <div className="field"><label>Name</label><input className="input" placeholder="Your full name" required /></div>
        <div className="field"><label>Business email</label><input className="input" type="email" placeholder="you@company.com" required /></div>
      </div>
      <div className="row">
        <div className="field"><label>Phone</label><input className="input" placeholder="+91" /></div>
        <div className="field"><label>City</label>
          <select className="input" defaultValue=""><option value="" disabled>Select city</option>{CITIES.map((c) => <option key={c}>{c}</option>)}</select></div>
      </div>
      <div className="field"><label>{kind === "franchise" ? "Tell us about your plans" : "Comment"}</label><textarea className="input" placeholder="How can we help?" /></div>
      {sent ? <div className="ok">Thanks! This is a demo form — nothing was sent.</div> : <button className="btn btn-primary">{kind === "franchise" ? "Submit Application" : "Send message"}</button>}
    </form>
  );
}

export function CityPicker() {
  const [city, setCity] = useState("");
  return (
    <div>
      <div className="select-row">
        <select className="input" value={city} onChange={(e) => setCity(e.target.value)}>
          <option value="">Select your city</option>{CITIES.map((c) => <option key={c}>{c}</option>)}
        </select>
      </div>
      {city && (
        <div className="ok fade" style={{ marginTop: 16 }}>
          Per-kilo and per-garment rates for <b>{city}</b> are shown here in the live product. Message us on WhatsApp for today&apos;s price list.
        </div>
      )}
    </div>
  );
}
