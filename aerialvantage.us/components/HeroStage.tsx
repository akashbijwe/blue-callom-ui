"use client";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import Ico from "./Ico";
import { Kinetic } from "./Modern";

const PATH = "M40 380 C 100 320, 120 350, 170 270 S 250 190, 300 240 S 370 330, 430 200 S 470 110, 490 70";
const WPS: [number, number][] = [[40, 380], [170, 270], [300, 240], [430, 200], [490, 70]];
const MS = 7500;

const SLIDES = [
  { id: "brand", eyebrow: "Drone management platform", title: "Accelerating business value with *drone data.*", text: "Aerial Vantage turns aerial imagery into decisions. One platform to plan missions, manage data and apply AI, backed by decades of aviation experience.", cta: ["Schedule a demo", "/contact"], cta2: ["Explore the platform", "/platform"] },
  { id: "acc", eyebrow: "Accelerate · Software platform", title: "Geospatial intelligence, *accelerated.*", text: "Process, analyze, store and present drone data with AI. Areas of interest, projects, runs and full lineage in one web-based workspace.", cta: ["See Accelerate", "/platform"], cta2: ["Schedule a demo", "/contact"] },
  { id: "floe", eyebrow: "FLOE · Mission planning", title: "Plan routes for a *whole fleet.*", text: "Fleet Logistics Optimization Engine: multi-objective route optimization, simulation and ground control, built on NASA-funded research.", cta: ["Explore FLOE", "/floe"], cta2: ["Try the planner", "/#planner"] },
  { id: "fly", eyebrow: "Drone Flights as a Service", title: "We plan, fly and log your *mission.*", text: "No pilots or aircraft of your own? We collect the data to your needs and upload it to Accelerate for review.", cta: ["Request a mission", "/services"], cta2: ["Industries we serve", "/industries"] },
];

function Visual({ id }: { id: string }) {
  if (id === "brand") return (
    <div className="hs-vis" aria-hidden="true">
      <div className="radar">
        <svg viewBox="0 0 520 440" className="rsvg">
          <defs><linearGradient id="rt" x1="0" x2="1"><stop offset="0" stopColor="#6f7bff" /><stop offset="1" stopColor="#ff8a4d" /></linearGradient></defs>
          {[0, 1, 2, 3, 4, 5].map((n) => <line key={`h${n}`} x1="0" x2="520" y1={n * 88} y2={n * 88} stroke="#ffffff" strokeOpacity=".06" />)}
          {[0, 1, 2, 3, 4, 5, 6].map((n) => <line key={`v${n}`} y1="0" y2="440" x1={n * 87} x2={n * 87} stroke="#ffffff" strokeOpacity=".06" />)}
          <polygon points="70,60 210,40 240,150 90,170" fill="#4452ff" fillOpacity=".14" stroke="#6f7bff" strokeOpacity=".45" />
          <polygon points="260,300 420,280 440,400 280,410" fill="#4452ff" fillOpacity=".14" stroke="#6f7bff" strokeOpacity=".45" />
          <circle cx="330" cy="120" r="52" fill="#ff6a2b" fillOpacity=".1" stroke="#ff6a2b" strokeDasharray="5 5" />
          <text x="330" y="124" textAnchor="middle" fill="#ffb08a" fontSize="11" fontFamily="var(--font-mono)">RESTRICTED</text>
          <path d={PATH} fill="none" stroke="url(#rt)" strokeWidth="3" strokeLinecap="round" className="route" />
          {WPS.map(([x, y], n) => <g key={n}><circle cx={x} cy={y} r="14" className="pulse" style={{ animationDelay: `${n * 0.4}s` }} /><circle cx={x} cy={y} r="5" fill="#fff" /></g>)}
          <circle r="6" fill="#ff8a4d"><animateMotion dur="9s" repeatCount="indefinite" path={PATH} /></circle>
        </svg>
        <div className="huds"><span className="hud">ALT <b>118 m</b></span><span className="hud">BAT <b>87%</b></span><span className="hud">WP <b>04 / 09</b></span></div>
        <span className="hud-note">Simulated telemetry</span>
      </div>
      <div className="drone"><Image src="/img/drone-cut.png" alt="" width={1000} height={239} priority sizes="640px" /></div>
    </div>
  );
  if (id === "acc") return (
    <div className="hs-vis" aria-hidden="true">
      <div className="shots">
        <div className="sh sh1"><Image src="/img/aoi.png" alt="" width={1024} height={731} sizes="560px" /></div>
        <div className="sh sh2"><Image src="/img/gis.png" alt="" width={700} height={400} sizes="420px" /></div>
        <span className="sc-chip a"><Ico name="layers" size={16} /> Areas of Interest</span>
        <span className="sc-chip b"><Ico name="clock" size={16} /> Repeatable runs</span>
        <span className="sc-chip c"><Ico name="db" size={16} /> Full lineage</span>
      </div>
    </div>
  );
  if (id === "floe") return (
    <div className="hs-vis" aria-hidden="true">
      <div className="shots">
        <div className="sh sh1 light"><Image src="/img/floe-routes.png" alt="" width={768} height={622} sizes="520px" /></div>
        <div className="sh sh2 light"><Image src="/img/floe-ui.png" alt="" width={768} height={423} sizes="420px" /></div>
        <span className="sc-chip a"><Ico name="route" size={16} /> Multi-objective routes</span>
        <span className="sc-chip b"><Ico name="shield" size={16} /> Airspace aware</span>
        <span className="sc-chip c"><Ico name="gear" size={16} /> PX4 compatible</span>
      </div>
    </div>
  );
  return (
    <div className="hs-vis" aria-hidden="true">
      <div className="shots">
        <div className="sh ph1"><Image src="/img/drone.jpg" alt="" fill sizes="520px" style={{ objectFit: "cover" }} /></div>
        <div className="sh ph2"><Image src="/img/crop.jpg" alt="" fill sizes="320px" style={{ objectFit: "cover" }} /></div>
        <span className="sc-chip a"><Ico name="drone" size={16} /> We fly it</span>
        <span className="sc-chip b"><Ico name="shield" size={16} /> BVLOS-ready, per AV</span>
        <span className="sc-chip c"><Ico name="layers" size={16} /> Data lands in Accelerate</span>
      </div>
    </div>
  );
}

export default function HeroStage() {
  const ref = useRef<HTMLElement>(null);
  const x0 = useRef<number | null>(null);
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const go = useCallback((n: number) => setI((n + SLIDES.length) % SLIDES.length), []);
  useEffect(() => { setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches); }, []);
  useEffect(() => { if (paused || reduced) return; const t = setTimeout(() => go(i + 1), MS); return () => clearTimeout(t); }, [i, paused, reduced, go]);
  const move = (e: React.MouseEvent) => {
    const el = ref.current; if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--px", String(((e.clientX - r.left) / r.width - 0.5).toFixed(3)));
    el.style.setProperty("--py", String(((e.clientY - r.top) / r.height - 0.5).toFixed(3)));
  };
  return (
    <section className="hs" ref={ref} onMouseMove={move} onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
      aria-roledescription="carousel" aria-label="Aerial Vantage highlights"
      onTouchStart={(e) => { x0.current = e.touches[0].clientX; }}
      onTouchEnd={(e) => { if (x0.current === null) return; const d = e.changedTouches[0].clientX - x0.current; if (Math.abs(d) > 50) go(i + (d < 0 ? 1 : -1)); x0.current = null; }}>
      <div className="hs-grid" aria-hidden="true" />
      <div className="wrap hs-slides">
        {SLIDES.map((s, n) => (
          <div key={s.id} className={`hs-slide ${n === i ? "on" : ""}`} aria-hidden={n !== i}>
            <div className="hs-in">
              <div className="hs-txt">
                <span className="eyebrow light"><i className="dot" /> {s.eyebrow}</span>
                <h1>{n === i ? <Kinetic text={s.title} /> : s.title.replace(/\*/g, "")}</h1>
                <p>{s.text}</p>
                <div className="hs-cta">
                  <Link className="btn btn-p" href={s.cta[1]} tabIndex={n === i ? 0 : -1}>{s.cta[0]} <Ico name="arrow" size={18} /></Link>
                  <Link className="btn btn-gh" href={s.cta2[1]} tabIndex={n === i ? 0 : -1}>{s.cta2[0]}</Link>
                </div>
                {n === 0 && <ul className="hs-trust"><li><b>20+ yrs</b><span>aviation leadership</span></li><li><b>NASA</b><span>funded research roots</span></li><li><b>BVLOS</b><span>FAA waivers (per AV)</span></li></ul>}
              </div>
              <Visual id={s.id} />
            </div>
          </div>
        ))}
      </div>
      <div className="wrap hs-ctrl">
        <div className="hs-bars">
          {SLIDES.map((s, n) => (
            <button key={s.id} aria-label={`Slide ${n + 1}: ${s.eyebrow}`} onClick={() => go(n)} className={n === i ? "on" : n < i ? "done" : ""}>
              <span>{s.eyebrow.split(" · ")[0]}</span><i style={n === i && !paused && !reduced ? { animationDuration: `${MS}ms` } : undefined} />
            </button>
          ))}
        </div>
        <div className="hs-arrows"><button aria-label="Previous slide" onClick={() => go(i - 1)}>←</button><button aria-label="Next slide" onClick={() => go(i + 1)}>→</button></div>
      </div>
    </section>
  );
}
