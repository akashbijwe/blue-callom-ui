import type { Metadata } from "next";
import Image from "next/image";
import { Reveal } from "@/components/Motion";
import { Areas, PageHead, Review, StatsBand, Why } from "@/components/Sections";

export const metadata: Metadata = { title: "About HMSD Handyman Services Dubai", description: "Dubai residents choose HMSD for fast booking, clean finishing and dependable work on everyday home fixes and installations." };

export default function About() {
  return (
    <>
      <PageHead eyebrow="About HMSD" title={<>Dependable help for <span className="hl">everyday fixes.</span></>} lead="Dubai residents choose HMSD Handyman Services for fast booking, clean finishing, and dependable work on everyday home fixes and installations." img="/img/quote.png" />
      <section className="sec">
        <div className="wrap split top">
          <Reveal><div className="prose"><p>HMSD focuses on showing up prepared, communicating clearly and completing the job neatly. Reviews often mention smooth WhatsApp booking, on-time arrival and careful mounting for TVs, curtains, shelves and more.</p><p>You get clear pricing before the visit, technicians arrive with the right tools and fixing materials, and the job is completed with tidy finishing and attention to detail. HMSD covers apartments, villas and offices across Dubai, handling small repairs and installations without delays, confusion or messy results.</p></div></Reveal>
          <Reveal delay={100}><Review /></Reveal>
        </div>
      </section>
      <StatsBand />
      <section className="sec"><div className="wrap"><Reveal><div className="shead"><span className="eyebrow dk">Why HMSD</span><h2 className="h2">How we work.</h2></div></Reveal><Why /></div></section>
      <section className="sec paper2"><div className="wrap split"><Reveal><div><span className="eyebrow dk">Coverage</span><h3 className="h3">Across Dubai, including:</h3><Areas /></div></Reveal><Reveal delay={100}><div className="tools-i"><Image src="/img/tools.png" alt="Handyman tool belt" fill sizes="480px" style={{ objectFit: "cover" }} /></div></Reveal></div></section>
    </>
  );
}
