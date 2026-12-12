import Image from "next/image";
import Link from "next/link";
import Icon from "@/components/Icon";
import { CountUp, Reveal } from "@/components/Motion";
import { BookBar, Centres, CompareToggle, Coupon, Faq, PhoneMock, Pricing } from "@/components/Interactive";
import { Kinetic, ScrollSteps, Spot } from "@/components/Modern";
import { APP_ANDROID, APP_IOS, OFFERS, PRICES, SERVICES, STEPS, WA } from "@/lib/data";

const WORDS = ["PERC-free", "Hydrocarbon care", "Doorstep pickup", "Thane · Pune", "Zero odour", "Free delivery ₹500+", "Open 7 days"];

export default function Home() {
  return (
    <main>
      {/* HERO */}
      <section className="hx">
        <div className="aurora"><i className="a1" /><i className="a2" /><i className="a3" /></div>
        <div className="bubbles">{Array.from({ length: 16 }).map((_, i) => <i key={i} style={{ left: `${(i * 37) % 100}%`, width: 10 + ((i * 13) % 34), height: 10 + ((i * 13) % 34), animationDuration: `${9 + ((i * 5) % 9)}s`, animationDelay: `${-(i * 1.7)}s` }} />)}</div>
        <div className="wrap hxg">
          <div className="hx-copy">
            <span className="hx-pill"><i /> 6 years of eco-safe care · Thane &amp; Pune</span>
            <h1><Kinetic text="Care, not *chemicals." /></h1>
            <p className="hx-lead">PERC-free dry cleaning and laundry, collected and delivered to your door.</p>
            <div className="cta">
              <a className="btn btn-glow" href={WA("Hi Clezo, I would like to claim the 20% off first pickup.")} target="_blank" rel="noreferrer">Claim 20% off <Icon name="arrow" size={18} /></a>
              <Link className="btn btn-ghost" href="/services">Explore services</Link>
            </div>
            <div className="hx-proof"><div className="stars">{[0, 1, 2, 3, 4].map((i) => <Icon key={i} name="star" size={16} fill="currentColor" />)}</div><span><b>4.9</b> from 12,000+ households</span></div>
          </div>
          <div className="hx-vis">
            <svg className="ring" viewBox="0 0 200 200" aria-hidden="true"><defs><path id="c" d="M100 100 m-82 0 a82 82 0 1 1 164 0 a82 82 0 1 1 -164 0" /></defs><text><textPath href="#c">PERC-FREE ✦ ECO-SAFE ✦ DOORSTEP ✦ PERC-FREE ✦ ECO-SAFE ✦ DOORSTEP ✦</textPath></text></svg>
            <div className="orb"><Image src="/img/sweaters.webp" alt="Freshly cleaned, folded knitwear" fill priority sizes="(max-width:900px) 70vw, 420px" style={{ objectFit: "cover" }} /></div>
            <Spot tilt className="glass g1"><span className="dot" /><div><small>Pickup confirmed</small><b>Tomorrow · 10:00 AM</b></div></Spot>
            <Spot tilt className="glass g2"><small>Dry cleaning from</small><b>₹155</b></Spot>
            <Spot tilt className="glass g3"><Icon name="leaf" /><div><small>Hydrocarbon care</small><b>Zero chemical odour</b></div></Spot>
          </div>
        </div>
        <div className="giant-marq" aria-hidden="true"><div>{[...WORDS, ...WORDS].map((w, i) => <span key={i}>{w}</span>)}</div></div>
      </section>

      <div className="wrap"><Reveal><BookBar /></Reveal></div>

      {/* BENTO */}
      <section className="sec">
        <div className="wrap">
          <Reveal><div className="head"><span className="eyebrow">Why Clezo</span><h2>Everything your wardrobe needs, in one place.</h2></div></Reveal>
          <div className="bento2">
            <Reveal className="bA"><Spot className="tile tile-w"><span className="tag">The difference</span><h3>Gentler on fabrics. Safer for skin.</h3><p>Ordinary dry cleaning uses harsh petrochemical solvents. Clezo uses biodegradable hydrocarbon cleaning.</p><CompareToggle /></Spot></Reveal>
            <Reveal className="bB" delay={80}><Spot className="tile tile-c"><b className="bign"><CountUp to={6} suffix="+" /></b><span>years of eco-safe care</span></Spot></Reveal>
            <Reveal className="bC" delay={120}><Spot className="tile tile-img"><Image src="/img/basket.webp" alt="Laundry basket" fill sizes="25vw" style={{ objectFit: "cover" }} /><span className="cap">Individual wash drums, never mixed</span></Spot></Reveal>
            <Reveal className="bD" delay={100}><Spot className="tile tile-d"><span className="tag">Transparent pricing</span><ul className="prow">{PRICES.map((p) => <li key={p.n}><span>{p.n}</span><b>{p.p}<small> {p.u}</small></b></li>)}</ul></Spot></Reveal>
            <Reveal className="bE" delay={60}><Spot className="tile tile-w"><span className="tag">Doorstep in 3 steps</span><div className="mini3">{STEPS.map((s, i) => <div key={s.t}><span>0{i + 1}</span><b>{s.t}</b></div>)}</div></Spot></Reveal>
            <Reveal className="bF" delay={100}><Spot className="tile tile-m"><Icon name="pin" size={30} /><b className="bign2"><CountUp to={5} /></b><span>neighbourhood centres across Thane &amp; Pune</span></Spot></Reveal>
            <Reveal className="bG" delay={140}><Spot className="tile tile-o"><span className="tag">Welcome offer</span><b className="bign2">20% off</b><Coupon /></Spot></Reveal>
          </div>
        </div>
      </section>

      {/* SERVICES STACK */}
      <section className="sec dark stackwrap">
        <div className="wrap">
          <Reveal><div className="head"><span className="eyebrow">Six care verticals</span><h2>One doorstep. Six kinds of care.</h2></div></Reveal>
          <div className="stack">
            {SERVICES.map((s, i) => (
              <article key={s.slug} className={`sc t${i % 4}`} style={{ ["--i" as string]: i }}>
                <div className="sc-l">
                  <span className="sc-n">0{i + 1}</span>
                  <h3>{s.name}</h3><p>{s.short}</p>
                  <ul>{s.sections[0].items.slice(0, 3).map((t) => <li key={t}><Icon name="check" size={16} stroke={2.4} />{t}</li>)}</ul>
                  <div className="sc-f"><div><b>{s.price}</b><small>{s.priceNote}</small></div>
                    <div className="cta"><Link className="btn btn-glow sm" href={`/services/${s.slug}`}>Details</Link><a className="btn btn-ghost sm" href={WA(`Hi Clezo, I am inquiring about your ${s.name} service.`)} target="_blank" rel="noreferrer">WhatsApp</a></div></div>
                </div>
                <div className="sc-r">{s.img ? <Image src={s.img} alt={s.name} fill sizes="(max-width:900px) 90vw, 44vw" style={{ objectFit: "cover" }} /> : <div className="sc-ic"><Icon name={s.icon} size={150} stroke={1} /></div>}</div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS + APP */}
      <section className="sec">
        <div className="wrap pgx">
          <div className="pgx-l">
            <Reveal><span className="eyebrow">Track every step</span><h2>Clean clothes, fully in view.</h2><p className="body">Book in 60 seconds, watch each stage live, and get delivery to your door.</p>
              <div className="cta"><a className="btn btn-primary" href={APP_ANDROID} target="_blank" rel="noreferrer">Google Play</a><a className="btn btn-line" href={APP_IOS} target="_blank" rel="noreferrer">App Store</a></div></Reveal>
            <div className="phonewrap"><PhoneMock /></div>
          </div>
          <ScrollSteps steps={[...STEPS, { t: "Neatly packed & fresh", d: "Folded or on hangers, sanitised in individual wash drums, never mixed with other households." }]} />
        </div>
      </section>

      {/* PRICING */}
      <section className="sec mist">
        <div className="wrap">
          <Reveal><div className="head"><span className="eyebrow">Know before you book</span><h2>Honest prices. Free pickup above ₹500.</h2></div></Reveal>
          <Reveal delay={100}><Pricing /></Reveal>
        </div>
      </section>

      {/* OFFERS */}
      <section className="sec">
        <div className="wrap">
          <Reveal><div className="head"><span className="eyebrow">Member rewards</span><h2>Thoughtful savings on every order.</h2></div></Reveal>
          <div className="tickets">{OFFERS.map((o, i) => (
            <Reveal key={o.t} delay={i * 80}><Spot tilt className={`ticket k${i}`}><span className="tk-tag">{o.tag}</span><h4>{o.t}</h4><p>{o.d}</p></Spot></Reveal>
          ))}</div>
        </div>
      </section>

      {/* CENTRES */}
      <section className="sec mist">
        <div className="wrap">
          <Reveal><div className="head"><span className="eyebrow">Find your nearest centre</span><h2>Five neighbourhood stores.</h2></div></Reveal>
          <Reveal delay={100}><Centres light /></Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="sec">
        <div className="wrap narrow"><Reveal><div className="head"><span className="eyebrow">Fabric care questions</span><h2>Answers, in one place.</h2></div><Faq /></Reveal></div>
      </section>

      {/* CTA */}
      <section className="cta-x">
        <div className="aurora"><i className="a1" /><i className="a2" /></div>
        <div className="wrap"><Reveal><h2>Fresher clothes are<br />one message away.</h2><p>Book a free doorstep pickup in under a minute.</p>
          <div className="cta"><a className="btn btn-glow" href={WA("Hi Clezo, I would like to book a doorstep pickup.")} target="_blank" rel="noreferrer">Book on WhatsApp <Icon name="arrow" size={18} /></a><a className="btn btn-ghost" href="tel:7900004333">Call 79000 04333</a></div></Reveal></div>
      </section>
    </main>
  );
}
