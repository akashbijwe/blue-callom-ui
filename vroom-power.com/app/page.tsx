import Image from "next/image";
import Link from "next/link";
import Ico from "@/components/Ico";
import { CompareToggle, EfficiencyBars, MarketBars } from "@/components/Interactive";
import { Kinetic, Spot } from "@/components/Modern";
import { CountUp, Reveal } from "@/components/Motion";
import PowerConsole from "@/components/PowerConsole";
import { HOW, RECOGNITION, STATS, WHY } from "@/lib/data";

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-glow" aria-hidden="true" />
        <div className="wrap hero-in">
          <div className="hero-txt">
            <ul className="badges"><li>Patent-pending</li><li>Made in USA</li><li className="live"><i /> Now available</li></ul>
            <h1><Kinetic text="Power intelligence for the *energy-first* era." /></h1>
            <p>The VS3000 doesn&apos;t store energy and figure it out later. It figures it out first. Software-driven solar, battery-optional, up to 98% efficient.</p>
            <div className="hero-cta"><Link className="btn btn-o2" href="/get-a-quote">Get a quote <Ico name="arrow" size={18} /></Link><Link className="btn btn-gh" href="/vs3000">Meet the VS3000</Link></div>
          </div>
          <div className="hero-vis">
            <div className="sunrays" aria-hidden="true"><Ico name="sun" size={520} stroke={0.5} /></div>
            <div className="frame"><Image src="/img/unit.jpg" alt="Vroom Power VS3000 control center" fill sizes="(max-width:900px) 80vw, 440px" priority style={{ objectFit: "cover" }} /></div>
            <span className="fchip c1"><Ico name="plug" size={16} /> 4 AC outlets</span>
            <span className="fchip c2"><Ico name="bolt" size={16} /> Up to 3,000 W</span>
            <span className="fchip c3"><Ico name="battery" size={16} /> 0 batteries needed</span>
          </div>
        </div>
      </section>

      <section className="strip">
        <div className="wrap strip-g">
          {STATS.map((s) => (
            <div key={s.l}><b>{s.t ? s.t : <>{s.p}<CountUp to={s.v ?? 0} suffix={s.s ?? ""} /></>}</b><span>{s.l}</span></div>
          ))}
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <Reveal><span className="eyebrow">How Vroom does it</span><h2 className="h2"><Kinetic text="No battery. No permit. *No waiting.*" /></h2></Reveal>
          <div className="how">
            {HOW.map((h, n) => (
              <Reveal key={h.t} delay={n * 90}>
                <Spot className="hcard"><span className="hn">0{n + 1}</span><span className="hi"><Ico name={h.i} size={26} /></span><h3>{h.t}</h3><p>{h.d}</p></Spot>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="sec dark">
        <div className="wrap">
          <Reveal className="head2"><div><span className="eyebrow light">Try the console</span><h2 className="h2"><Kinetic text="Drag the sun. *Watch the power.*" /></h2></div>
            <p className="lead">Change the weather, switch kits and set the loads. The VS3000 serves your outlets in priority order and tells you what&apos;s waiting for sun.</p></Reveal>
          <Reveal delay={80}><PowerConsole /></Reveal>
        </div>
      </section>

      <section className="sec warm">
        <div className="wrap split">
          <Reveal>
            <span className="eyebrow">Solar-direct vs battery</span>
            <h2 className="h2"><Kinetic text="Skip the *most expensive part* of solar." /></h2>
            <p className="lead">Batteries and net-metering rules are the costliest parts of solar. Vroom routes power at the outlet instead, so more of the sun reaches your tools.</p>
            <EfficiencyBars />
          </Reveal>
          <Reveal delay={100}><CompareToggle /></Reveal>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <Reveal><span className="eyebrow">Markets</span><h2 className="h2"><Kinetic text="The gap between generators and *batteries.*" /></h2></Reveal>
          <Reveal delay={80}><MarketBars /></Reveal>
        </div>
      </section>

      <section className="sec ink">
        <div className="wrap split">
          <Reveal>
            <div className="photo"><Image src="/img/miter.jpg" alt="Running a miter saw from a trailer with Vroom solar" fill sizes="(max-width:900px) 100vw, 45vw" style={{ objectFit: "cover" }} /></div>
          </Reveal>
          <Reveal delay={100}>
            <span className="eyebrow light">Built in the field</span>
            <h2 className="h2"><Kinetic text="Born on *real job sites.*" /></h2>
            <p className="lead">The idea came from installing solar on commercial farms at Red Barn Solar. Plug your tools straight into the sun, from a trailer, a box truck or a barn.</p>
            <ul className="trust">{WHY.map((w) => <li key={w.t}><span><Ico name={w.i} size={20} /></span><div><b>{w.t}</b><small>{w.d}</small></div></li>)}</ul>
          </Reveal>
        </div>
      </section>

      <section className="sec">
        <div className="wrap split">
          <Reveal><span className="eyebrow">Recognition</span><h2 className="h2"><Kinetic text="Backed by the *people who test things.*" /></h2>
            <div className="logos"><Image src="/img/afwerx.png" alt="AFWERX" width={750} height={409} /><Image src="/img/class4.png" alt="Rice Alliance Clean Energy Accelerator Class 4, 2024" width={600} height={600} /></div></Reveal>
          <Reveal delay={100}><ul className="news">{RECOGNITION.map((r) => <li key={r}><Ico name="award" size={20} /><span>{r}</span></li>)}</ul>
            <Link className="lnk" href="/company">Meet the company <Ico name="arrow" size={16} /></Link></Reveal>
        </div>
      </section>

      <section className="cta">
        <div className="wrap cta-in">
          <div><h2><Kinetic text="Ready to plug into the *sun?*" /></h2><p>Your closest Authorized Dealer will prepare a quote.</p></div>
          <Link className="btn btn-w" href="/get-a-quote">Get a quote <Ico name="arrow" size={18} /></Link>
        </div>
      </section>
    </>
  );
}
