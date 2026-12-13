import Image from "next/image";
import Link from "next/link";
import Ico from "@/components/Ico";
import { Faq } from "@/components/Interactive";
import { Kinetic, Spot } from "@/components/Modern";
import { Reveal } from "@/components/Motion";
import PowerConsole from "@/components/PowerConsole";
import { KIT, SPECS } from "@/lib/data";

export const metadata = { title: "VS3000 | Vroom Power", description: "The VS3000 solar-direct control center: four AC outlets, up to 3,000 W, built-in transfer switch." };

export default function Page() {
  return (
    <>
      <section className="phero"><div className="wrap"><span className="eyebrow light">VS3000 · Solar-direct personal power station</span><h1><Kinetic text="Intelligent. Efficient. *Resilient.*" /></h1>
        <p>A patent-pending control center that turns sunlight into usable AC power without a battery, net metering or a grid connection.</p>
        <div className="hero-cta"><Link className="btn btn-o2" href="/get-a-quote">Get a quote <Ico name="arrow" size={18} /></Link></div></div></section>

      <section className="sec">
        <div className="wrap split">
          <Reveal><div className="photo tall"><Image src="/img/how.jpg" alt="VS3000 labeled diagram: forecaster, multi-port delivery and AC input" fill sizes="(max-width:900px) 100vw, 45vw" style={{ objectFit: "contain", background: "#fff" }} priority /></div></Reveal>
          <Reveal delay={100}>
            <span className="eyebrow">Specifications</span><h2 className="h2"><Kinetic text="The numbers, *plainly.*" /></h2>
            <dl className="specs">{SPECS.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
          </Reveal>
        </div>
      </section>

      <section className="sec dark">
        <div className="wrap">
          <Reveal className="head2"><div><span className="eyebrow light">Interactive</span><h2 className="h2"><Kinetic text="Smart load *management.*" /></h2></div>
            <p className="lead">The Forecaster measures available wattage without loads, then the VS3000 serves outlets in priority order.</p></Reveal>
          <Reveal delay={80}><PowerConsole /></Reveal>
        </div>
      </section>

      <section className="sec warm">
        <div className="wrap">
          <Reveal><span className="eyebrow">In the box</span><h2 className="h2"><Kinetic text="A full kit, *2 hours* to run." /></h2>
            <p className="lead">Plug-and-play: no permitting, no hardwiring, no electrician, no programming, no moving parts. 2 friends, 2 tools, 2 hours.</p></Reveal>
          <div className="kit">{KIT.map((k, n) => <Reveal key={k.t} delay={n * 60}><Spot className="kcard"><span className="hn">0{n + 1}</span><h3>{k.t}</h3><p>{k.d}</p></Spot></Reveal>)}</div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <Reveal><span className="eyebrow">Load management</span><h2 className="h2"><Kinetic text="Full sun or *partly cloudy.*" /></h2></Reveal>
          <div className="duo">
            <Reveal><figure><Image src="/img/sun.png" alt="Four-stage priority charging in full sun" width={500} height={500} /><figcaption>Full sun: four-stage priority charging</figcaption></figure></Reveal>
            <Reveal delay={90}><figure><Image src="/img/cloud.png" alt="Four-stage priority charging in partly cloudy conditions" width={500} height={500} /><figcaption>Partly cloudy: priorities keep the important loads running</figcaption></figure></Reveal>
          </div>
        </div>
      </section>

      <section className="sec ice">
        <div className="wrap split">
          <Reveal><span className="eyebrow">FAQ</span><h2 className="h2"><Kinetic text="Questions, *answered.*" /></h2><p className="lead">Sold through Authorized Dealers. Ask your dealer for the full spec sheet.</p></Reveal>
          <Reveal delay={100}><Faq /></Reveal>
        </div>
      </section>

      <section className="cta"><div className="wrap cta-in"><div><h2><Kinetic text="Get your *VS3000.*" /></h2><p>We&apos;ll send your request to the closest Authorized Dealer.</p></div><Link className="btn btn-w" href="/get-a-quote">Get a quote <Ico name="arrow" size={18} /></Link></div></section>
    </>
  );
}
