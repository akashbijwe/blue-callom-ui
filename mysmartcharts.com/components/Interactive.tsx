"use client";
import { useEffect, useState } from "react";
import { EMAIL, MAIL, ROLES } from "@/lib/data";
import Ico from "./Ico";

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

export function RoleTabs() {
  const [a, setA] = useState(0);
  const r = ROLES[a];
  return (
    <div className="roles">
      <div className="roles-l" role="tablist">{ROLES.map((x, n) => <button key={x.k} role="tab" aria-selected={n === a} className={n === a ? "on" : ""} onClick={() => setA(n)}>{x.k}</button>)}</div>
      <div className="roles-r" key={r.k}><h3>For {r.k.toLowerCase()}</h3><p>{r.d}</p><ul>{r.pts.map((p) => <li key={p}><Ico name="check" size={16} stroke={2.4} /> {p}</li>)}</ul></div>
    </div>
  );
}

export function ContactForm() {
  const [f, setF] = useState({ name: "", org: "", email: "", role: "Physician", msg: "" });
  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setF({ ...f, [k]: e.target.value });
  const href = MAIL(`Discovery call request - ${f.org || f.name}`.trim(), `Name: ${f.name}\nOrganization: ${f.org}\nEmail: ${f.email}\nRole: ${f.role}\n\n${f.msg}`);
  return (
    <form className="form" onSubmit={(e) => { e.preventDefault(); window.location.href = href; }}>
      <div className="two"><label>Name<input required value={f.name} onChange={set("name")} /></label><label>Organization<input value={f.org} onChange={set("org")} /></label></div>
      <div className="two"><label>Work email<input type="email" required value={f.email} onChange={set("email")} /></label>
        <label>Your role<select value={f.role} onChange={set("role")}><option>Physician</option><option>Therapist</option><option>Case manager</option><option>Administrator</option><option>Other</option></select></label></div>
      <label>What would you like to see?<textarea rows={4} value={f.msg} onChange={set("msg")} /></label>
      <button className="btn btn-p" type="submit">Book a discovery call <Ico name="arrow" size={18} /></button>
      <small>Opens your email app addressed to {EMAIL}. Please don&apos;t include patient information.</small>
    </form>
  );
}
