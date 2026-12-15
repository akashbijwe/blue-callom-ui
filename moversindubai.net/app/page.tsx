import { AreasBlock, Cases, CTA, Founder, Guarantee, Hero, Kit, Numbers, Process, ServicePreview, Tips, WhyUs } from "@/components/Sections";
import { DayPicker, Faq, Planner } from "@/components/Interactive";
import { Reveal } from "@/components/Motion";

export default function Home() {
  return (
    <>
      <Hero />
      <Numbers />
      <ServicePreview />
      <Guarantee />
      <section className="sec">
        <div className="wrap">
          <Reveal><div className="eyebrow">Plan your move</div><h2 className="h2">Build your move ticket.</h2>
            <p className="sub">Pick a move type and extras to see typical time and the range published by Movers in Dubai. Illustrative only: your fixed quote comes on WhatsApp.</p></Reveal>
          <Planner />
        </div>
      </section>
      <WhyUs />
      <Founder />
      <Process />
      <Cases />
      <section className="sec paper">
        <div className="wrap split">
          <Reveal><div className="eyebrow">Best days to hire movers</div><h2 className="h2">Time it right, pay less.</h2>
            <p className="sub">Timing your move matters more than most people realise. Slide the date and see what the crew would tell you.</p></Reveal>
          <Reveal delay={100}><DayPicker /></Reveal>
        </div>
      </section>
      <Kit />
      <Tips />
      <AreasBlock />
      <section className="sec">
        <div className="wrap split">
          <Reveal><div className="eyebrow">FAQ</div><h2 className="h2">Questions people ask before moving.</h2></Reveal>
          <Reveal delay={100}><Faq /></Reveal>
        </div>
      </section>
      <CTA />
    </>
  );
}
