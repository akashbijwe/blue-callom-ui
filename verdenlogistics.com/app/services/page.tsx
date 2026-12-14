import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Ico from "@/components/Ico";
import { QuoteBuilder } from "@/components/Interactive";
import { Spot } from "@/components/Modern";
import { Reveal } from "@/components/Motion";
import { ContactCTA, PageHero } from "@/components/Sections";
import { SERVICES } from "@/lib/data";

export const metadata: Metadata = { title: "Services | Verden Logistics", description: "Global automotive shipping, RoRo, sea and air freight, freight forwarding, special vehicle operations, project cargo and value added services from Dubai." };

export default function Services() {
  return (
    <main>
      <PageHero eyebrow="Our services" title="Everything that moves, *moves with us.*" lead="From a single prized vehicle to a heavy-lift project, one accountable Dubai team looks after the route, the paperwork and the handling." img="/img/c-gantry.jpg" />
      <section className="sec">
        <div className="wrap sgrid">
          {SERVICES.map((s, i) => (
            <Reveal key={s.slug} delay={(i % 3) * 80}>
              <Spot className="sc" tilt>
                <Link href={`/services/${s.slug}`}>
                  <div className="sc-im"><Image src={s.img} alt={s.name} fill sizes="(max-width:900px) 92vw, 380px" style={{ objectFit: "cover", objectPosition: s.pos || "center" }} /><span><Ico name={s.icon} size={22} /></span></div>
                  <div className="sc-b"><h3>{s.name}</h3><p>{s.short}</p><i>Learn more <Ico name="arrow" size={16} /></i></div>
                </Link>
              </Spot>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="sec tint" id="quote">
        <div className="wrap split q-split">
          <Reveal><span className="eyebrow dk">Not sure which service?</span><h2 className="h2">Tell us the job. We’ll pick the route.</h2><p className="lead dk">Share what you’re moving and where. Our team will recommend the right service and come back with a quote.</p></Reveal>
          <Reveal delay={100}><QuoteBuilder /></Reveal>
        </div>
      </section>
      <ContactCTA />
    </main>
  );
}
