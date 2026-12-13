"use client";
import { useState } from "react";
import { GOALS } from "@/lib/data";
import Ico from "./Ico";

const N = GOALS[0].series.length;
const R = 46, C = 2 * Math.PI * R;

function Ring({ v, color, label, big = false }: { v: number; color: string; label: string; big?: boolean }) {
  return (
    <svg viewBox="0 0 120 120" className={big ? "ring big" : "ring"} role="img" aria-label={`${label} ${v}%`}>
      <circle cx="60" cy="60" r={R} fill="none" stroke={color} strokeOpacity=".16" strokeWidth="12" />
      <circle cx="60" cy="60" r={R} fill="none" stroke={color} strokeWidth="12" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C * (1 - v / 100)} transform="rotate(-90 60 60)" style={{ transition: "stroke-dashoffset .8s cubic-bezier(.2,.8,.2,1)" }} />
      <text x="60" y="66" textAnchor="middle" fontSize="22" fontWeight="800" fill="#0d2a4a">{v}%</text>
    </svg>
  );
}

export function PatientDemo() {
  const [s, setS] = useState(N - 1);
  const [sel, setSel] = useState<string[]>(GOALS.map((g) => g.id));
  const [hov, setHov] = useState<number | null>(null);
  const toggle = (id: string) => setSel(sel.includes(id) ? (sel.length > 1 ? sel.filter((x) => x !== id) : sel) : [...sel, id]);
  const vals = GOALS.map((g) => g.series[s]);
  const avg = Math.round(vals.reduce((a, b) => a + b, 0) / vals.length);
  const stage = avg < 30 ? ["Early recovery", "#58bbea"] : avg < 50 ? ["Progressing", "#67c7c1"] : ["Approaching discharge readiness", "#3e6eb3"];
  const W = 640, H = 250, pl = 36, pb = 28;
  const x = (i: number) => pl + (i / (N - 1)) * (W - pl - 16);
  const y = (v: number) => H - pb - (v / 100) * (H - pb - 14);
  const move = (e: React.MouseEvent<SVGSVGElement>) => {
    const r = e.currentTarget.getBoundingClientRect(); const px = ((e.clientX - r.left) / r.width) * W;
    setHov(Math.max(0, Math.min(N - 1, Math.round(((px - pl) / (W - pl - 16)) * (N - 1)))));
  };
  return (
    <div className="demo">
      <div className="demo-top">
        <div><span className="tag">Sample data</span><h3>Functional strengthening &amp; pain control</h3><small>Illustrative patient. No real patient information.</small></div>
        <label className="sess">Session <b>{s + 1} of {N}</b>
          <input type="range" min={0} max={N - 1} value={s} onChange={(e) => setS(+e.target.value)} aria-label="Therapy session" />
        </label>
      </div>
      <div className="demo-grid">
        <div className="rings">
          {GOALS.map((g, n) => (
            <button key={g.id} className={`rcard ${sel.includes(g.id) ? "on" : ""}`} style={{ ["--c" as string]: g.color }} onClick={() => toggle(g.id)} aria-pressed={sel.includes(g.id)}>
              <Ring v={vals[n]} color={g.color} label={g.name} />
              <b>STG #{n + 1}</b><span>{g.name}</span>
            </button>
          ))}
        </div>
        <div className="ready">
          <span>Discharge readiness</span>
          <b style={{ color: stage[1] as string }}>{avg}%</b>
          <i style={{ ["--w" as string]: `${avg}%`, ["--c" as string]: stage[1] as string }} />
          <em>{stage[0]}</em>
        </div>
      </div>
      <div className="chart">
        <div className="chart-h"><b>Goals progress</b><small>Click a ring to show or hide a goal. Click the chart to jump to a session.</small></div>
        <svg viewBox={`0 0 ${W} ${H}`} onMouseMove={move} onMouseLeave={() => setHov(null)} onClick={() => hov !== null && setS(hov)} role="img" aria-label="Goals progress across therapy sessions">
          {[0, 25, 50, 75, 100].map((t) => <g key={t}><line x1={pl} x2={W - 16} y1={y(t)} y2={y(t)} stroke="#dbe8f2" /><text x={pl - 8} y={y(t) + 4} textAnchor="end" fontSize="11" fill="#6b84a0">{t}</text></g>)}
          {Array.from({ length: N }).map((_, i) => <text key={i} x={x(i)} y={H - 8} textAnchor="middle" fontSize="11" fill="#6b84a0">S{i + 1}</text>)}
          <line x1={x(s)} x2={x(s)} y1={14} y2={H - pb} stroke="#3e6eb3" strokeDasharray="4 4" strokeOpacity=".5" />
          {GOALS.filter((g) => sel.includes(g.id)).map((g) => (
            <g key={g.id}>
              <polyline fill="none" stroke={g.color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" points={g.series.map((v, i) => `${x(i)},${y(v)}`).join(" ")} />
              {g.series.map((v, i) => <circle key={i} cx={x(i)} cy={y(v)} r={i === s ? 7 : hov === i ? 6 : 4} fill="#fff" stroke={g.color} strokeWidth="3" style={{ transition: "r .15s" }} />)}
            </g>
          ))}
          {hov !== null && (
            <g transform={`translate(${Math.min(x(hov) + 10, W - 150)},20)`} pointerEvents="none">
              <rect width="140" height={22 + sel.length * 18} rx="10" fill="#0d2a4a" />
              <text x="12" y="17" fontSize="11" fontWeight="700" fill="#fff">Session {hov + 1}</text>
              {GOALS.filter((g) => sel.includes(g.id)).map((g, k) => <text key={g.id} x="12" y={35 + k * 18} fontSize="11" fill={g.color}>● {g.name} {g.series[hov]}%</text>)}
            </g>
          )}
        </svg>
      </div>
    </div>
  );
}

const MARKS: [string, string, string][] = [["lifted 15 lb from floor to waist height", "Strength core", "core"], ["pain 6/10 reduced to 3/10", "Pain control", "pain"], ["hamstring stretch to 90/90", "Flexibility", "flex"]];

export function NotesToVisual() {
  const [vis, setVis] = useState(false);
  const [tip, setTip] = useState<string | null>(null);
  const vals = GOALS.map((g) => g.series[4]);
  return (
    <div className="n2v">
      <div className="n2v-sw" role="tablist">
        <button role="tab" aria-selected={!vis} className={!vis ? "on" : ""} onClick={() => setVis(false)}><Ico name="doc" size={16} /> Therapy notes</button>
        <button role="tab" aria-selected={vis} className={vis ? "on" : ""} onClick={() => setVis(true)}><Ico name="chart" size={16} /> SMARTCharts view</button>
      </div>
      <div className="n2v-body">
        {!vis ? (
          <div className="note" key="n">
            <small>Sample therapy note, session 5</small>
            <p>Pt seen for 45 min PT session for continued work on functional strengthening and pain control following lumbar procedure. Pt tolerated session well with no adverse response. Pt demonstrated ability to <mark onMouseEnter={() => setTip("Strength core 41%")} onMouseLeave={() => setTip(null)}>{MARKS[0][0]}</mark> with min verbal cueing in 5 of 16 trials. Reports <mark onMouseEnter={() => setTip("Pain control 55%")} onMouseLeave={() => setTip(null)}>{MARKS[1][0]}</mark> following exercise with rest breaks. Completed <mark onMouseEnter={() => setTip("Flexibility 31%")} onMouseLeave={() => setTip(null)}>{MARKS[2][0]}</mark> in 4 of 7 trials. Cueing for posture and breathing. Continue POC. Case management updated regarding anticipated needs. Plan: progress resistance as tolerated, reassess goals next session.</p>
            <span className={`tip ${tip ? "on" : ""}`}>{tip ? `→ ${tip}` : "Hover a highlighted phrase"}</span>
          </div>
        ) : (
          <div className="viz" key="v">
            <small>Same note, as a SMARTCharts view</small>
            <div className="viz-rings">{GOALS.map((g, n) => <div key={g.id}><Ring v={vals[n]} color={g.color} label={g.name} /><span>{g.name}</span></div>)}</div>
            <p><b>Progressing:</b> all three goals up since session 1. Pain control is furthest along.</p>
          </div>
        )}
      </div>
    </div>
  );
}

/* Crisp, live hero cards (no raster screenshots) */
export function HeroCards() {
  const [on, setOn] = useState(false);
  useState(() => { if (typeof window !== "undefined") requestAnimationFrame(() => setTimeout(() => setOn(true), 300)); });
  const vals = GOALS.map((g) => (on ? g.series[4] : 0));
  const W = 200, H = 60;
  const pts = GOALS[1].series.map((v, i) => `${(i / (N - 1)) * W},${H - (v / 100) * H}`).join(" ");
  return (
    <>
      <div className="hc hc-rings">
        <div className="hc-h"><b>Patient overview</b><span className="live"><i /> Sample</span></div>
        <div className="hc-r">{GOALS.map((g, n) => <div key={g.id}><Ring v={vals[n]} color={g.color} label={g.name} /><span>{g.name}</span></div>)}</div>
      </div>
      <div className="hc hc-line">
        <div className="hc-h"><b>Therapy progression</b></div>
        <svg viewBox={`0 0 ${W} ${H + 6}`} aria-hidden="true">
          {GOALS.map((g) => <polyline key={g.id} fill="none" stroke={g.color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" points={g.series.map((v, i) => `${(i / (N - 1)) * W},${H - (v / 100) * H}`).join(" ")} className="spark" />)}
          <polyline points={pts} fill="none" stroke="none" />
        </svg>
      </div>
      <div className="hc hc-ai"><Ico name="activity" size={18} /> <div><b>AI summary</b><span>Approaching discharge readiness</span></div></div>
    </>
  );
}
