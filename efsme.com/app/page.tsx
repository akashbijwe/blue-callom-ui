import Image from "next/image";
import Link from "next/link";
import Ico from "@/components/Ico";
import { Faq, Footprint, ScopeGuide, SectorTabs, ServiceIndex, StatsBar } from "@/components/Interactive";
import { Kinetic } from "@/components/Modern";
import { Reveal } from "@/components/Motion";
import { Awards, Certs, CtaBand, Marquee } from "@/components/Sections";

const TICK = ["Integrated facilities management", "Technical operations", "Soft services", "Security", "Staffing", "Infrastructure", "Leisure & hospitality", "Bio Clean", "Consultancy"];

export default function Home() {
  return (
    <main>
      <section className="hero">
        <div className="hero-grid" aria-hidden="true" />
        <div className="wrap hero-in">
          <div className="hero-t">
            <span className="eyebrow">Passion · Precision · People</span>
            <h1><Kinetic text="Facilities, run with *precision.*" /></h1>
            <p className="lead">EFS Facilities Services Group is a facilities management leader serving government, commercial, residential and industrial clients across the Middle East, Africa, South Asia and Turkey, from banking to construction.</p>
            <div className="cta"><Link className="btn btn-hv" href="/services">Explore services <Ico name="arrow" size={18} /></Link><Link className="btn btn-gh" href="/contact#enquire">Request a proposal</Link></div>
            <ul className="hero-pts"><li><Ico name="check" size={16} /> Over two decades in the region</li><li><Ico name="check" size={16} /> ISO certified, award-winning</li></ul>
          </div>
          <div className="hero-v" aria-hidden="true">
            <div className="hv a"><Image src="/img/team-plant.jpg" alt="" fill sizes="520px" priority style={{ objectFit: "cover" }} /><span>Plant room inspection</span></div>
            <div className="hv b"><Image src="/img/security.jpg" alt="" fill sizes="260px" priority style={{ objectFit: "cover", objectPosition: "50% 20%" }} /><span>Secure Plus</span></div>
            <div className="hv c"><Image src="/img/generator.jpg" alt="" fill sizes="300px" style={{ objectFit: "cover" }} /><span>Technical O&amp;M</span></div>
            <div className="hv-badge"><b>24x7</b><span>preventive and corrective maintenance support</span></div>
          </div>
        </div>
        <div className="wrap"><StatsBar /></div>
      </section>

      <Marquee items={TICK} />

      <section className="sec">
        <div className="wrap who">
          <Reveal className="who-img"><div className="frame wide"><Image src="/img/hq-banner.jpg" alt="The EFS team behind the EFS lettering" fill sizes="(max-width:900px) 92vw, 600px" style={{ objectFit: "cover", objectPosition: "42% 50%" }} /></div><div className="who-tag"><b>Dubai</b><span>Group head office</span></div></Reveal>
          <Reveal delay={100}>
            <span className="eyebrow dk">Who we are</span>
            <h2 className="h2">ISO certified, award-winning and a <em>credible choice.</em></h2>
            <p className="lead dk">EFS Facilities Services Group is a conspicuous name across the Middle East, Africa, South Asia, Europe and Turkey, recognised for its values of accountability and ownership. Forty operating companies serve clients across 25 countries.</p>
            <p className="lead dk">With a proven record of high client retention and more than 75 million sq metres of managed space, EFS serves 500+ government and multinational corporations.</p>
            <Certs />
            <Link className="btn btn-ln" href="/about">About EFS <Ico name="arrow" size={18} /></Link>
          </Reveal>
        </div>
      </section>

      <section className="sec paper">
        <div className="wrap">
          <Reveal className="head split-h"><div><span className="eyebrow dk">Our services</span><h2 className="h2"><Kinetic text="We exceed *challenging* FM expectations." /></h2></div><p className="lead dk">75 service lines across 15 business verticals, categorised under six service groups but one reputable name.</p></Reveal>
          <Reveal><ServiceIndex /></Reveal>
        </div>
      </section>

      <section className="sec ink guide-s">
        <div className="wrap">
          <Reveal className="head"><span className="eyebrow">Scope guide</span><h2 className="h2"><Kinetic text="Start from *your industry.*" /></h2><p className="lead">Pick a sector to see the EFS service lines that typically apply.</p></Reveal>
          <Reveal><ScopeGuide /></Reveal>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <Reveal className="head split-h"><div><span className="eyebrow dk">Sectors &amp; verticals</span><h2 className="h2"><Kinetic text="Customised solutions for a *diversified* horizon." /></h2></div><p className="lead dk">Five specialised business sectors, each led by EFS experts with relevant industry experience and supported by IMS rules and HSEQ processes.</p></Reveal>
          <Reveal><SectorTabs /></Reveal>
        </div>
      </section>

      <section className="sec foot-s">
        <Image src="/img/skyline.jpg" alt="" fill sizes="100vw" style={{ objectFit: "cover" }} />
        <div className="foot-sh" />
        <div className="wrap foot-in">
          <Reveal>
            <span className="eyebrow">Global presence</span>
            <h2 className="h2">Leading across <em>MEASA.</em></h2>
            <p className="lead">Starting from a small platform, EFS has grown to serve 25 countries through 40 operating companies, with contract backlog surpassing 2.5 billion USD.</p>
            <Footprint />
          </Reveal>
        </div>
      </section>

      <section className="sec">
        <div className="wrap ppl">
          <Reveal className="ppl-img"><div className="frame wide"><Image src="/img/crowd.jpg" alt="EFS employees celebrating together" fill sizes="(max-width:900px) 92vw, 640px" style={{ objectFit: "cover" }} /></div></Reveal>
          <Reveal delay={100}>
            <span className="eyebrow dk">People first</span>
            <h2 className="h2">The people-first <em>organisation.</em></h2>
            <p className="lead dk">Our most valuable asset is our people: top professionals, specialists and a diligent workforce from over 70 nationalities. EFS is among the best labour welfare companies in the UAE, accredited by Taqdeer.</p>
            <div className="cta"><Link className="btn btn-ln" href="/about#people">People first approach <Ico name="arrow" size={18} /></Link><a className="btn btn-ln" href="https://efsme.com/careers/" target="_blank" rel="noopener">Careers at EFS <Ico name="arrow" size={18} /></a></div>
          </Reveal>
        </div>
      </section>

      <section className="sec paper">
        <div className="wrap">
          <Reveal className="head split-h"><div><span className="eyebrow dk">Recognition</span><h2 className="h2">Recognised by <em>top tiers.</em></h2></div><Link className="btn btn-ln" href="/about#awards">All awards <Ico name="arrow" size={18} /></Link></Reveal>
          <Awards />
        </div>
      </section>

      <section className="sec">
        <div className="wrap faqw">
          <Reveal><span className="eyebrow dk">FAQs</span><h2 className="h2">Questions, <em>answered.</em></h2><p className="lead dk">Can&apos;t find it here? Call <a className="ul" href="tel:+97144577500">+971 4 457 7500</a> or email <a className="ul" href="mailto:efs.group@efsme.com">efs.group@efsme.com</a>.</p></Reveal>
          <Reveal delay={100}><Faq /></Reveal>
        </div>
      </section>

      <CtaBand />
    </main>
  );
}
