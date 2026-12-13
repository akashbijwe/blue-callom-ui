"use client";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { WA } from "@/lib/data";
import Icon from "./Icon";
import { Kinetic } from "./Modern";

const SLIDES = [
  { k: "Spotless clothes, *revived.", tag: "Free pickup & drop · Open 7 days", d: "Adorning your style with spotless clothes. Dry cleaning and laundry at the most affordable prices, picked up and delivered to your door.", img: "laundry", big: "100%", cta: "Book now", msg: "Hi Revivo, I would like to book a pickup.", name: "Laundry", c1: ["Free pickup", "gift"], c2: ["Open 7 days", "clock"] },
  { k: "20% off your *first dry clean.", tag: "Dry Cleaning", d: "Suits, blazers, sarees and more, cleaned with German eco-friendly solutions and steam pressed to perfection.", img: "dryclean", big: "20%", cta: "Claim 20% off", msg: "Hi Revivo, I would like to claim the 20% off dry cleaning offer.", name: "Dry Cleaning", c1: ["Organic chemicals", "leaf"], c2: ["20% OFF", "gift"] },
  { k: "25% off *shoe care.", tag: "Shoe Care", d: "Give your sneakers and formals a fresh start. 2 shoes cleaned at ₹700 (+ GST), with doorstep pickup.", img: "", big: "25%", cta: "Book shoe care", msg: "Hi Revivo, I would like to book shoe care with the 25% off offer.", name: "Shoe Care", c1: ["2 shoes ₹700", "tag"], c2: ["25% OFF", "gift"] },
  { k: "Wedding wear, *treated royally.", tag: "Premium Laundry", d: "Designer labels, couture, lehengas and luxury garments get specialist care, priced after in-store assessment.", img: "premium", big: "VIP", cta: "Book premium care", msg: "Hi Revivo, I would like to book premium laundry for a special outfit.", name: "Premium", c1: ["Expert handling", "star"], c2: ["Premium packing", "bag"] },
  { k: "Carpets & sofas, *fresh again.", tag: "Home Care", d: "Carpets, upholstery, curtains and blankets deep cleaned, from ₹42 per sq ft for carpets.", img: "carpet", big: "₹42", cta: "Book home care", msg: "Hi Revivo, I would like to book carpet and upholstery cleaning.", name: "Home Care", c1: ["Carpet ₹42/sq ft", "sofa"], c2: ["Pickup & drop", "clock"] },
];
const MS = 6000;

export default function HeroSlider() {
  const [i, setI] = useState(0);
  const [hold, setHold] = useState(false);
  const [auto, setAuto] = useState(true);
  const tx = useRef(0);
  useEffect(() => { if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setAuto(false); }, []);
  useEffect(() => {
    if (!auto || hold) return;
    const t = setTimeout(() => setI((n) => (n + 1) % SLIDES.length), MS);
    return () => clearTimeout(t);
  }, [i, auto, hold]);
  const go = useCallback((n: number) => setI((n + SLIDES.length) % SLIDES.length), []);
  const s = SLIDES[i];
  return (
    <div className="hs" onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)}
      onTouchStart={(e) => { tx.current = e.touches[0].clientX; }}
      onTouchEnd={(e) => { const d = e.changedTouches[0].clientX - tx.current; if (Math.abs(d) > 50) go(i + (d < 0 ? 1 : -1)); }}>
      <div className="big-n" aria-hidden="true" key={`b${i}`}>{s.big}</div>
      <div className="wrap hgrid">
        <div className="hs-text" key={i}>
          <span className="pill"><i /> {s.tag}</span>
          <h1><Kinetic text={s.k} /></h1>
          <p className="lead">{s.d}</p>
          <div className="cta"><a className="btn btn-primary" href={WA(s.msg)} target="_blank" rel="noreferrer">{s.cta} <Icon name="arrow" size={18} /></a><Link className="btn btn-ghost" href="/pricing">See pricing</Link></div>
        </div>
        <div className="hero-vis">
          <div className="arch">
            {SLIDES.map((x, n) => (
              <div key={x.name} className={`hs-img ${n === i ? "on" : ""}`} aria-hidden={n !== i}>
                {x.img ? <Image src={`/img/${x.img}.webp`} alt="" fill sizes="(max-width:900px) 90vw,440px" priority={n === 0} style={{ objectFit: "cover" }} /> : <div className="hs-shoe"><Icon name="shoe" size={170} stroke={1} /><b>25%</b></div>}
              </div>
            ))}
          </div>
          <div className="fc f1" key={`f1${i}`}><Icon name={s.c1[1]} /><span><small>{s.name}</small><b>{s.c1[0]}</b></span></div>
          <div className="fc f2" key={`f2${i}`}><Icon name={s.c2[1]} /><span><small>Revivo</small><b>{s.c2[0]}</b></span></div>
        </div>
      </div>
      <div className="wrap hs-ctrl">
        <div className="hs-dots">{SLIDES.map((x, n) => (
          <button key={x.name} className={n === i ? "on" : ""} onClick={() => go(n)} aria-label={`Slide ${n + 1}: ${x.name}`}><em>0{n + 1}</em><span>{x.name}</span><i>{n === i && auto && <u key={`p${i}`} style={{ animationDuration: `${MS}ms`, animationPlayState: hold ? "paused" : "running" }} />}</i></button>
        ))}</div>
        <div className="hs-arrows"><button onClick={() => go(i - 1)} aria-label="Previous slide"><Icon name="arrow" size={20} /></button><button onClick={() => go(i + 1)} aria-label="Next slide"><Icon name="arrow" size={20} /></button></div>
      </div>
    </div>
  );
}
