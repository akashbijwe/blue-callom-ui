import Image from "next/image";
import Link from "next/link";
import Ico from "@/components/Ico";
import { BookCard, Process, Projects, Reviews, ServiceGrid } from "@/components/Interactive";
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
            <span className="eyebrow">Home maintenance · Dubai · since {SITE.since}</span>
            <h1><Kinetic text="One call fixes *everything.*" /></h1>
            <p className="lead">AC, electrical, painting, plumbing, joinery, landscaping and full renovations. A trusted one-window solution for villas, apartments and offices across Dubai, with a Done Right Promise.</p>
            <div className="cta">
              <a className="btn btn-m" href={`tel:${SITE.tel}`}><Ico name="phone" size={18} /> {SITE.phone}</a>
              <Link className="btn btn-g" href="/services">Our services</Link>
            </div>
            <ul className="trust"><li><Ico name="check" size={18} stroke={2.4} /> 24/7 service</li><li><Ico name="check" size={18} stroke={2.4} /> Free consultation</li><li><Ico name="check" size={18} stroke={2.4} /> Licensed & insured</li></ul>
          </div>
          <div className="hs">
            <div className="hs-card"><Image src="/img/staff.jpg" alt="Fixwell technicians beside the company van" fill sizes="(max-width:900px) 92vw, 460px" priority style={{ objectFit: "cover", objectPosition: "50% 30%" }} /></div>
            <div className="hs-chip ca"><span><Ico name="star" size={18} /></span><div><b>{SITE.rating} on Google</b><small>{SITE.reviews} reviews</small></div></div>
            <div className="hs-chip cb"><span><Ico name="shield" size={18} /></span><div><b>Done Right Promise</b><small>on every job</small></div></div>
          </div>
        </div>
      </section>
      <div className="tick"><div className="tick-t">{[...TICK, ...TICK].map((t, i) => <span key={i}>{t}<i /></span>)}</div></div>

      <section className="sec"><div className="wrap">
        <Reveal className="head"><span className="eyebrow dk">What we fix</span><h2 className="h2"><Kinetic text="Every home service, *one team.*" /></h2><p className="lead dk">Tired of juggling multiple contractors? Tap a service to see what’s included.</p></Reveal>
        <Reveal><ServiceGrid /></Reveal>
      </div></section>

      <section className="sec dk"><div className="wrap split">
        <Reveal>
          <span className="eyebrow">Book in a minute</span>
          <h2 className="h2"><Kinetic text="Get a technician *at your door.*" /></h2>
          <p className="lead">Choose the service, leave your number, and our team calls you back. Prefer WhatsApp? Send the same details in one tap.</p>
          <ul className="why">{WHY.slice(0, 3).map(([ic, t, d]) => <li key={t}><span><Ico name={ic} size={20} /></span><div><b>{t}</b><small>{d}</small></div></li>)}</ul>
        </Reveal>
        <Reveal delay={100}><BookCard /></Reveal>
      </div></section>

      <section className="sec"><div className="wrap">
        <Reveal className="head center"><span className="eyebrow dk">Simple as ABC</span><h2 className="h2"><Kinetic text="How it *works.*" /></h2></Reveal>
        <Reveal><Process /></Reveal>
      </div></section>

      <section className="sec cream"><div className="wrap">
        <Reveal className="head"><span className="eyebrow dk">Recent work</span><h2 className="h2"><Kinetic text="Our maintenance *projects.*" /></h2></Reveal>
        <Reveal><Projects limit={6} /></Reveal>
        <div style={{ marginTop: 28 }}><Link className="btn btn-d" href="/projects">All projects <Ico name="arrow" size={18} /></Link></div>
      </div></section>

      <section className="sec plum"><div className="wrap">
        <div className="stg4">
          <div><b><CountUp to={920} suffix="+" /></b><span>happy clients</span></div>
          <div><b><CountUp to={120} /></b><span>projects finished</span></div>
          <div><b><CountUp to={80} suffix="+" /></b><span>team members</span></div>
          <div><b><CountUp to={99} suffix=".1%" /></b><span>customer satisfaction</span></div>
        </div>
      </div></section>

      <section className="sec"><div className="wrap split">
        <Reveal>
          <span className="eyebrow dk">Google reviews</span>
          <h2 className="h2"><Kinetic text="Our satisfied *customers.*" /></h2>
          <div className="rate"><b>{SITE.rating}</b><div><div className="stars">★★★★★</div><small>Based on {SITE.reviews} Google reviews</small></div></div>
          <p className="lead dk">Punctual, tidy and reliable: that is what customers tell us about the Fixwell team.</p>
        </Reveal>
        <Reveal delay={100}><Reviews /></Reveal>
      </div></section>

      <section className="sec cream"><div className="wrap split">
        <Reveal><div className="pools"><Image src="/img/hero.jpg" alt="Technician with tools and hard hat" fill sizes="(max-width:900px) 92vw, 560px" style={{ objectFit: "cover" }} /><div className="pools-c"><b>Annual maintenance packages</b><small>Keep your home healthy all year</small></div></div></Reveal>
        <Reveal delay={100}>
          <span className="eyebrow dk">Home maintenance packages</span>
          <h2 className="h2"><Kinetic text="Keep your home healthy, *all year.*" /></h2>
          <p className="lead dk">Our annual maintenance packages are designed so that every aspect of your property stays in prime condition. Choose an annual package or a single service: we guarantee your satisfaction.</p>
          <div className="cta" style={{ margin: "20px 0 0" }}><Link className="btn btn-d" href="/contact#book">Ask about packages <Ico name="arrow" size={18} /></Link></div>
        </Reveal>
      </div></section>
      <ContactCTA />
    </main>
  );
}
