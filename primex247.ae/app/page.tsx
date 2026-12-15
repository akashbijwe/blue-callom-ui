import Image from "next/image";
import Link from "next/link";
import Ico from "@/components/Ico";
import { Compare, HeroStage, Process, ServiceExplorer } from "@/components/Interactive";
import { Kinetic } from "@/components/Modern";
import { CountUp, Reveal } from "@/components/Motion";
import { ContactCTA } from "@/components/Sections";
import { SITE, TICK, WHY } from "@/lib/data";

export default function Home() {
  return (
    <main>
      <section className="hero">
        <div className="wrap hero-g">
          <div>
            <span className="eyebrow">Building & renovation · Dubai</span>
            <h1><Kinetic text="Home and office renovation, *done properly.*" /></h1>
            <p className="lead">Residential and commercial turnkey renovation, from design to completion: villas, apartments, kitchens, bathrooms, offices, pools and landscaping across Dubai, Sharjah and Abu Dhabi.</p>
            <div className="cta">
              <Link className="btn btn-m" href="/contact#quote">Get a free quote <Ico name="arrow" size={18} /></Link>
              <Link className="btn btn-g" href="/services">Explore services</Link>
            </div>
            <ul className="trust"><li><Ico name="check" size={18} stroke={2.4} /> Free quotation</li><li><Ico name="check" size={18} stroke={2.4} /> Design & build</li><li><Ico name="check" size={18} stroke={2.4} /> Dubai, Sharjah, Abu Dhabi</li></ul>
          </div>
          <HeroStage />
        </div>
      </section>
      <div className="tick"><div className="tick-t">{[...TICK, ...TICK].map((t, i) => <span key={i}>{t}<i /></span>)}</div></div>

      <section className="sec"><div className="wrap split">
        <Reveal>
          <span className="eyebrow dk">Primex Renovation</span>
          <h2 className="h2"><Kinetic text="Your space, *exactly the way you want it.*" /></h2>
          <p className="lead dk">We are a friendly, expert crew specialising in full and phase-by-phase renovations and extensions. We work with you to create ideas and reach the result you want, with the right joiners, plumbers, electricians and craftsmen on every job.</p>
          <p className="lead dk">Our project managers guide you through every stage, from preliminary ideas to completion and handover.</p>
          <Link className="btn btn-d" href="/about">About Primex <Ico name="arrow" size={18} /></Link>
        </Reveal>
        <Reveal delay={100}><div className="stg">
          <div><b><CountUp to={30} suffix="+" /></b><span>years of British landscaping heritage</span></div>
          <div><b><CountUp to={25} suffix="+" /></b><span>years in pool design & services</span></div>
          <div><b><CountUp to={1500} suffix="+" /></b><span>outdoor projects completed</span></div>
          <div><b><CountUp to={3} /></b><span>emirates served: Dubai, Sharjah, Abu Dhabi</span></div>
        </div></Reveal>
      </div></section>

      <section className="sec cream"><div className="wrap">
        <Reveal className="head"><span className="eyebrow dk">What we do</span><h2 className="h2"><Kinetic text="Every trade, *one team.*" /></h2><p className="lead dk">Browse our services, pick what you need and send a quote request in a few taps.</p></Reveal>
        <Reveal><ServiceExplorer /></Reveal>
      </div></section>

      <section className="sec dk"><div className="wrap split">
        <Reveal>
          <span className="eyebrow">See the transformation</span>
          <h2 className="h2"><Kinetic text="From site to *finished space.*" /></h2>
          <p className="lead">Drag the handle to compare a space during works with the finished result. Illustrative imagery.</p>
          <ul className="why">{WHY.slice(0, 3).map(([ic, t, d]) => <li key={t}><span><Ico name={ic} size={20} /></span><div><b>{t}</b><small>{d}</small></div></li>)}</ul>
        </Reveal>
        <Reveal delay={100}><Compare /></Reveal>
      </div></section>

      <section className="sec"><div className="wrap">
        <Reveal className="head center"><span className="eyebrow dk">How a project runs</span><h2 className="h2"><Kinetic text="From first idea to *final walkthrough.*" /></h2></Reveal>
        <Reveal><Process /></Reveal>
      </div></section>

      <section className="sec cream"><div className="wrap split">
        <Reveal><div className="pools"><Image src="/img/pool.jpg" alt="Swimming pool with a garden view" fill sizes="(max-width:900px) 92vw, 560px" style={{ objectFit: "cover" }} /><div className="pools-c"><b>Primex Landscaping & Pools</b><small>Design & build, approvals, maintenance</small></div></div></Reveal>
        <Reveal delay={100}>
          <span className="eyebrow dk">Outdoors</span>
          <h2 className="h2"><Kinetic text="Pools and gardens, *designed to last.*" /></h2>
          <p className="lead dk">Full-service design and build, authority approvals, maintenance and renovation of swimming pools and landscaping, backed by over 25 years in pools and 30+ years of British landscaping expertise.</p>
          <div className="cta" style={{ margin: "20px 0 0" }}><Link className="btn btn-d" href="/services#pools-landscaping">Pools & landscaping <Ico name="arrow" size={18} /></Link><a className="btn btn-w2" href={SITE.wa} target="_blank" rel="noopener">WhatsApp us</a></div>
        </Reveal>
      </div></section>

      <section className="sec plum"><div className="wrap">
        <Reveal className="head center"><span className="eyebrow">Why Primex</span><h2 className="h2"><Kinetic text="A partner who *sees it through.*" /></h2></Reveal>
        <div className="vals">{WHY.map(([ic, t, d], i) => <Reveal key={t} delay={i * 80}><div className="val"><span><Ico name={ic} size={30} /></span><h3>{t}</h3><p>{d}</p></div></Reveal>)}</div>
      </div></section>
      <ContactCTA />
    </main>
  );
}
