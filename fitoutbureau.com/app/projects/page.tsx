import type { Metadata } from "next";
import Link from "next/link";
import Ico from "@/components/Ico";
import { Portfolio } from "@/components/Interactive";
import { PageHero } from "@/components/Sections";

export const metadata: Metadata = { title: "Projects | Fitout Bureau Interiors", description: "Residential and villa, commercial, retail and hospitality interiors fitted out by Fitout Bureau Interiors across the UAE." };

export default function Projects() {
  return (
    <main>
      <PageHero eyebrow="Portfolio" title={<>Our work, <em>room by room.</em></>} lead="Explore how we have turned our clients' visions into remarkable realities, from private villas to retail flagships and hotel restaurants." />
      <section className="sec tight">
        <div className="wrap"><Portfolio /></div>
      </section>
      <section className="sec ink">
        <div className="wrap cta-b"><h2 className="h2">Your project could be our <em>next success story.</em></h2><Link className="btn btn-w" href="/contact#enquire">Start a conversation <Ico name="arrow" size={18} /></Link></div>
      </section>
    </main>
  );
}
