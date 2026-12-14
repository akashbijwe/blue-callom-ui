import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Ico from "@/components/Ico";
import { NetworkMap } from "@/components/Interactive";
import { Spot } from "@/components/Modern";
import { Reveal } from "@/components/Motion";
import { ContactCTA, PageHero } from "@/components/Sections";
import { REGIONS } from "@/lib/data";

export const metadata: Metadata = { title: "Regions we cover | Verden Logistics", description: "Licensed and insured shipments from Dubai to Africa, Asia, Europe, the USA, South America and Australia." };

export default function Regions() {
  return (
    <main>
      <PageHero eyebrow="The world is our canvas" title="Regions *we cover.*" lead="Over 5,000 vehicles shipped through our trusted network of importers, agents and brokers, and access to thousands of vehicles available daily in the UAE for sale and auction." img="/img/c-sunset.jpg" />
      <section className="sec dk dots">
        <div className="wrap"><Reveal><NetworkMap /></Reveal></div>
      </section>
      <section className="sec">
        <div className="wrap rgrid">
          {REGIONS.map((r, i) => (
            <Reveal key={r.id} delay={(i % 2) * 90}>
              <Spot className="rc" tilt>
                <div id={r.id} className="rc-a" />
                <div className="rc-im"><Image src={r.img} alt={r.title} fill sizes="(max-width:900px) 92vw, 280px" style={{ objectFit: "cover" }} /></div>
                <div className="rc-b"><small>{r.name}</small><h3>{r.title}</h3><p>{r.copy}</p><Link className="lnk" href="/contact#quote">Get a quote <Ico name="arrow" size={16} /></Link></div>
              </Spot>
            </Reveal>
          ))}
        </div>
      </section>
      <ContactCTA />
    </main>
  );
}
