import type { Metadata } from "next";
import { Process, ServiceGrid } from "@/components/Interactive";
import { Kinetic } from "@/components/Modern";
import { Reveal } from "@/components/Motion";
import { ContactCTA, PageHero } from "@/components/Sections";

export const metadata: Metadata = { title: "Services | Fixwell", description: "AC, painting, electrical, water tank cleaning, landscaping, joinery, interior fit-out, kitchen and bathroom renovation and annual maintenance in Dubai." };

export default function Services() {
  return (
    <main>
      <PageHero eyebrow="Our services" title="Home improvement, maintenance & *repair.*" lead="From air conditioning and painting to remodeling, we cover all your repair, upgrade and regular maintenance needs." />
      <section className="sec"><div className="wrap"><Reveal><ServiceGrid /></Reveal></div></section>
      <section className="sec cream"><div className="wrap"><Reveal className="head center"><span className="eyebrow dk">Simple as ABC</span><h2 className="h2"><Kinetic text="How it *works.*" /></h2></Reveal><Reveal><Process /></Reveal></div></section>
      <ContactCTA />
    </main>
  );
}
