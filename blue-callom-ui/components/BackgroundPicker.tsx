"use client";
import { useEffect, useRef, useState } from "react";
import { Check, Settings } from "./Icons";

export const BACKGROUNDS = [
  { id: "corporate", name: "Corporate" },
  { id: "slate", name: "Slate" },
  { id: "indigo", name: "Indigo" },
  { id: "emerald", name: "Emerald" },
  { id: "sand", name: "Sand" },
];
const KEY = "bc-bg";

function apply(id: string) {
  document.documentElement.style.setProperty("--bg-img", `url(/backgrounds/${id}.jpg)`);
}

export default function BackgroundPicker() {
  const [open, setOpen] = useState(false);
  const [sel, setSel] = useState("corporate");
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const saved = localStorage.getItem(KEY);
    if (saved && BACKGROUNDS.some((b) => b.id === saved)) setSel(saved); // eslint-disable-line react-hooks/set-state-in-effect
  }, []);
  useEffect(() => {
    const close = (e: MouseEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false); };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  const choose = (id: string) => { setSel(id); apply(id); localStorage.setItem(KEY, id); };

  return (
    <div className="bgpick" ref={ref}>
      <button className="gear glass" onClick={() => setOpen(!open)} aria-label="Change background" aria-expanded={open}><Settings /></button>
      {open && (
        <div className="glass bgpick-panel fade-in" role="dialog" aria-label="Choose background">
          <div className="bgpick-title">Background</div>
          <div className="bgpick-grid">
            {BACKGROUNDS.map((b) => (
              <button key={b.id} className={sel === b.id ? "on" : ""} onClick={() => choose(b.id)} aria-label={b.name}>
                <span style={{ backgroundImage: `url(/backgrounds/${b.id}.jpg)` }}>{sel === b.id && <i><Check /></i>}</span>
                <em>{b.name}</em>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
