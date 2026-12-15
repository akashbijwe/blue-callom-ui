import type { Metadata } from "next";
import { PageHero, ServiceIndex } from "@/components/Sections";

export const metadata: Metadata = { title: "Services | Fitout Bureau Interiors", description: "Architectural and interior design, fit-out solutions, joinery, MEP, authority approvals, bespoke furniture, acoustics, landscape and more." };

export default function Services() {
  return (
    <main>
      <PageHero eyebrow="Services" title={<>A full fit-out, <em>one accountable team.</em></>} lead="Rich resources and depth of experience: our interior team ensures projects are completed on time and on budget to the highest standards of quality and safety." img="/img/c14.jpg" />
      <section className="sec tight"><div className="wrap"><ServiceIndex /></div></section>
    </main>
  );
}
