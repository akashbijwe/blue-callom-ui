"use client";
import Image from "next/image";
import { useState } from "react";
import Ico from "./Ico";

const OUT = [{ n: "Outlet 1", d: 600 }, { n: "Outlet 2", d: 400 }, { n: "Outlet 3", d: 800 }, { n: "Outlet 4", d: 300 }];
const factor = (s: number) => (s <= 50 ? 0.2 + (s / 50) * 0.25 : 0.45 + ((s - 50) / 50) * 0.55);

export default function PowerConsole() {
  const [sun, setSun] = useState(100);
  const [kit, setKit] = useState<4 | 8>(4);
  const [loads, setLoads] = useState(OUT.map((o) => o.d));
  const [on, setOn] = useState([true, true, true, true]);
  const peak = kit === 4 ? 1700 : 3000;
  const supply = Math.round(peak * factor(sun));
  let used = 0;
  const served = loads.map((w, i) => { if (!on[i]) return null; if (used + w <= supply) { used += w; return true; } return false; });
  const demand = loads.reduce((a, w, i) => a + (on[i] ? w : 0), 0);
  const pct = Math.min(100, Math.round((supply / 3000) * 100));
  const weather = sun < 25 ? "Heavy cloud" : sun < 75 ? "Light cloud" : "Full sun";
  const speed = Math.max(0.5, 3 - (supply / 3000) * 2.5);
  return (
    <div className="pc" style={{ ["--spd" as string]: `${speed}s` }}>
      <div className="pc-ctl">
        <div className="pc-row">
          <label>Sunlight <b>{weather}</b>
            <input type="range" min={0} max={100} value={sun} onChange={(e) => setSun(+e.target.value)} aria-label="Sunlight level" />
          </label>
          <div className="seg" role="group" aria-label="Kit size">
            <button className={kit === 4 ? "on" : ""} onClick={() => setKit(4)}>4-panel kit</button>
            <button className={kit === 8 ? "on" : ""} onClick={() => setKit(8)}>8-panel kit</button>
          </div>
        </div>
        <div className="pc-presets">
          {[["Heavy cloud", 0], ["Light cloud", 50], ["Full sun", 100]].map(([l, v]) => <button key={l as string} className={`chip ${sun === v ? "on" : ""}`} onClick={() => setSun(v as number)}>{l}</button>)}
        </div>
      </div>

      <div className="pc-flow">
        <div className="pc-node sunn"><span className="rays" style={{ opacity: 0.35 + factor(sun) * 0.65 }}><Ico name="sun" size={44} stroke={1.5} /></span><b>{supply.toLocaleString()} W</b><i>solar available</i></div>
        <div className="wire"><span /><span /><span /></div>
        <div className="pc-node unit"><div className="unit-img"><Image src="/img/unit.jpg" alt="Vroom VS3000 control center" fill sizes="220px" style={{ objectFit: "cover" }} /></div>
          <div className="gauge" aria-label="Solar fuel gauge">{[0, 1, 2, 3, 4].map((n) => <i key={n} className={pct > n * 20 ? "lit" : ""} />)}</div><b>VS3000</b></div>
        <div className="wire"><span /><span /><span /></div>
        <ul className="pc-outs">
          {OUT.map((o, i) => (
            <li key={o.n} className={served[i] === null ? "off" : served[i] ? "ok" : "shed"}>
              <button className="pwr" aria-pressed={on[i]} aria-label={`Toggle ${o.n}`} onClick={() => setOn(on.map((x, k) => (k === i ? !x : x)))}><Ico name="plug" size={18} /></button>
              <div><b>{o.n}</b><span>{served[i] === null ? "Off" : served[i] ? "Powered" : "Waiting for sun"}</span></div>
              <input type="range" min={0} max={1500} step={50} value={loads[i]} onChange={(e) => setLoads(loads.map((w, k) => (k === i ? +e.target.value : w)))} aria-label={`${o.n} load in watts`} />
              <em>{loads[i]} W</em>
            </li>
          ))}
        </ul>
      </div>

      <div className="pc-read">
        <div><span>Solar available</span><b>{supply.toLocaleString()} W</b></div>
        <div><span>Load demand</span><b>{demand.toLocaleString()} W</b></div>
        <div className="good"><span>Load served</span><b>{used.toLocaleString()} W</b></div>
        <div className={demand > used ? "warn" : ""}><span>Waiting for sun</span><b>{Math.max(0, demand - used).toLocaleString()} W</b></div>
      </div>
      <p className="pc-note">Illustration built from Vroom&apos;s published figures: about 1,700 W peak with four panels, up to 3,000 W AC with eight, 20% output in heavy cloud and 40–50% in light cloud. Loads are examples. Not a performance guarantee.</p>
    </div>
  );
}
