import type { Metadata } from "next";
import Image from "next/image";
import { CTA, Founder, Kit, PageHero, WhyUs } from "@/components/Sections";
import { Reveal } from "@/components/Motion";
import Ico from "@/components/Ico";

export const metadata: Metadata = { title: "About | Movers in Dubai", description: "A local, family-owned Dubai moving company: licensed, insured, with an in-house trained crew." };

export default function About() {
  return (
    <>
      <PageHero kicker="About" title="Moving is responsibility, planning and careful hands." sub="Movers in Dubai is a professional movers and packers company based in the UAE, supporting individuals, families and businesses who need reliable relocation handled with care." img="crew-floor" />
      <section className="sec">
        <div className="wrap split">
          <Reveal><div className="eyebrow">Our mission</div><h2 className="h2">Safe, affordable, well-managed.</h2></Reveal>
          <Reveal delay={100}>
            <p className="sub" style={{ maxWidth: "none" }}>Our mission is to deliver a safe and stress-free moving experience for customers across Dubai. We work to make relocation simple, affordable and well-managed, with careful planning, responsible handling and customer satisfaction.</p>
            <p className="sub" style={{ maxWidth: "none" }}>Furniture, appliances, documents and personal items carry both financial and emotional value. Our work focuses on protecting them while keeping the move organised and on schedule.</p>
            <ul className="tick big">{["Home and apartment moving", "Villa relocation", "Office and commercial shifting", "Professional packing and unpacking", "Furniture dismantling and reassembly"].map((x) => <li key={x}><Ico name="check" size={20} stroke={3} />{x}</li>)}</ul>
          </Reveal>
        </div>
      </section>
      <Founder />
      <section className="sec paper">
        <div className="wrap split">
          <Reveal><div className="eyebrow">Licensed and insured</div><h2 className="h2">Accountability you can ask to see.</h2>
            <p className="sub">We are a registered business under Dubai&apos;s Department of Economic Development. Our trade licence is current and available on request.</p>
            <p className="sub">We do not chase award plaques. We focus on completing every move without complaints.</p></Reveal>
          <Reveal delay={100}><div className="about-img"><Image src="/img/crew-loading.jpg" alt="Founder loading equipment" fill sizes="(max-width:900px) 100vw, 40vw" /></div></Reveal>
        </div>
      </section>
      <WhyUs />
      <Kit />
      <CTA />
    </>
  );
}
