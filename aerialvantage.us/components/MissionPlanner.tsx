"use client";
import { useMemo, useState } from "react";
import Ico from "./Ico";

type P = { x: number; y: number };
const HOME: P = { x: 70, y: 410 };
const ZONE = { x: 560, y: 170, r: 90 };
const W = 900, H = 480, M_PER_PX = 10, SPEED = 15, ENDURANCE_MIN = 55;
const dist = (a: P, b: P) => Math.hypot(a.x - b.x, a.y - b.y);

/* If a leg crosses the restricted circle, add a tangent-ish detour waypoint. */
function leg(a: P, b: P): { pts: P[]; detour: boolean } {
  const dx = b.x - a.x, dy = b.y - a.y, l2 = dx * dx + dy * dy || 1;
  const t = Math.max(0, Math.min(1, ((ZONE.x - a.x) * dx + (ZONE.y - a.y) * dy) / l2));
  const cx = a.x + t * dx, cy = a.y + t * dy;
  const d = Math.hypot(ZONE.x - cx, ZONE.y - cy);
  if (d >= ZONE.r + 6) return { pts: [b], detour: false };
  let nx = cx - ZONE.x, ny = cy - ZONE.y; const nl = Math.hypot(nx, ny);
  if (nl < 1) { nx = -dy; ny = dx; } const n2 = Math.hypot(nx, ny) || 1;
  const k = ZONE.r + 26;
  return { pts: [{ x: ZONE.x + (nx / n2) * k, y: ZONE.y + (ny / n2) * k }, b], detour: true };
}
function nearest(pts: P[]): P[] {
  const left = [...pts]; const out: P[] = []; let cur = HOME;
  while (left.length) { let bi = 0; left.forEach((p, i) => { if (dist(cur, p) < dist(cur, left[bi])) bi = i; }); cur = left.splice(bi, 1)[0]; out.push(cur); }
  return out;
}
const PRESET: P[] = [{ x: 150, y: 120 }, { x: 330, y: 330 }, { x: 260, y: 180 }, { x: 430, y: 90 }, { x: 700, y: 360 }, { x: 800, y: 80 }, { x: 600, y: 420 }];

export default function MissionPlanner() {
  const [pts, setPts] = useState<P[]>(PRESET.slice(0, 5));
  const [opt, setOpt] = useState(false);
  const [msg, setMsg] = useState("Click the map to add waypoints.");
  const [shake, setShake] = useState(0);

  const ordered = useMemo(() => (opt ? nearest(pts) : pts), [pts, opt]);
  const { route, detours, total } = useMemo(() => {
    const r: P[] = [HOME]; let det = 0; let tot = 0; let cur = HOME;
    [...ordered, HOME].forEach((p) => { const l = leg(cur, p); if (l.detour) det++; l.pts.forEach((q) => { tot += dist(cur, q); r.push(q); cur = q; }); });
    return { route: r, detours: det, total: tot };
  }, [ordered]);
  const km = (total * M_PER_PX) / 1000;
  const min = (total * M_PER_PX) / SPEED / 60;
  const bat = Math.min(100, Math.round((min / ENDURANCE_MIN) * 100));
  const d = route.map((p, i) => `${i ? "L" : "M"}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" ");

  const add = (e: React.MouseEvent<SVGSVGElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const p = { x: ((e.clientX - r.left) / r.width) * W, y: ((e.clientY - r.top) / r.height) * H };
    if (Math.hypot(p.x - ZONE.x, p.y - ZONE.y) < ZONE.r) { setShake((s) => s + 1); setMsg("That point is inside restricted airspace. Pick another."); return; }
    if (pts.length >= 14) { setMsg("Maximum of 14 waypoints in this demo."); return; }
    setPts([...pts, p]); setMsg(`Waypoint ${pts.length + 1} added.`);
  };
  return (
    <div className="mp">
      <div className="mp-bar">
        <div className="mp-btns">
          <button className={`chip ${opt ? "on" : ""}`} aria-pressed={opt} onClick={() => { setOpt(!opt); setMsg(!opt ? "Order optimized to shorten the route." : "Back to click order."); }}><Ico name="route" size={16} /> Optimize order</button>
          <button className="chip" onClick={() => { setPts(PRESET); setMsg("Loaded 7 sample waypoints."); }}>Sample mission</button>
          <button className="chip" onClick={() => { setPts([]); setMsg("Cleared. Click the map to start."); }}>Clear</button>
          <button className="chip" disabled={!pts.length} onClick={() => setPts(pts.slice(0, -1))}>Undo</button>
        </div>
        <span className="mp-msg" role="status">{msg}</span>
      </div>
      <div className="mp-stage">
        <svg viewBox={`0 0 ${W} ${H}`} onClick={add} className="mp-svg" role="img" aria-label="Interactive mission planner. Click to add waypoints.">
          <defs><pattern id="g" width="45" height="45" patternUnits="userSpaceOnUse"><path d="M45 0H0V45" fill="none" stroke="#fff" strokeOpacity=".06" /></pattern></defs>
          <rect width={W} height={H} fill="url(#g)" />
          <polygon points="120,60 380,50 400,230 140,250" fill="#4452ff" fillOpacity=".1" stroke="#6f7bff" strokeOpacity=".3" />
          <polygon points="220,300 520,280 540,450 240,460" fill="#4452ff" fillOpacity=".1" stroke="#6f7bff" strokeOpacity=".3" />
          <polygon points="650,300 860,290 870,440 660,450" fill="#4452ff" fillOpacity=".1" stroke="#6f7bff" strokeOpacity=".3" />
          <g key={shake} className={shake ? "zshake" : ""}>
            <circle cx={ZONE.x} cy={ZONE.y} r={ZONE.r} fill="#ff6a2b" fillOpacity=".12" stroke="#ff6a2b" strokeDasharray="6 6" />
            <text x={ZONE.x} y={ZONE.y + 4} textAnchor="middle" fill="#ffb08a" fontSize="13" fontFamily="var(--font-mono)">RESTRICTED AIRSPACE</text>
          </g>
          <path d={d} fill="none" stroke="#8fa0ff" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" className="mp-route" />
          <g>
            <rect x={HOME.x - 12} y={HOME.y - 12} width="24" height="24" rx="5" fill="#ff8a4d" />
            <text x={HOME.x} y={HOME.y + 4} textAnchor="middle" fontSize="12" fontWeight="800" fill="#1a0b00">H</text>
          </g>
          {ordered.map((p, i) => (
            <g key={`${p.x}-${p.y}-${i}`} className="wp" onClick={(e) => { e.stopPropagation(); setPts(pts.filter((q) => q !== p)); setMsg("Waypoint removed."); }}>
              <circle cx={p.x} cy={p.y} r="15" fill="#080c2e" stroke="#8fa0ff" strokeWidth="2" />
              <text x={p.x} y={p.y + 4} textAnchor="middle" fontSize="12" fontWeight="700" fill="#fff">{i + 1}</text>
            </g>
          ))}
          {route.length > 2 && (
            <g key={d}><circle r="7" fill="#fff"><animateMotion dur={`${Math.max(4, total / 90)}s`} repeatCount="indefinite" path={d} /></circle></g>
          )}
        </svg>
      </div>
      <div className="mp-stats">
        <div><span>Waypoints</span><b>{pts.length}</b></div>
        <div><span>Route length</span><b>{km.toFixed(1)} km</b></div>
        <div><span>Flight time</span><b>{Math.round(min)} min</b></div>
        <div className={bat > 85 ? "warn" : ""}><span>Battery use</span><b>{bat}%</b><i style={{ width: `${bat}%` }} /></div>
        <div><span>Airspace</span><b>{detours ? `${detours} detour${detours > 1 ? "s" : ""}` : "Clear"}</b></div>
      </div>
      <p className="mp-note">Interactive demo with assumed scale (1 px = 10 m), {SPEED} m/s cruise and {ENDURANCE_MIN} min endurance. Click a waypoint to remove it. Not real FLOE output.</p>
    </div>
  );
}
