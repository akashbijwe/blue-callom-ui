import Link from "next/link";
import Ico from "@/components/Ico";
import { PlatformTabs } from "@/components/Interactive";
import { Kinetic, ScrollSteps, Spot } from "@/components/Modern";
import { Reveal } from "@/components/Motion";
import { FEATURES, STEPS } from "@/lib/data";

export const metadata = { title: "Accelerate | Aerial Vantage", description: "A geospatial intelligence platform that processes, analyzes, stores and presents drone data with AI." };

export default function Page() {
  return (
    <>
      <section className="phero"><div className="wrap"><span className="eyebrow light">Accelerate · Software platform</span><h1><Kinetic text="Geospatial intelligence, *accelerated.*" /></h1>
        <p>Accelerate processes, analyzes, stores and presents drone data with AI. One comprehensive and affordable decision support platform, built to shorten the time-to-value of aerial imagery.</p>
        <div className="hs-cta"><Link className="btn btn-p" href="/contact">Schedule a demo <Ico name="arrow" size={18} /></Link></div></div></section>

      <section className="sec">
        <div className="wrap">
          <Reveal><span className="eyebrow">How it&apos;s organized</span><h2 className="h2"><Kinetic text="Areas, projects, runs, *lineage.*" /></h2></Reveal>
          <Reveal delay={80}><PlatformTabs /></Reveal>
        </div>
      </section>

      <section className="sec ice">
        <div className="wrap">
          <Reveal><span className="eyebrow">Capabilities</span><h2 className="h2"><Kinetic text="Everything the data *needs.*" /></h2></Reveal>
          <div className="why3">{FEATURES.map((f, n) => <Reveal key={f.t} delay={n * 50}><Spot className="fcard"><span className="wi"><Ico name={f.i} size={22} /></span><h3>{f.t}</h3><p>{f.d}</p></Spot></Reveal>)}</div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap split">
          <Reveal><span className="eyebrow">Workflow</span><h2 className="h2"><Kinetic text="Collect. Manage. *Analyze.*" /></h2>
            <p className="lead">Use all of it, or only the parts you need.</p></Reveal>
          <Reveal delay={100}><ScrollSteps steps={STEPS} /></Reveal>
        </div>
      </section>

      <section className="cta"><div className="wrap cta-in"><div><h2><Kinetic text="See Accelerate *in action.*" /></h2><p>Book a demo and bring a real use case.</p></div><Link className="btn btn-w" href="/contact">Schedule a demo <Ico name="arrow" size={18} /></Link></div></section>
    </>
  );
}
