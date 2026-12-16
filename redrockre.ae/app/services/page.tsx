import type { Metadata } from "next";
import Link from "next/link";
import Ico from "@/components/Ico";
import { Reveal } from "@/components/Motion";
import { CtaBand, PageHead, ServiceIndex } from "@/components/Sections";

export const metadata: Metadata = { title: "Services | RedRock Real Estate", description: "Property management, maintenance, research, capital markets, tenant representation, landlord agency, head lease and full project evaluation services in Dubai." };

export default function Services() {
  return (
    <>
      <PageHead kicker="Services" title="From first lease to final account.">
        <p>RedRock combines commercial brokerage and property management with technical services and project evaluation, so one team can look after a property across its whole life.</p>
      </PageHead>
      <section className="sec">
        <div className="wrap two">
          <div className="sticky-l"><Reveal><p className="mono eyebrow">Property services</p><h2 className="h2">Lease, manage, maintain, advise.</h2><p className="lead dk">Six service lines for landlords, tenants and investors, plus the head lease model for whole warehouse compounds.</p></Reveal></div>
          <ServiceIndex group="property" />
        </div>
      </section>
      <section className="sec alt" id="project">
        <div className="wrap two">
          <div className="sticky-l"><Reveal><p className="mono eyebrow">Project evaluation</p><h2 className="h2">Design, approvals, delivery.</h2><p className="lead dk">Eight disciplines covering feasibility through construction site supervision.</p><Link href="/contact#enquire" className="btn btn-k">Discuss a project <Ico name="arrow" size={18} /></Link></Reveal></div>
          <ServiceIndex group="project" />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
