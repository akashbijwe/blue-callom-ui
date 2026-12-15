import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Ico from "@/components/Ico";
import { Reveal } from "@/components/Motion";
import { ContactCTA, PageHero } from "@/components/Sections";
import { SERVICES } from "@/lib/data";

export const metadata: Metadata = { title: "Services | Primex Technical Services", description: "Renovation, kitchens and bathrooms, flooring, painting, carpets, carpentry, epoxy, pools, landscaping, ceilings and infrastructure in Dubai." };

export default function Services() {
  return (
    <main>
      <PageHero eyebrow="Our services" title="Everything your project *needs.*" lead="A comprehensive range of renovation and fit-out services tailored to every type of project and lifestyle." />
      <section className="sec"><div className="wrap prows">
        {SERVICES.map((s, i) => (
          <Reveal key={s.id}><article className={`prow ${i % 2 ? "alt" : ""}`} id={s.id}>
            <div className="prow-v"><Image src={s.img} alt={s.name} fill sizes="(max-width:900px) 92vw, 560px" style={{ objectFit: "cover" }} /><span className="prow-i"><Ico name={s.ic} size={26} /></span></div>
            <div className="prow-b"><small>0{i + 1}</small><h2>{s.name}</h2><p>{s.lead}</p><ul>{s.items.map((x) => <li key={x}>{x}</li>)}</ul>
              <Link className="btn btn-d" href="/contact#quote">Quote for {s.name.toLowerCase()} <Ico name="arrow" size={18} /></Link></div>
          </article></Reveal>))}
      </div></section>
      <ContactCTA />
    </main>
  );
}
