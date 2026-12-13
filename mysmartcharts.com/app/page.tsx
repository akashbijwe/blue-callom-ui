import Image from "next/image";
import Link from "next/link";
import Ico from "@/components/Ico";
import { HeroCards, NotesToVisual, PatientDemo } from "@/components/Demo";
import { RoleTabs } from "@/components/Interactive";
import { Kinetic, ScrollSteps, Spot } from "@/components/Modern";
import { CountUp, Reveal } from "@/components/Motion";
import { BAND, BENEFITS, FEATURES, NSF_URL, STATS, STEPS } from "@/lib/data";

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="blob b1" aria-hidden="true" /><div className="blob b2" aria-hidden="true" />
        <div className="wrap hero-in">
          <div className="hero-txt">
            <span className="eyebrow"><Ico name="activity" size={16} /> Faster insights. Smarter decisions.</span>
            <h1><Kinetic text="Turn therapy notes into *discharge decisions.*" /></h1>
            <p>AI-powered visuals that turn complex rehabilitation notes into clear, data-backed discharge decisions, all on one page, from admission to discharge.</p>
            <div className="hero-cta"><Link className="btn btn-p" href="/contact">Book a discovery call <Ico name="arrow" size={18} /></Link><Link className="btn btn-o" href="/product">See it in action</Link></div>
            <ul className="hero-trust"><li><Ico name="shield" size={18} /> HIPAA</li><li><Ico name="lock" size={18} /> SOC 2</li><li><Ico name="check" size={18} stroke={2.4} /> NSF award</li></ul>
          </div>
          <div className="hero-vis">
            <div className="hv-photo"><Image src="/img/rehab.jpg" alt="Patient in robotic-assisted rehabilitation therapy" fill sizes="(max-width:900px) 92vw, 560px" priority style={{ objectFit: "cover", objectPosition: "40% 50%" }} /></div>
            <HeroCards />
          </div>
        </div>
      </section>

      <section className="band" aria-label="Trust and compliance"><div className="band-t">{[...BAND, ...BAND].map((b, n) => <span key={n} aria-hidden={n >= BAND.length}><i />{b}</span>)}</div></section>

      <section className="sec dk dots">
        <div className="wrap split">
          <Reveal>
            <span className="eyebrow">The problem</span>
            <h2 className="h2"><Kinetic text="The answer is in the notes. *Nobody has time to read them.*" /></h2>
            <p className="lead">Discharge delays cost hospitals millions. The top predictor of discharge location, rehab data, is buried in long therapy notes, which slows coordination and drives denials.</p>
          </Reveal>
          <Reveal delay={100}><NotesToVisual /></Reveal>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <Reveal><span className="eyebrow">What you get</span><h2 className="h2"><Kinetic text="Rehabilitation data, *made simple.*" /></h2></Reveal>
          <div className="bento">
            {FEATURES.map((f, n) => (
              <Reveal key={f.t} delay={n * 80} className={`bt bt${n + 1}`}>
                <Spot className="bcard2" tilt><span className="bn">0{n + 1}</span><span className="fi2"><Ico name={f.i} size={28} /></span><h3>{f.t}</h3><p>{f.d}</p></Spot>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="sec aqua">
        <div className="wrap">
          <Reveal className="head2"><div><span className="eyebrow">Try it</span><h2 className="h2"><Kinetic text="Scrub through a *patient&apos;s recovery.*" /></h2></div>
            <p className="lead">Drag the session slider, click a ring to filter a goal, hover the chart. Sample data only.</p></Reveal>
          <Reveal delay={80}><PatientDemo /></Reveal>
        </div>
      </section>

      <section className="sec dk stat-sec">
        <div className="wrap">
          <Reveal><span className="eyebrow lt">Results reported by SMARTCharts</span><h2 className="h2"><Kinetic text="Faster. *More confident.* Useful." /></h2></Reveal>
          <div className="stats">{STATS.map((s, n) => <Reveal key={s.l} delay={n * 90}><div className="stat"><b><CountUp to={s.v} suffix={s.s} /></b><span>{s.l}</span></div></Reveal>)}</div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <Reveal><span className="eyebrow">Why teams choose it</span><h2 className="h2"><Kinetic text="Every role sees the *same picture.*" /></h2></Reveal>
          <Reveal delay={80}><RoleTabs /></Reveal>
          <div className="bens">
            {BENEFITS.map((b, n) => (
              <Reveal key={b.t} delay={n * 70}><Spot className="bcard"><Image src={b.img} alt="" width={64} height={64} /><h3>{b.t}</h3><p>{b.d}</p></Spot></Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="sec dk dots">
        <div className="wrap split">
          <Reveal><span className="eyebrow">How it works</span><h2 className="h2"><Kinetic text="From buried notes to *one clear page.*" /></h2><ScrollSteps steps={STEPS} /></Reveal>
          <Reveal delay={100}><div className="photo"><Image src="/img/ehr.png" alt="EHR pages transformed into a SMARTCharts visualization" fill sizes="(max-width:900px) 100vw, 45vw" style={{ objectFit: "contain", padding: 18, background: "#fff" }} /></div></Reveal>
        </div>
      </section>

      <section className="sec">
        <div className="wrap split">
          <Reveal><div className="photo"><Image src="/img/rehab.jpg" alt="Patient in rehabilitation therapy" fill sizes="(max-width:900px) 100vw, 45vw" style={{ objectFit: "cover" }} /></div></Reveal>
          <Reveal delay={100}>
            <span className="eyebrow">Trust</span><h2 className="h2"><Kinetic text="Built for *protected* health data." /></h2>
            <p className="lead">Protected health information is encrypted in transit and at rest, access is role-based with MFA, and SMARTCharts signs BAAs. It does not sell personal or healthcare data.</p>
            <div className="hero-cta"><Link className="btn btn-p" href="/security">Security &amp; compliance <Ico name="arrow" size={18} /></Link><a className="btn btn-o" href={NSF_URL} target="_blank" rel="noreferrer">NSF award</a></div>
          </Reveal>
        </div>
      </section>

      <section className="cta"><div className="wrap cta-in"><div><h2><Kinetic text="See SMARTCharts *in action.*" /></h2><p>Book a discovery call and see your rehab data as one clear page.</p></div><Link className="btn btn-w" href="/contact">Book a discovery call <Ico name="arrow" size={18} /></Link></div></section>
    </>
  );
}
