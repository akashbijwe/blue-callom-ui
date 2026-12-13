"use client";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import Ico from "./Ico";
import { Kinetic } from "./Modern";

const PATH = "M40 380 C 100 320, 120 350, 170 270 S 250 190, 300 240 S 370 330, 430 200 S 470 110, 490 70";
const WPS: [number, number][] = [[40, 380], [170, 270], [300, 240], [430, 200], [490, 70]];

export default function HeroStage() {
  const ref = useRef<HTMLElement>(null);
  const move = (e: React.MouseEvent) => {
    const el = ref.current; if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--px", String(((e.clientX - r.left) / r.width - 0.5).toFixed(3)));
    el.style.setProperty("--py", String(((e.clientY - r.top) / r.height - 0.5).toFixed(3)));
  };
  return (
    <section className="hs" ref={ref} onMouseMove={move}>
      <div className="hs-grid" aria-hidden="true" />
      <div className="wrap hs-in">
        <div className="hs-txt">
          <span className="eyebrow light"><i className="dot" /> Drone management platform</span>
          <h1><Kinetic text="Accelerating business value with *drone data." /></h1>
          <p>Aerial Vantage turns aerial imagery into decisions. One platform to plan missions, manage data and apply AI, backed by decades of aviation experience.</p>
          <div className="hs-cta">
            <Link className="btn btn-p" href="/contact">Schedule a demo <Ico name="arrow" size={18} /></Link>
            <Link className="btn btn-gh" href="/platform">Explore the platform</Link>
          </div>
          <ul className="hs-trust"><li><b>20+ yrs</b><span>aviation leadership</span></li><li><b>NASA</b><span>funded research roots</span></li><li><b>BVLOS</b><span>FAA waivers (per AV)</span></li></ul>
        </div>
        <div className="hs-vis" aria-hidden="true">
          <div className="radar">
            <svg viewBox="0 0 520 440" className="rsvg">
              <defs>
                <linearGradient id="rt" x1="0" x2="1"><stop offset="0" stopColor="#6f7bff" /><stop offset="1" stopColor="#ff8a4d" /></linearGradient>
              </defs>
              {[0, 1, 2, 3, 4, 5].map((n) => <line key={`h${n}`} x1="0" x2="520" y1={n * 88} y2={n * 88} stroke="#ffffff" strokeOpacity=".06" />)}
              {[0, 1, 2, 3, 4, 5, 6].map((n) => <line key={`v${n}`} y1="0" y2="440" x1={n * 87} x2={n * 87} stroke="#ffffff" strokeOpacity=".06" />)}
              <polygon points="70,60 210,40 240,150 90,170" fill="#4452ff" fillOpacity=".14" stroke="#6f7bff" strokeOpacity=".45" />
              <polygon points="260,300 420,280 440,400 280,410" fill="#4452ff" fillOpacity=".14" stroke="#6f7bff" strokeOpacity=".45" />
              <circle cx="330" cy="120" r="52" fill="#ff6a2b" fillOpacity=".1" stroke="#ff6a2b" strokeDasharray="5 5" />
              <text x="330" y="124" textAnchor="middle" fill="#ffb08a" fontSize="11" fontFamily="var(--font-mono)">RESTRICTED</text>
              <path d={PATH} fill="none" stroke="url(#rt)" strokeWidth="3" strokeLinecap="round" className="route" />
              {WPS.map(([x, y], n) => (
                <g key={n}><circle cx={x} cy={y} r="14" className="pulse" style={{ animationDelay: `${n * 0.4}s` }} /><circle cx={x} cy={y} r="5" fill="#fff" /></g>
              ))}
              <circle r="6" fill="#ff8a4d"><animateMotion dur="9s" repeatCount="indefinite" path={PATH} /></circle>
            </svg>
            <div className="huds"><span className="hud">ALT <b>118 m</b></span><span className="hud">BAT <b>87%</b></span><span className="hud">WP <b>04 / 09</b></span></div>
            <span className="hud-note">Simulated telemetry</span>
          </div>
          <div className="drone"><Image src="/img/drone-cut.png" alt="" width={1000} height={239} priority sizes="640px" /></div>
        </div>
      </div>
    </section>
  );
}
