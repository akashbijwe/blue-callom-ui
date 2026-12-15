import type { Metadata } from "next";
import { CTA, PageHero } from "@/components/Sections";
import { ServiceFilter } from "@/components/Interactive";

export const metadata: Metadata = { title: "Moving services | Movers in Dubai", description: "House, apartment, villa, office, piano, billiards, IT equipment and fine arts moving across Dubai." };

export default function Services() {
  return (
    <>
      <PageHero kicker="Services" title="Everything that can be lifted, wrapped and driven." sub="Complete movers and packers services in Dubai: homes, offices, hotels, warehouses and the awkward, heavy or fragile things in between." img="house" />
      <section className="sec"><div className="wrap"><ServiceFilter /></div></section>
      <CTA />
    </>
  );
}
