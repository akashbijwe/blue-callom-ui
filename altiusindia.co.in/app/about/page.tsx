import type { Metadata } from "next";
import Ico from "@/components/Ico";
import { Kinetic } from "@/components/Modern";
import { Reveal } from "@/components/Motion";
import { CtaBand, PageHead } from "@/components/Sections";

export const metadata: Metadata = { title: "About | Altius India", description: "The story, vision, mission and values of Altius India Marketing Solutions (AIMS), Pune." };

export default function About() {
  return (
    <main>
      <PageHead eyebrow="About us" title="Altius means *higher.*" lead="A marketing and hospitality company from Pune, with a major focus on high quality standards." />
      <section className="sec paper">
        <div className="wrap split">
          <Reveal>
            <h2 className="h2"><Kinetic text="Citius. *Altius.* Fortius." /></h2>
            <p className="big">The Latin word ALTIUS means “higher”. It is one of the three words that spell the Olympic motto: Citius (swifter), Altius (higher), Fortius (stronger).</p>
            <p>ALTIUS INDIA shares the motto with the Greek Olympic tradition, where we believe in swift service, high aims and a strong team, with major focus on high quality standards.</p>
          </Reveal>
          <Reveal delay={120}>
            <h3 className="h3">What AIMS does</h3>
            <p>ALTIUS INDIA MARKETING SOLUTIONS (AIMS) is a marketing and hospitality company providing services in corporate gifting for employees and service apartments for business travellers. We provide support services based on expert knowledge, best practices and the latest technology to serve customers and business partners.</p>
            <ul className="tick"><li><Ico name="check" size={18} /><span>Corporate gifting</span></li><li><Ico name="check" size={18} /><span>Service apartments for business travellers</span></li><li><Ico name="check" size={18} /><span>Franchise and investment opportunities with leading brands in spa, wellness, fitness, retail, fashion and more</span></li></ul>
          </Reveal>
        </div>
      </section>
      <section className="sec ink-s">
        <div className="wrap vm">
          <Reveal><span className="eyebrow">Vision</span><p>To be the most preferred corporate gifting company, with a presence across the major cities of India.</p></Reveal>
          <Reveal delay={100}><span className="eyebrow">Mission</span><p>To support companies in corporate gifting through unique ideas, innovation and the latest concepts, and to offer best-in-class service apartments that suit their budgets.</p></Reveal>
          <Reveal delay={200}><span className="eyebrow">Our logo</span><p>Inspired by the word ALTIUS, “higher” in Latin. The green indicates our zeal to go green, reciprocating our responsibility towards the planet.</p></Reveal>
        </div>
      </section>
      <section className="sec paper">
        <div className="wrap">
          <Reveal className="sh"><span className="eyebrow dk">Core values and principles</span><h2 className="h2"><Kinetic text="What you see is *what you get.*" /></h2></Reveal>
          <div className="usp three">
            <Reveal className="usp-i"><span className="n">01</span><h3>Ethics and integrity</h3><p>Transparency is the key word at Altius India. What you see is what you get, and what we believe is what we promise.</p></Reveal>
            <Reveal delay={90} className="usp-i"><span className="n">02</span><h3>Customer ecstasy through commitments</h3><p>Move over customer delight. Our mantra is customer ecstasy, by delivering the best products and services at the right price with the highest quality standards in mind.</p></Reveal>
            <Reveal delay={180} className="usp-i"><span className="n">03</span><h3>Save paper, save the planet</h3><p>Apart from our business cards, we have nothing on paper. Go digital, go green: a small step towards a greener planet.</p></Reveal>
          </div>
        </div>
      </section>
      <CtaBand />
    </main>
  );
}
