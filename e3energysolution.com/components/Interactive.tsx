"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { COMPARE, EMAIL, MAIL } from "@/lib/data";

/* ---------- Pipe-in-pipe pull demo ---------- */
export function PullDemo() {
  const [p, setP] = useState(0);            // 0..100
  const [dia, setDia] = useState(12);       // inches, 3..20
  const [play, setPlay] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const seen = useRef(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting && !seen.current) { seen.current = true; if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPlay(true); } }, { threshold: 0.4 });
    io.observe(el); return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!play) return;
    let raf = 0; let last = performance.now();
    const tick = (t: number) => {
      const dt = t - last; last = t;
      let done = false;
      setP((v) => { const n = v + dt / 70; if (n >= 100) { done = true; return 100; } return n; });
      if (done) { setPlay(false); return; }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [play]);
  const stage = p < 12 ? 0 : p < 35 ? 1 : 2;
  const labels = ["1 · Expose the existing pipe", "2 · Blow a cable through", "3 · Wireline pulls the new pipe"];
  const wall = 10 + (dia - 3) * 0.9;          // visual only: host pipe scales with chosen size
  const H = 56 + dia * 4;                      // host pipe inner height
  const h2 = H * 0.7;
  const cy = 130;
  const pullX = 60 + Math.max(0, (p - 35) / 65) * 640; // composite head x
  const cableX = 60 + Math.min(1, Math.max(0, (p - 12) / 23)) * 640;
  return (
    <div className="pull" ref={ref}>
      <div className="pull-top">
        <span className="pill-s">{labels[stage]}</span>
        <label className="dia">Line size <b>{dia}″</b>
          <input type="range" min={3} max={20} value={dia} onChange={(e) => setDia(+e.target.value)} aria-label="Pipeline diameter in inches" />
        </label>
      </div>
      <svg viewBox="0 0 800 260" role="img" aria-label="Animation of composite pipe being pulled through a corroded steel pipeline" className="pull-svg">
        <defs>
          <linearGradient id="steel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8a5a3c" /><stop offset=".5" stopColor="#5b4030" /><stop offset="1" stopColor="#3b2a21" /></linearGradient>
          <linearGradient id="comp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#bfe38a" /><stop offset=".5" stopColor="#98c355" /><stop offset="1" stopColor="#5e8a2c" /></linearGradient>
          <clipPath id="clipHost"><rect x="40" y={cy - H / 2} width="720" height={H} rx="4" /></clipPath>
        </defs>
        <rect x="0" y="0" width="800" height="260" fill="none" />
        {/* ground */}
        <rect x="0" y={cy + H / 2 + wall + 6} width="800" height="260" fill="#0a2f55" opacity=".55" />
        {/* host steel pipe */}
        <rect x="40" y={cy - H / 2 - wall} width="720" height={H + wall * 2} rx="6" fill="url(#steel)" />
        <rect x="40" y={cy - H / 2} width="720" height={H} fill="#0b1c2e" />
        {[90, 190, 300, 420, 540, 640, 720].map((x, k) => <circle key={x} cx={x} cy={cy - H / 2 - wall / 2 + (k % 2) * (H + wall)} r={3 + (k % 3)} fill="#c8703a" opacity=".85" />)}
        {/* cable */}
        {p >= 12 && <line x1="40" y1={cy} x2={cableX} y2={cy} stroke="#e8f1f8" strokeWidth="2" strokeDasharray="6 5" />}
        {/* composite pipe */}
        {p >= 35 && (
          <g clipPath="url(#clipHost)">
            <rect x="40" y={cy - h2 / 2} width={Math.max(0, pullX - 40)} height={h2} fill="url(#comp)" />
            <rect x={pullX - 6} y={cy - h2 / 2 - 2} width="14" height={h2 + 4} rx="3" fill="#0867b2" />
          </g>
        )}
        {/* bell holes */}
        <g fill="#0b1c2e" stroke="#98c355" strokeWidth="2" strokeDasharray="5 4">
          <rect x="12" y={cy - H / 2 - wall - 16} width="64" height={H + wall * 2 + 32} rx="8" opacity={stage === 0 ? 1 : 0.35} fill="none" />
          <rect x="724" y={cy - H / 2 - wall - 16} width="64" height={H + wall * 2 + 32} rx="8" opacity={stage === 0 ? 1 : 0.35} fill="none" />
        </g>
        <text x="44" y="30" fill="#bcd3e6" fontSize="13" fontWeight="700">Bell hole</text>
        <text x="756" y="30" textAnchor="end" fill="#bcd3e6" fontSize="13" fontWeight="700">Bell hole</text>
        <text x="400" y="252" textAnchor="middle" fill="#8fb3d1" fontSize="13">Existing steel line (carrier) · new composite pipe (fully rated on its own)</text>
      </svg>
      <div className="pull-ctl">
        <button className="btn btn-g sm" onClick={() => { if (p >= 100) setP(0); setPlay(!play); }}>{play ? "Pause" : p >= 100 ? "Replay" : "Play"}</button>
        <input type="range" min={0} max={100} step={0.5} value={p} onChange={(e) => { setPlay(false); setP(+e.target.value); }} aria-label="Pull progress" />
        <span className="pc">{Math.round(p)}%</span>
      </div>
      <p className="pull-note">Illustration of the process. Line size changes the drawing only; E3 supplies composite pipe from 3″ to 20″.</p>
    </div>
  );
}

/* ---------- Dig & replace vs pipe-in-pipe ---------- */
export function CompareToggle() {
  const [pip, setPip] = useState(true);
  return (
    <div className="cmp">
      <div className="cmp-sw" role="tablist">
        <button role="tab" aria-selected={!pip} className={!pip ? "on" : ""} onClick={() => setPip(false)}>Dig &amp; replace</button>
        <button role="tab" aria-selected={pip} className={pip ? "on" : ""} onClick={() => setPip(true)}>Pipe in pipe</button>
      </div>
      <ul className="cmp-list">
        {COMPARE.map((r) => (
          <li key={r.k} className={pip ? "good" : "bad"}>
            <span>{r.k}</span><b>{pip ? r.b : r.a}</b>
            <i aria-hidden="true">{pip ? "✓" : "–"}</i>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ---------- Service explorer ---------- */
export function ServiceTabs({ items }: { items: { t: string; d: string; img: string }[] }) {
  const [a, setA] = useState(0);
  const s = items[a];
  return (
    <div className="tabs">
      <div className="tab-l" role="tablist">
        {items.map((x, n) => <button key={x.t} role="tab" aria-selected={n === a} className={n === a ? "on" : ""} onClick={() => setA(n)}>{x.t}</button>)}
      </div>
      <div className="tab-r">
        <div className="tab-img"><Image key={s.img} src={s.img} alt={s.t} fill sizes="(max-width:900px) 100vw, 55vw" style={{ objectFit: "cover" }} /></div>
        <h3>{s.t}</h3><p>{s.d}</p>
      </div>
    </div>
  );
}

/* ---------- Enquiry form (mailto) ---------- */
export function EnquiryForm({ initial }: { initial?: string }) {
  const [f, setF] = useState({ name: "", company: "", email: "", size: "", topic: initial === "scope" ? "Scope a line" : initial === "budget" ? "Budget pricing" : "General enquiry", msg: "" });
  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setF({ ...f, [k]: e.target.value });
  const href = MAIL(`${f.topic} - ${f.company || f.name}`.trim(), `Name: ${f.name}\nCompany: ${f.company}\nEmail: ${f.email}\nLine size / length: ${f.size}\n\n${f.msg}`);
  return (
    <form className="form" onSubmit={(e) => { e.preventDefault(); window.location.href = href; }}>
      <div className="two"><label>Name<input required value={f.name} onChange={set("name")} /></label><label>Company<input value={f.company} onChange={set("company")} /></label></div>
      <div className="two"><label>Email<input type="email" required value={f.email} onChange={set("email")} /></label>
        <label>I need<select value={f.topic} onChange={set("topic")}><option>Budget pricing</option><option>Scope a line</option><option>Pig tethering / inspection</option><option>Composite pipe fittings</option><option>General enquiry</option></select></label></div>
      <label>Line size &amp; approx. length<input placeholder="e.g. 8 in, 12 miles" value={f.size} onChange={set("size")} /></label>
      <label>Tell us about the line<textarea rows={4} value={f.msg} onChange={set("msg")} /></label>
      <button className="btn btn-g" type="submit">Email E3</button>
      <small>Opens your email app addressed to {EMAIL}.</small>
    </form>
  );
}
