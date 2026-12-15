import type { Metadata } from "next";
import Image from "next/image";
import Ico from "@/components/Ico";
import { Reviews } from "@/components/Interactive";
import { Reveal, CountUp } from "@/components/Motion";
import { ContactCTA, PageHero } from "@/components/Sections";
import { STATS, VALUES } from "@/lib/data";

export const metadata: Metadata = { title: "About | Verden Logistics", description: "Verden Logistics LLC is a Dubai logistics company: customs house coordinators, clearing agents and legal experts behind every shipment." };

export default function About() {
  return (
    <main>
      <PageHero eyebrow="Who we are" title="Reliable, trustworthy support *in logistics.*" lead="Connecting Dubai with the world with shipping and logistics." img="/img/c-port-crane.jpg" />
      <section className="sec">
        <div className="wrap split">
          <Reveal>
            <p className="lead dk">As a preferred logistics company in Dubai, Verden Logistics is committed to expert service and innovative solutions for your unique needs, whether you’re a business, a manufacturer or a car enthusiast.</p>
            <p className="lead dk">Count on us for reliable, flexible and responsible support across freight forwarding, RoRo, air and ocean freight, project cargo, and FCL and LCL.</p>
            <p className="lead dk">Our team of customs house coordinators, clearing agents and legal experts handles your documentation and operations professionally. We also help with customs clearance and documentation for importing or exporting vehicles, pre-purchase inspection and door-to-door car shipping.</p>
          </Reveal>
          <Reveal delay={100}>
            <div className="abt">
              <div className="abt-im"><Image src="/img/about-us-image-home-min.png" alt="Ships, aircraft, trucks and trains moving cargo" fill sizes="(max-width:900px) 92vw, 520px" style={{ objectFit: "cover" }} /></div>
              <div className="abt-st">{STATS.map((s) => <div key={s.l}><b><CountUp to={s.n} suffix={s.s} /></b><span>{s.l}</span></div>)}</div>
            </div>
          </Reveal>
        </div>
      </section>
      <section className="sec dk dots">
        <div className="wrap">
          <Reveal className="head"><span className="eyebrow">Values</span><h2 className="h2">What we stand for</h2></Reveal>
          <div className="vals">{VALUES.map(([t, d], i) => <Reveal key={t} delay={i * 80}><div className="val"><span><Ico name={["shield", "award", "clock", "bolt"][i]} size={26} /></span><h3>{t}</h3><p>{d}</p></div></Reveal>)}</div>
          <div className="vm">
            <Reveal><div><small>Our vision</small><p>To transform Verden Logistics into a well-established brand that provides one-stop solutions to all automobile logistics issues.</p></div></Reveal>
            <Reveal delay={100}><div><small>Our mission</small><p>To continue being a brand that is trusted by its clients to be time-bound and result-oriented.</p></div></Reveal>
          </div>
        </div>
      </section>
      <section className="sec tint">
        <div className="wrap split">
          <Reveal><span className="eyebrow dk">Client reviews</span><h2 className="h2">Trusted, step after step.</h2></Reveal>
          <Reveal delay={100}><Reviews /></Reveal>
        </div>
      </section>
      <ContactCTA />
    </main>
  );
}
