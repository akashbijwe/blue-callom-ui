"use client";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import Icon from "./Icon";
import { Swirl } from "./Interactive";
import { Kinetic } from "./Modern";

const FLAV = [["Vanilla", "#f5e3b3", "#e9c97a"], ["Strawberry", "#ffd1dc", "#ff9fb8"], ["Blue raspberry", "#bfe9ff", "#6cc3f5"], ["Lime", "#d8f3c9", "#8fd66b"]];

const SLIDES = [
  { n: "Overview", k: "Perfect soft serve. No *hassles.", t: "Patented soft serve technology", d: "Soft-serve and frozen-drink machines that need no disassembly and no cleaning. Safer product, more uptime, more revenue.", cta: ["I want Cremmjoy", "/contact?i=machine"], cta2: ["See how it works", "/technology"] },
  { n: "No cleaning", k: "No disassembly. No *cleaning.", t: "Sealed, disposable packaging", d: "The liquid mix stays in specially designed packaging from the first reservoir to the final dispense, so it never touches the machine's mechanical parts.", cta: ["See the technology", "/technology"], cta2: ["Talk to us", "/contact?i=machine"] },
  { n: "Flavours", k: "Switch flavours in *minutes.", t: "One machine, endless menus", d: "Move between ice cream, frozen yogurt and frozen beverages in minutes and serve more of what customers want.", cta: ["Explore the menu", "#menu"], cta2: ["I want Cremmjoy", "/contact?i=machine"] },
  { n: "Savings", k: "Stop paying for the *teardown.", t: "Up to $10,000+ per machine, per year", d: "Cremmjoy states that conventional cleaning can cost operators $10,000 or more per machine each year. Eliminate it.", cta: ["Estimate your savings", "#savings"], cta2: ["I want Cremmjoy", "/contact?i=machine"] },
  { n: "Patented", k: "Protected by *patents worldwide.", t: "US, Europe, China and Japan", d: "A patented freezing process, protected by US and international patents with more pending.", cta: ["View patents", "/patents"], cta2: ["Become a distributor", "/distributors"] },
];
const MS = 6500;

function Visual({ i, fl }: { i: number; fl: number }) {
  const f = FLAV[fl];
  if (i === 0) return (<>
    <div className="v-orb d1" />
    <div className="v-card mach d2"><Image src="/img/machine.webp" alt="Cremmjoy Gen 3 soft serve machine" fill sizes="(max-width:900px) 60vw,300px" priority style={{ objectFit: "cover" }} /></div>
    <div className="v-card conec d3"><Image src="/img/cone.webp" alt="Cremmjoy soft serve cone" fill sizes="180px" style={{ objectFit: "cover" }} /></div>
    <div className="chipf c1 d3"><Icon name="shield" size={18} /> No disassembly</div>
    <div className="chipf c2 d2"><Icon name="bolt" size={18} /> Flavour change in minutes</div>
  </>);
  if (i === 1) return (<>
    <div className="v-orb d1" />
    <div className="v-card bigcone d2"><Image src="/img/cone.webp" alt="" fill sizes="340px" style={{ objectFit: "cover" }} /></div>
    <div className="orbit"><span style={{ ["--a" as string]: "0deg" }}><em><Icon name="shield" size={16} />No disassembly</em></span><span style={{ ["--a" as string]: "120deg" }}><em><Icon name="drop" size={16} />No cleaning</em></span><span style={{ ["--a" as string]: "240deg" }}><em><Icon name="check" size={16} />No sanitising</em></span></div>
  </>);
  if (i === 2) return (<>
    <div className="v-orb d1" style={{ background: `radial-gradient(circle at 35% 30%, ${f[1]}55, ${f[2]}88)` }} />
    <div className="swwrap d2"><Swirl c={f[1]} c2={f[2]} /></div>
    <div className="flv d3">{FLAV.map((x, n) => <i key={x[0]} className={n === fl ? "on" : ""} style={{ background: x[2] }} />)}<b>{f[0]}</b></div>
    <div className="chipf c1 d3"><Icon name="bolt" size={18} /> Switch in minutes</div>
  </>);
  if (i === 3) return (<>
    <div className="v-orb d1" />
    <div className="gauge d2">
      <svg viewBox="0 0 200 200" aria-hidden="true"><defs><linearGradient id="gg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#7fccf7" /><stop offset=".6" stopColor="#7b4fd8" /><stop offset="1" stopColor="#ff2aea" /></linearGradient></defs><circle cx="100" cy="100" r="86" className="g-bg" /><circle cx="100" cy="100" r="86" className="g-fg" stroke="url(#gg)" /></svg>
      <div className="g-in"><small>Conventional cleaning, per machine</small><b>$10,000<span>+</span></b><small>every year</small></div>
    </div>
    <div className="chipf c1 d3"><Icon name="dollar" size={18} /> Eliminated with Cremmjoy</div>
  </>);
  return (<>
    <div className="v-orb d1" />
    <div className="pfan">
      {[["US", "12,336,550"], ["EU", "EP4171254"], ["CN", "ZL202080026942.0"], ["JP", "7920323"]].map((x, n) => (
        <div key={x[0]} className="pf" style={{ ["--n" as string]: n }}><b>{x[0]}</b><span>{x[1]}</span><Icon name="award" size={20} /></div>
      ))}
    </div>
  </>);
}

export default function HeroSlider() {
  const [i, setI] = useState(0);
  const [hold, setHold] = useState(false);
  const [auto, setAuto] = useState(true);
  const [fl, setFl] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const tx = useRef(0);
  useEffect(() => { // eslint-disable-next-line react-hooks/set-state-in-effect
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setAuto(false);
  }, []);
  useEffect(() => {
    if (!auto || hold) return;
    const t = setTimeout(() => setI((n) => (n + 1) % SLIDES.length), MS);
    return () => clearTimeout(t);
  }, [i, auto, hold]);
  useEffect(() => { if (i !== 2) return; const t = setInterval(() => setFl((n) => (n + 1) % FLAV.length), 1500); return () => clearInterval(t); }, [i]);
  const go = useCallback((n: number) => setI((n + SLIDES.length) % SLIDES.length), []);
  const move = (e: React.MouseEvent) => {
    const el = root.current; if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--px", String((e.clientX - r.left) / r.width - 0.5));
    el.style.setProperty("--py", String((e.clientY - r.top) / r.height - 0.5));
  };
  const s = SLIDES[i];
  return (
    <div ref={root} className="hs" onMouseMove={move} onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)}
      onTouchStart={(e) => { tx.current = e.touches[0].clientX; }}
      onTouchEnd={(e) => { const d = e.changedTouches[0].clientX - tx.current; if (Math.abs(d) > 50) go(i + (d < 0 ? 1 : -1)); }}>
      <div className="hs-glow g1" /><div className="hs-glow g2" /><div className="hs-grid" />
      <div className="wrap hgrid">
        <div className="hs-text" key={i}>
          <span className="pill"><i /> {s.t}</span>
          <h1><Kinetic text={s.k} /></h1>
          <p className="lead">{s.d}</p>
          <div className="cta"><Link className="btn btn-grad" href={s.cta[1]}>{s.cta[0]} <Icon name="arrow" size={18} /></Link><Link className="btn btn-ghost" href={s.cta2[1]}>{s.cta2[0]}</Link></div>
        </div>
        <div className="hs-vis">
          {SLIDES.map((x, n) => (
            <div key={x.n} className={`hs-slide ${n === i ? "on" : ""}`} aria-hidden={n !== i}>{(n === i || Math.abs(n - i) === 1 || (i === 0 && n === SLIDES.length - 1)) && <Visual i={n} fl={fl} />}</div>
          ))}
        </div>
      </div>
      <div className="wrap hs-ctrl">
        <div className="hs-dots">{SLIDES.map((x, n) => (
          <button key={x.n} className={n === i ? "on" : ""} onClick={() => go(n)} aria-label={`Slide ${n + 1}: ${x.n}`}><em>0{n + 1}</em><span>{x.n}</span><i>{n === i && auto && <u key={`p${i}`} style={{ animationDuration: `${MS}ms`, animationPlayState: hold ? "paused" : "running" }} />}</i></button>
        ))}</div>
        <div className="hs-arrows"><button onClick={() => go(i - 1)} aria-label="Previous slide"><Icon name="arrow" size={20} /></button><button onClick={() => go(i + 1)} aria-label="Next slide"><Icon name="arrow" size={20} /></button></div>
      </div>
    </div>
  );
}
