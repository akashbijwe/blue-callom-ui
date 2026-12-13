import Image from "next/image";
import Link from "next/link";
import Ico from "@/components/Ico";
import MissionPlanner from "@/components/MissionPlanner";
import { Kinetic, Spot } from "@/components/Modern";
import { Reveal } from "@/components/Motion";
import { FLOE_FEATURES } from "@/lib/data";

export const metadata = { title: "FLOE | Aerial Vantage", description: "Fleet Logistics Optimization Engine: mission planning and route optimization for uncrewed aircraft fleets." };

export default function Page() {
  return (
    <>
      <section className="phero"><div className="wrap"><span className="eyebrow light">FLOE · Fleet Logistics Optimization Engine</span><h1><Kinetic text="Mission planning that *thinks* in fleets." /></h1>
        <p>Ground control, simulation and testing, mission planning and backend optimization in one platform, built on NASA-funded UA-FFOpt research.</p>
        <div className="hs-cta"><Link className="btn btn-p" href="/contact">Schedule a demo <Ico name="arrow" size={18} /></Link></div></div></section>

      <section className="sec dark">
        <div className="wrap">
          <Reveal className="mp-head"><div><span className="eyebrow light">Try it</span><h2 className="h2"><Kinetic text="Click to *plan.*" /></h2></div>
            <p className="lead">A small taste of route planning with airspace awareness. Real FLOE optimizes across battery, comms range, timing, weather and crew cost.</p></Reveal>
          <Reveal delay={80}><MissionPlanner /></Reveal>
        </div>
      </section>

      <section className="sec">
        <div className="wrap split">
          <Reveal>
            <span className="eyebrow">Capabilities</span><h2 className="h2"><Kinetic text="Smarter routes, *safer* skies." /></h2>
            <div className="why2">{FLOE_FEATURES.map((f) => <div key={f.t} className="wcard"><span className="wi"><Ico name={f.i} size={22} /></span><div><h3>{f.t}</h3><p>{f.d}</p></div></div>)}</div>
          </Reveal>
          <Reveal delay={100}><Spot className="shotcard"><Image src="/img/floe-ui.png" alt="FLOE optimizer interface" width={768} height={423} /><Image src="/img/floe-routes.png" alt="Optimized flight routes" width={768} height={622} /></Spot></Reveal>
        </div>
      </section>

      <section className="sec ice">
        <div className="wrap">
          <Reveal><span className="eyebrow">Maturity</span><h2 className="h2"><Kinetic text="TRL 3 to *TRL 6.*" /></h2>
            <p className="lead">FLOE is transitioning from TRL 3 to TRL 6 with commercial readiness. Its modular design aims at UAS Traffic Management-style data feeds and predictive anomaly detection, for environmental monitoring, disaster response, farm co-ops, commodity data providers and public safety.</p></Reveal>
        </div>
      </section>

      <section className="cta"><div className="wrap cta-in"><div><h2><Kinetic text="Plan smarter *missions.*" /></h2><p>Ask for a FLOE walkthrough.</p></div><Link className="btn btn-w" href="/contact">Schedule a demo <Ico name="arrow" size={18} /></Link></div></section>
    </>
  );
}
