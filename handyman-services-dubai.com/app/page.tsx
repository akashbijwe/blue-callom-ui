import Image from "next/image";
import Link from "next/link";
import Ico from "@/components/Ico";
import { BookCard, Estimator, JobTicker, ServiceIndex } from "@/components/Interactive";
import { Kinetic, Spot } from "@/components/Modern";
import { Reveal } from "@/components/Motion";
import { Areas, Emergency, Marquee, Process, Review, StatsBand, Why } from "@/components/Sections";
import { SITE, waLink } from "@/lib/data";

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero-g">
          <div className="hero-t">
            <span className="eyebrow">Handyman Services Dubai · HMSD</span>
            <h1><Kinetic text="Small jobs, *done properly.*" /></h1>
            <p className="lead">Fast, reliable help for small home repairs and installations. Drilling, TV mounting, curtains, shelves, furniture assembly and more, for apartments, villas and offices across Dubai.</p>
            <div className="cta">
              <a className="btn btn-m" href={waLink("Hi HMSD, I need a handyman quote.")} target="_blank" rel="noopener"><Ico name="chat" size={18} /> Get a free quote</a>
              <a className="btn btn-o" href={`tel:${SITE.tel}`}><Ico name="phone" size={18} /> {SITE.phone}</a>
            </div>
            <ul className="trust">
              <li><Ico name="clock" size={17} /> 24/7 service</li>
              <li><Ico name="check" size={17} /> Clear pricing upfront</li>
              <li><Ico name="shield" size={17} /> Pay after completion</li>
            </ul>
          </div>
          <div className="hero-v">
            <Spot className="arch" tilt>
              <Image src="/img/tech.png" alt="HMSD handymen in hard hats with tools" fill sizes="(max-width:900px) 80vw, 460px" style={{ objectFit: "cover", objectPosition: "100% 20%" }} priority />
            </Spot>
            <div className="sticker"><small>from</small><b>AED 75</b><small>per handyman / hour</small></div>
            <div className="badge24" aria-hidden="true"><b>24/7</b></div>
            <JobTicker />
          </div>
        </div>
        <div className="ruler" aria-hidden="true" />
      </section>

      <Marquee />

      <section className="sec">
        <div className="wrap">
          <Reveal><div className="shead"><span className="eyebrow dk">What we do</span><h2 className="h2">Every small job, <span className="hl">one number.</span></h2><p className="lead dk">Drilling and hanging, TV mounting, curtain installation, shelves and wall mounting, furniture assembly, carpentry, plumbing, electrical and more.</p></div></Reveal>
          <ServiceIndex />
        </div>
      </section>

      <section className="sec navy" id="price">
        <div className="wrap split">
          <Reveal>
            <div>
              <span className="eyebrow lt">Transparent pricing</span>
              <h2 className="h2">AED 75 an hour, per handyman. No call-out fee.</h2>
              <p className="lead">Book two handymen for at least two hours (AED 300 total). Customers pay only for actual working hours, with no call-out, travel or parking fees within Dubai. Materials are billed at market cost.</p>
              <Link className="btn btn-g" href="/pricing">Read the pricing guide <Ico name="arrow" size={18} /></Link>
            </div>
          </Reveal>
          <Reveal delay={100}><Estimator /></Reveal>
        </div>
      </section>

      <StatsBand />

      <section className="sec">
        <div className="wrap">
          <Reveal><div className="shead"><span className="eyebrow dk">Why HMSD</span><h2 className="h2">Clean finishing, <span className="hl">clear communication.</span></h2></div></Reveal>
          <Why />
        </div>
      </section>

      <section className="sec paper2">
        <div className="wrap split top">
          <Reveal><div className="stick"><span className="eyebrow dk">How it works</span><h2 className="h2">Booked in four steps.</h2><p className="lead dk">Send a photo or short video of the job on WhatsApp along with your Dubai location. That is usually all we need.</p><a className="btn btn-d" href={waLink("Hi HMSD, I need a handyman quote.")} target="_blank" rel="noopener"><Ico name="chat" size={18} /> Start on WhatsApp</a></div></Reveal>
          <Process />
        </div>
      </section>

      <Emergency />

      <section className="sec">
        <div className="wrap split">
          <Reveal><div><span className="eyebrow dk">What customers say</span><Review /></div></Reveal>
          <Reveal delay={100}><div><span className="eyebrow dk">Where we work</span><h3 className="h3">Apartments, villas and offices across Dubai.</h3><Areas /></div></Reveal>
        </div>
      </section>

      <section className="sec cta-s" id="quote">
        <div className="wrap split">
          <Reveal><div><span className="eyebrow lt">Free quote</span><h2 className="h2">Send the job. We will send the price.</h2><p className="lead">Call, WhatsApp, or fill this in and it opens as a ready-made WhatsApp message.</p></div></Reveal>
          <Reveal delay={100}><BookCard /></Reveal>
        </div>
      </section>
    </>
  );
}
