import type { Metadata } from "next";
import Link from "next/link";
import Ico from "@/components/Ico";
import { Spot } from "@/components/Modern";
import { Reveal } from "@/components/Motion";
import { ContactCTA, PageHero } from "@/components/Sections";
import { SERVICES } from "@/lib/data";

export const metadata: Metadata = { title: "Services | Shah Movers", description: "Residential and commercial movers, packing, storage, packing materials supply and handyman services in the UAE." };

export default function Services() {
  return (
    <main>
      <PageHero eyebrow="Our services" title="Every kind of move, *covered.*" lead="Flexible services for homes, offices and everything in between." />
      <section className="sec"><div className="wrap svgrid">
        {SERVICES.map((s, i) => (
          <Reveal key={s.slug} delay={(i % 3) * 80}><Spot className="svc" tilt><Link href={`/services/${s.slug}`}><span className="svc-i"><Ico name={s.icon} size={28} /></span><h3>{s.name}</h3><p>{s.short}</p><i className="svc-a"><Ico name="arrow" size={18} /></i></Link></Spot></Reveal>
        ))}
      </div></section>
      <ContactCTA />
    </main>
  );
}
