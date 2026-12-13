"use client";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { SLIDES } from "@/lib/data";
import { Kinetic } from "./Modern";

const MS = 6500;

export default function HeroSlider() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const x0 = useRef<number | null>(null);
  const go = useCallback((n: number) => setI((n + SLIDES.length) % SLIDES.length), []);
  useEffect(() => { setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches); }, []);
  useEffect(() => {
    if (paused || reduced) return;
    const t = setTimeout(() => go(i + 1), MS);
    return () => clearTimeout(t);
  }, [i, paused, reduced, go]);
  return (
    <section className="hero" aria-roledescription="carousel" aria-label="E3 Energy Solution highlights"
      onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
      onTouchStart={(e) => { x0.current = e.touches[0].clientX; }}
      onTouchEnd={(e) => { if (x0.current === null) return; const d = e.changedTouches[0].clientX - x0.current; if (Math.abs(d) > 50) go(i + (d < 0 ? 1 : -1)); x0.current = null; }}>
      {SLIDES.map((s, n) => (
        <div key={s.title} className={`slide ${n === i ? "on" : ""}`} aria-hidden={n !== i}>
          <Image src={s.img} alt="" fill sizes="100vw" priority={n === 0} quality={70} style={{ objectFit: "cover" }} />
          <div className="shade" />
          <div className="wrap hero-in">
            <div className="hero-txt">
              <span className="eyebrow light">{s.eyebrow}</span>
              <h1>{n === i ? <Kinetic text={s.title} /> : s.title.replace("*", "")}</h1>
              <p>{s.text}</p>
              <div className="hero-cta">
                <Link className="btn btn-g" href={s.cta[1]}>{s.cta[0]}</Link>
                <Link className="btn btn-o" href="/contact?i=budget">Get budget pricing</Link>
              </div>
            </div>
            <div className="hero-stat"><b>{s.stat}</b><span>{s.statL}</span></div>
          </div>
        </div>
      ))}
      <div className="wrap hero-ctrl">
        <div className="bars">
          {SLIDES.map((s, n) => (
            <button key={s.title} aria-label={`Slide ${n + 1}`} onClick={() => go(n)} className={n === i ? "on" : n < i ? "done" : ""}>
              <i style={n === i && !paused && !reduced ? { animationDuration: `${MS}ms` } : undefined} />
            </button>
          ))}
        </div>
        <div className="arrows">
          <button aria-label="Previous" onClick={() => go(i - 1)}>←</button>
          <button aria-label="Next" onClick={() => go(i + 1)}>→</button>
        </div>
      </div>
    </section>
  );
}
