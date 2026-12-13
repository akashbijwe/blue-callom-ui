import Image from "next/image";
import Link from "next/link";
import Ico from "@/components/Ico";
import { MarketBars } from "@/components/Interactive";
import { Kinetic, Spot } from "@/components/Modern";
import { Reveal } from "@/components/Motion";
import { MARKETS } from "@/lib/data";

export const metadata = { title: "Markets | Vroom Power", description: "Agriculture, mobile fleets, disaster relief, government, RV and cabin, and EV charging." };

export default function Page() {
  return (
    <>
      <section className="phero"><div className="wrap"><span className="eyebrow light">Markets</span><h1><Kinetic text="Power where the grid *isn't.*" /></h1>
        <p>Existing off-grid solutions force a choice between cheap but dirty gas generators and expensive battery systems. Vroom sits between them: solar-direct, clean and affordable.</p></div></section>
      <section className="sec"><div className="wrap"><Reveal><MarketBars /></Reveal></div></section>
      <section className="sec warm">
        <div className="wrap">
          <Reveal><span className="eyebrow">Use cases</span><h2 className="h2"><Kinetic text="One platform, *six jobs.*" /></h2></Reveal>
          <div className="grid3">{MARKETS.map((m, n) => <Reveal key={m.k} delay={n * 50}><Spot className="mcard"><span className="hi"><Ico name={m.i} size={24} /></span><h3>{m.k}</h3><p>{m.d}</p></Spot></Reveal>)}</div>
        </div>
      </section>
      <section className="sec">
        <div className="wrap split">
          <Reveal><span className="eyebrow">On the trailer</span><h2 className="h2"><Kinetic text="No roof *penetration.*" /></h2>
            <p className="lead">The patent-pending Vroom Rack is adjustable racking for cargo trailers, box trucks and containers, so you can mount panels without drilling into the roof.</p>
            <Link className="btn btn-o2" href="/get-a-quote">Ask about Vroom Rack <Ico name="arrow" size={18} /></Link></Reveal>
          <Reveal delay={100}><div className="photo"><Image src="/img/miter.jpg" alt="Trailer with solar racking" fill sizes="(max-width:900px) 100vw, 45vw" style={{ objectFit: "cover" }} /></div></Reveal>
        </div>
      </section>
      <section className="cta"><div className="wrap cta-in"><div><h2><Kinetic text="Which market are *you?*" /></h2><p>Tell your dealer about the job.</p></div><Link className="btn btn-w" href="/get-a-quote">Get a quote <Ico name="arrow" size={18} /></Link></div></section>
    </>
  );
}
