import Image from "next/image";
import Link from "next/link";
import Ico from "@/components/Ico";
import { Compare, Process, ServiceIndex } from "@/components/Interactive";
import { Kinetic } from "@/components/Modern";
import { Reveal } from "@/components/Motion";
import { ContactCTA } from "@/components/Sections";
import { SITE, TICK, WHY } from "@/lib/data";

export default function Home() {
  return (
    <main>
      <section className="hero">
        <div className="wrap hero-g">
          <div className="hero-t">
            <span className="eyebrow">Primex Renovation · Dubai · Sharjah · Abu Dhabi</span>
            <h1><Kinetic text="We renovate *how you live* and work." /></h1>
            <p className="lead">Residential and commercial turnkey renovation, from design to the final walkthrough. Villas, kitchens, bathrooms, offices, pools and gardens, handled by one accountable team.</p>
            <div className="cta">
              <Link className="btn btn-m" href="/contact#quote">Get a free quote <Ico name="arrow" size={18} /></Link>
              <Link className="btn btn-ln" href="/services">See what we do</Link>
            </div>
          </div>
          <div className="hero-v">
            <div className="arch"><Image src="/img/h1.jpg" alt="Bright, modern renovated living room" fill sizes="(max-width:1000px) 80vw, 520px" priority style={{ objectFit: "cover" }} /></div>
            <div className="arch-o" aria-hidden="true" />
            <div className="dot"><Image src="/img/kitchen.jpg" alt="Renovated kitchen" fill sizes="220px" style={{ objectFit: "cover" }} /></div>
            <div className="seal" aria-hidden="true">
              <svg viewBox="0 0 120 120"><defs><path id="c" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" /></defs><text><textPath href="#c">• Free quotation • Design & build </textPath></text></svg>
              <Ico name="home" size={30} />
            </div>
          </div>
        </div>
        <div className="wrap hero-b">
          <div><b>30+</b><span>years of British landscaping heritage</span></div>
          <div><b>25+</b><span>years in pool design & services</span></div>
          <div><b>1,500+</b><span>outdoor projects completed</span></div>
          <div><b>3</b><span>emirates: Dubai, Sharjah, Abu Dhabi</span></div>
        </div>
      </section>

      <div className="mq" aria-hidden="true"><div className="mq-t">{[...TICK, ...TICK].map((t, i) => <span key={i}>{t}<em>✦</em></span>)}</div></div>

      <section className="sec">
        <div className="wrap">
          <Reveal className="head split-h">
            <div><span className="eyebrow">What we do</span><h2 className="h2"><Kinetic text="Eight disciplines. *One team.*" /></h2></div>
            <p className="lead">Hover or tap a service to see what is inside. Every trade, from civil works to the last coat of paint, stays under one roof.</p>
          </Reveal>
          <Reveal><ServiceIndex /></Reveal>
        </div>
      </section>

      <section className="sec ink">
        <div className="wrap split">
          <Reveal>
            <span className="eyebrow">From site to finished space</span>
            <h2 className="h2"><Kinetic text="The difference is *in the finish.*" /></h2>
            <p className="lead">Drag the handle to compare a space during works with the finished result. Illustrative imagery.</p>
            <ul className="why">{WHY.slice(0, 3).map(([ic, t, d]) => <li key={t}><span><Ico name={ic} size={20} /></span><div><b>{t}</b><small>{d}</small></div></li>)}</ul>
          </Reveal>
          <Reveal delay={100}><Compare /></Reveal>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <Reveal className="head center"><span className="eyebrow">How a project runs</span><h2 className="h2"><Kinetic text="Five steps, *no surprises.*" /></h2></Reveal>
          <Reveal><Process /></Reveal>
        </div>
      </section>

      <section className="full">
        <Image src="/img/pool.jpg" alt="Swimming pool surrounded by landscaped hills" fill sizes="100vw" style={{ objectFit: "cover" }} />
        <div className="wrap full-c"><Reveal>
          <span className="eyebrow">Primex Landscaping & Pools</span>
          <h2 className="h2"><Kinetic text="Outdoors, *designed to last.*" /></h2>
          <p className="lead">Design and build, authority approvals, maintenance and renovation of pools and gardens, with 25+ years in pools and 30+ years of British landscaping expertise.</p>
          <div className="cta"><Link className="btn btn-m" href="/services#pools-landscaping">Pools & landscaping <Ico name="arrow" size={18} /></Link><a className="btn btn-ln lt" href={SITE.wa} target="_blank" rel="noopener">WhatsApp us</a></div>
        </Reveal></div>
      </section>
      <ContactCTA />
    </main>
  );
}
