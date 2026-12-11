"use client";
import { useState, type CSSProperties } from "react";
import { Book, Rocket, Terminal, Chart } from "./Icons";

const COLORS = ["#1e88ff", "#b45cff", "#19c6c6", "#ff9f1c"];
const CATS = [
  { name: "Agents", icon: <Terminal />, c: COLORS[0] },
  { name: "Flights", icon: <Rocket />, c: COLORS[1] },
  { name: "Applications", icon: <Chart />, c: COLORS[2] },
  { name: "Prompts", icon: <Book />, c: COLORS[3] },
];
// illustrative sample data only: [agents, flights, applications, prompts]
const DATA = {
  Daily: { labels: ["S", "M", "T", "W", "T", "F", "S"], rows: [[30, 18, 14, 10], [16, 12, 10, 8], [26, 20, 12, 14], [34, 24, 16, 14], [12, 10, 8, 6], [28, 22, 12, 10], [18, 12, 9, 6]], total: "2,480", delta: "-12.5%" },
  Weekly: { labels: ["W1", "W2", "W3", "W4", "W5", "W6", "W7"], rows: [[20, 16, 12, 8], [28, 20, 14, 12], [32, 24, 14, 12], [24, 18, 12, 10], [36, 26, 16, 14], [30, 22, 18, 12], [38, 28, 18, 14]], total: "9,860", delta: "+8.2%" },
} as const;

export default function AnalyticsChart() {
  const [mode, setMode] = useState<"Daily" | "Weekly">("Daily");
  const d = DATA[mode];
  const sums = CATS.map((_, i) => d.rows.reduce((a, r) => a + r[i], 0));
  const up = d.delta.startsWith("+");
  return (
    <section className="glass card fade-in">
      <div className="card-title-row">
        <h2 className="card-title">Analytics</h2>
        <div className="seg">
          {(["Daily", "Weekly"] as const).map((m) => (
            <button key={m} className={mode === m ? "on" : ""} onClick={() => setMode(m)}>{m}</button>
          ))}
        </div>
      </div>
      <div className="chart-top">
        <div>
          <span className="muted" style={{ fontSize: ".85rem", fontWeight: 600 }}>{mode} coins used</span>
          <div className="big">{d.total} <small>CC</small>
            <span className="delta" style={up ? undefined : undefined}>{up ? "▲" : "▼"} {d.delta.replace(/[+-]/, "")}</span>
          </div>
        </div>
        <span className="sample">Sample data</span>
      </div>
      <div className="bars" key={mode}>
        <div className="ylab"><span>100</span><span>75</span><span>50</span><span>25</span><span>0</span></div>
        {d.rows.map((r, i) => (
          <div className="bar" key={i}>
            <div className="stack-col" style={{ height: `calc((100% - 22px) * ${r.reduce((a, b) => a + b, 0) / 100})`, animationDelay: `${i * 70}ms` } as CSSProperties}>
              {r.map((v, j) => <i key={j} style={{ height: `${(v / r.reduce((a, b) => a + b, 0)) * 100}%`, background: COLORS[j] }} />)}
            </div>
            <em>{d.labels[i]}</em>
          </div>
        ))}
      </div>
      <div className="legend">
        {CATS.map((c, i) => (
          <div key={c.name} className="lg panel" style={{ "--c1": c.c } as CSSProperties}>
            <span className="dot">{c.icon}</span>
            <div><b>{sums[i]}</b><span>{c.name}</span></div>
          </div>
        ))}
      </div>
    </section>
  );
}
