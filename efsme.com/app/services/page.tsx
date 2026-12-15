import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Ico from "@/components/Ico";
import { Kinetic } from "@/components/Modern";
import { Reveal } from "@/components/Motion";
import { CtaBand, PageHero } from "@/components/Sections";
import { SERVICES } from "@/lib/data";

export const metadata: Metadata = { title: "Services | EFS Facilities Services Group", description: "Facilities management, technical operations and maintenance, soft services, consultancy, project management and Bio Clean from EFS." };

export default function Services() {
  return (
    <main>
      <PageHero eyebrow="Advanced facilities management" title="Prompt, organised and *quality assured.*" lead="75 service lines across 15 business verticals. We reduce lifecycle costs, increase asset longevity and deliver measurable results." img="/img/hq-banner.jpg" pos="40% 50%" />
      <section className="sec">
        <div className="wrap">
          <Reveal className="head"><span className="eyebrow dk">Six service groups</span><h2 className="h2"><Kinetic text="One reputable name, *every* discipline." /></h2><p className="lead dk">EFS believes in building community, reducing lifecycle costs and increasing asset longevity, with a customer-centric approach to every service.</p></Reveal>
          <div className="svc-rows">
            {SERVICES.map((s, i) => (
              <Reveal key={s.slug}>
                <Link href={`/services/${s.slug}`} className={`svc-r ${i % 2 ? "rev" : ""}`}>
                  <div className="svc-im"><Image src={s.img} alt={s.name} fill sizes="(max-width:900px) 92vw, 520px" style={{ objectFit: "cover" }} /></div>
                  <div className="svc-tx"><span className="n">{s.no}</span><h3>{s.name}</h3><p>{s.tag}</p><ul>{s.list.slice(0, 4).map((l) => <li key={l}>{l}</li>)}</ul><span className="more">View service <Ico name="arrow" size={16} /></span></div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </main>
  );
}
