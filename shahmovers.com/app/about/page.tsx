import type { Metadata } from "next";
import Image from "next/image";
import Ico from "@/components/Ico";
import { Faq } from "@/components/Interactive";
import { CountUp, Reveal } from "@/components/Motion";
import { ContactCTA, PageHero } from "@/components/Sections";
import { STATS, WHY } from "@/lib/data";

export const metadata: Metadata = { title: "About | Shah Movers", description: "Shah Movers has provided moving and shifting services across the UAE since 2003." };

export default function About() {
  return (
    <main>
      <PageHero eyebrow="About us" title="Movers and packers *in Dubai.*" lead="A relocation company that keeps evolving. Our specialization is moving." />
      <section className="sec">
        <div className="wrap split">
          <Reveal>
            <p className="lead dk">Since 2003 we have provided moving and shifting services in different cities of the UAE. Our movers are professionals who take care of transportation and loading, and thanks to the variety of our transport, we are ready to complete journeys of any complexity.</p>
            <p className="lead dk">We offer moving with loaders for villas, offices and apartments; rigging, storage, loading, unloading and dismantling; assembly and disassembly of furniture; cargo transportation and garbage collection; and movers by the hour, day or night.</p>
            <p className="lead dk">Mr. Narayan Banerjee, our Director, has 33 years of experience across engineering disciplines, including 10 years in sustainability in the MENA region, and has been associated with many prestigious projects in the UAE and Middle East.</p>
          </Reveal>
          <Reveal delay={100}><div className="abt"><Image src="/img/crew.jpg" alt="Shah Movers crew carrying a carpet and a box beside a moving van" width={510} height={320} /><div className="abt-st">{STATS.slice(0, 3).map((s) => <div key={s.l}><b><CountUp to={s.n} suffix={s.s} /></b><span>{s.l}</span></div>)}</div></div></Reveal>
        </div>
      </section>
      <section className="sec dk"><div className="wrap">
        <Reveal className="head center"><span className="eyebrow">Why choose us</span><h2 className="h2">Built on trust</h2></Reveal>
        <div className="why">{WHY.map(([ic, t, d], i) => <Reveal key={t} delay={(i % 3) * 80}><div className="wy"><span><Ico name={ic} size={26} /></span><h3>{t}</h3><p>{d}</p></div></Reveal>)}</div>
      </div></section>
      <section className="sec tint"><div className="wrap"><Reveal className="head"><span className="eyebrow">Questions</span><h2 className="h2">Good to know</h2></Reveal><Reveal><Faq /></Reveal></div></section>
      <ContactCTA />
    </main>
  );
}
