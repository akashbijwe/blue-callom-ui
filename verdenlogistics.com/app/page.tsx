import Image from "next/image";
import Link from "next/link";
import Ico from "@/components/Ico";
import { ContactCTA } from "@/components/Sections";
import { HeroMap, HeroStage, NetworkMap, Process, QuoteBuilder, Reviews, ServiceExplorer, VehicleCard } from "@/components/Interactive";
import { Kinetic } from "@/components/Modern";
import { CountUp, Reveal } from "@/components/Motion";
import { BLOGS, SITE, STATS, TICK, VEHICLES } from "@/lib/data";

export default function Home() {
  return (
    <main>
      <section className="hero">
        <HeroMap />
        <div className="wrap hero-g">
          <div className="hero-t">
            <span className="eyebrow">Dubai · Jebel Ali · Worldwide</span>
            <h1><Kinetic text="Vehicles and cargo, *delivered from Dubai to 130+ countries.*" /></h1>
            <p className="lead">Verden Logistics LLC is a Dubai logistics company serving individuals, corporates and manufacturers with flexible, punctual and reliable delivery, by sea, air and road.</p>
            <div className="cta">
              <Link className="btn btn-t" href="/contact#quote">Get a quote <Ico name="arrow" size={18} /></Link>
              <Link className="btn btn-g" href="/services">Explore services</Link>
            </div>
            <ul className="trust">
              <li><Ico name="shield" size={18} /> Licensed &amp; insured shipments</li>
              <li><Ico name="doc" size={18} /> In-house customs &amp; RTA paperwork</li>
              <li><Ico name="pin" size={18} /> Door-to-door</li>
            </ul>
          </div>
          <HeroStage />
        </div>
      </section>

      <section className="tick" aria-label="Services">
        <div className="tick-t">{[...TICK, ...TICK].map((t, n) => <span key={n} aria-hidden={n >= TICK.length}><i />{t}</span>)}</div>
      </section>

      <section className="sec">
        <div className="wrap split">
          <Reveal>
            <span className="eyebrow dk">About Verden</span>
            <h2 className="h2"><Kinetic text="A dependable partner for *moving what matters.*" /></h2>
            <p className="lead dk">In a competitive environment, a dynamic business needs a dependable logistics partner. Our skilled team delivers flexible, punctual and reliable cargo delivery, with an extensive global network and services spanning sea and air freight, project cargo, car shipping, RoRo and freight forwarding.</p>
            <p className="lead dk">You can count on us to deliver… always.</p>
            <Link className="btn btn-d" href="/about">About Verden <Ico name="arrow" size={18} /></Link>
          </Reveal>
          <Reveal delay={120}>
            <div className="abt">
              <div className="abt-im"><Image src="/img/about-us-image-home-min.png" alt="Ships, aircraft, trucks and trains moving cargo" fill sizes="(max-width:900px) 92vw, 520px" style={{ objectFit: "cover" }} /></div>
              <div className="abt-st">
                {STATS.map((s) => <div key={s.l}><b><CountUp to={s.n} suffix={s.s} /></b><span>{s.l}</span></div>)}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="sec tint">
        <div className="wrap">
          <Reveal className="head">
            <span className="eyebrow dk">What we do</span>
            <h2 className="h2"><Kinetic text="Expand globally with *expert solutions.*" /></h2>
            <p className="lead dk">Eight services, one accountable team. Pick one to see how we handle it.</p>
          </Reveal>
          <Reveal delay={80}><ServiceExplorer /></Reveal>
        </div>
      </section>

      <section className="band">
        <Image src="/img/c-sunset.jpg" alt="Container ships leaving port at sunset" fill sizes="100vw" style={{ objectFit: "cover" }} />
        <div className="band-s" />
        <div className="wrap band-c">
          <Reveal>
            <span className="eyebrow">Our promise</span>
            <h2 className="band-h">“You can count on us to deliver…<br />always.”</h2>
            <Link className="btn btn-t" href="/contact#quote">Get a quote <Ico name="arrow" size={18} /></Link>
          </Reveal>
        </div>
      </section>

      <section className="sec dk dots">
        <div className="wrap">
          <Reveal className="head">
            <span className="eyebrow">Our regions</span>
            <h2 className="h2"><Kinetic text="The world is *our canvas.*" /></h2>
            <p className="lead">Through our network of importers, agents and brokers, with licensed and insured worldwide shipments to the nations where we have strong and growing relationships.</p>
          </Reveal>
          <Reveal delay={80}><NetworkMap /></Reveal>
        </div>
      </section>

      <section className="sec" id="quote">
        <div className="wrap split q-split">
          <Reveal>
            <span className="eyebrow dk">Instant quote request</span>
            <h2 className="h2"><Kinetic text="Tell us what you’re *shipping.*" /></h2>
            <p className="lead dk">Five quick steps. We open your email app with everything filled in, and the team replies as soon as possible.</p>
            <ul className="tk">
              <li><Ico name="check" size={18} /> Cars, motorbikes, boats &amp; yachts, and more</li>
              <li><Ico name="check" size={18} /> Sea, air and RoRo options</li>
              <li><Ico name="check" size={18} /> Customs and documentation handled</li>
            </ul>
            <p className="note">Prefer to talk? <a href={`tel:${SITE.tel1}`}>{SITE.phone1}</a> · <a href={SITE.whatsapp} target="_blank" rel="noopener">WhatsApp</a></p>
          </Reveal>
          <Reveal delay={120}><QuoteBuilder /></Reveal>
        </div>
      </section>

      <section className="sec dk dots">
        <div className="wrap">
          <Reveal className="head">
            <span className="eyebrow">How a shipment moves</span>
            <h2 className="h2"><Kinetic text="From inspection to *the front door.*" /></h2>
          </Reveal>
          <Process />
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <Reveal className="head2">
            <div>
              <span className="eyebrow dk">Special vehicle operations</span>
              <h2 className="h2"><Kinetic text="Cars, bikes, boats, *even aircraft.*" /></h2>
            </div>
            <p className="lead dk">High-value vehicles deserve exceptional care in transit. Proper securing techniques and specialised equipment not commonly available to competitors keep them pristine.</p>
          </Reveal>
          <div className="vgrid">{VEHICLES.map((v, i) => <Reveal key={v.t} delay={i * 70}><VehicleCard {...v} i={i} /></Reveal>)}</div>
        </div>
      </section>

      <section className="sec tint">
        <div className="wrap split">
          <Reveal>
            <span className="eyebrow dk">Client reviews</span>
            <h2 className="h2"><Kinetic text="What our clients *say.*" /></h2>
            <p className="lead dk">Clear updates, careful handling and professional staff, at every step.</p>
          </Reveal>
          <Reveal delay={100}><Reviews /></Reveal>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <Reveal className="head2">
            <div><span className="eyebrow dk">Insights</span><h2 className="h2"><Kinetic text="Shipping *guides.*" /></h2></div>
            <a className="btn btn-o" href={SITE.blog} target="_blank" rel="noopener">All articles <Ico name="arrow" size={18} /></a>
          </Reveal>
          <div className="blogs">
            {BLOGS.map((b, i) => (
              <Reveal key={b} delay={i * 60}><a className="bl" href={SITE.blog} target="_blank" rel="noopener"><span>0{i + 1}</span><h3>{b}</h3><i><Ico name="arrow" size={18} /></i></a></Reveal>
            ))}
          </div>
        </div>
      </section>

      <ContactCTA />
    </main>
  );
}
