import type { Metadata } from "next";
import Image from "next/image";
import { Reviews, TradeFlow } from "@/components/Interactive";
import { Kinetic } from "@/components/Modern";
import { Reveal } from "@/components/Motion";
import { ContactCTA, PageHero } from "@/components/Sections";
import { VALUES } from "@/lib/data";

export const metadata: Metadata = { title: "About | Reesha General Trading", description: "Since 2016, Reesha Dubai has been bridging global food demand and sustainable sourcing." };

export default function About() {
  return (
    <main>
      <PageHero eyebrow="About us" title="Provides quality *in your hand.*" lead="Tested and certified food supply. Premium products, global sourcing." />
      <section className="sec"><div className="wrap split">
        <Reveal>
          <span className="eyebrow dk">Who we are</span>
          <p className="lead dk">With a strong foundation rooted in excellence and trust, Reesha Dubai has grown into one of the most reliable names in the global agro-commodity and foodstuff trading industry. Since 2016, we have been committed to bridging the gap between global food demand and sustainable sourcing solutions.</p>
          <p className="lead dk">Driven by innovation and guided by a passionate team, we specialize in premium-grade pulses, grains, seeds, spices and other essential agro-products for markets worldwide. Our focus on quality, transparency and customer satisfaction has built enduring relationships across the supply chain, from local farmers to international distributors.</p>
          <p className="lead dk">At every step, from sourcing to delivery, we uphold our promise of <b>purity, precision, and performance</b>.</p>
        </Reveal>
        <Reveal delay={100}><div className="illu"><Image src="/img/trade.jpg" alt="Illustration of Dubai's skyline, port cranes and container ships" fill sizes="(max-width:900px) 92vw, 540px" style={{ objectFit: "contain" }} /></div></Reveal>
      </div></section>
      <section className="sec cream"><div className="wrap"><Reveal className="head"><span className="eyebrow dk">Global trade, trusted quality</span><h2 className="h2"><Kinetic text="Reliable sourcing, *seamless distribution.*" /></h2></Reveal><Reveal><TradeFlow /></Reveal></div></section>
      <section className="sec plum"><div className="wrap"><div className="vals">{VALUES.map(([img, t, d], i) => <Reveal key={t} delay={i * 80}><div className="val"><span><Image src={img} alt="" width={64} height={64} /></span><h3>{t}</h3><p>{d}</p></div></Reveal>)}</div></div></section>
      <section className="sec"><div className="wrap split"><Reveal><span className="eyebrow dk">Google reviews</span><h2 className="h2">What clients say</h2></Reveal><Reveal delay={100}><Reviews /></Reveal></div></section>
      <ContactCTA />
    </main>
  );
}
