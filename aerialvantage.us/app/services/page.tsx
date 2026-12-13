import Image from "next/image";
import Link from "next/link";
import Ico from "@/components/Ico";
import { NdviCompare } from "@/components/Interactive";
import { Kinetic, ScrollSteps } from "@/components/Modern";
import { Reveal } from "@/components/Motion";
import { STEPS } from "@/lib/data";

export const metadata = { title: "Services | Aerial Vantage", description: "Drone Flights as a Service and data and imagery analytics." };

const FLY = [{ t: "Engage", d: "Tell us your use case and the area you need covered." }, { t: "We fly", d: "We plan, fly and log the mission, collecting data to your needs." }, { t: "You review", d: "Data is uploaded to Accelerate for review, with full lineage." }];

export default function Page() {
  return (
    <>
      <section className="phero"><div className="wrap"><span className="eyebrow light">Services</span><h1><Kinetic text="We fly it. You *decide.*" /></h1>
        <p>For customers who want Accelerate&apos;s value but lack the time or capability to fly missions. We specialize in airborne sensing and aerial imagery over large areas.</p></div></section>

      <section className="sec">
        <div className="wrap split">
          <Reveal><span className="eyebrow">Drone Flights as a Service</span><h2 className="h2"><Kinetic text="Plan, fly and log your next *mission.*" /></h2>
            <ol className="flow">{FLY.map((s, n) => <li key={s.t}><b>0{n + 1}</b><div><h4>{s.t}</h4><p>{s.d}</p></div></li>)}</ol>
            <Link className="btn btn-p" href="/contact">Request a mission <Ico name="arrow" size={18} /></Link></Reveal>
          <Reveal delay={100}><div className="photo"><Image src="/img/fleet.jpg" alt="Aerial view of farmland" fill sizes="(max-width:900px) 100vw, 45vw" style={{ objectFit: "cover" }} /></div></Reveal>
        </div>
      </section>

      <section className="sec dark" id="analytics">
        <div className="wrap split">
          <Reveal><span className="eyebrow light">Data &amp; imagery analytics</span><h2 className="h2"><Kinetic text="AI that reads the *imagery.*" /></h2>
            <p className="lead">Software for processing and storing drone data with AI, plus data scientists on demand to train, validate, deploy and scale deep-learning models on video, weather and radar data.</p>
            <ul className="chips">{["Computer vision", "Classification", "Anomaly detection", "Thermal analysis"].map((c) => <li key={c}>{c}</li>)}</ul></Reveal>
          <Reveal delay={100}><div className="photo"><Image src="/img/hero2.jpg" alt="Data visualization" fill sizes="(max-width:900px) 100vw, 45vw" style={{ objectFit: "cover" }} /></div></Reveal>
        </div>
      </section>

      <section className="sec">
        <div className="wrap split">
          <Reveal><span className="eyebrow">Agriculture program</span><h2 className="h2"><Kinetic text="Grow with *better* data." /></h2>
            <p className="lead">A UAS Remote Sensing Flight Program growing-season test in Michigan with local agricultural, academic and industry partners. Staff agronomists and economists work with growers.</p>
            <ScrollSteps steps={STEPS} /></Reveal>
          <Reveal delay={100}><NdviCompare /></Reveal>
        </div>
      </section>

      <section className="cta"><div className="wrap cta-in"><div><h2><Kinetic text="Have a mission *in mind?*" /></h2><p>Tell us what you need to see.</p></div><Link className="btn btn-w" href="/contact">Contact us <Ico name="arrow" size={18} /></Link></div></section>
    </>
  );
}
