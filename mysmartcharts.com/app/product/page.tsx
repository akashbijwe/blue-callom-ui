import Image from "next/image";
import Link from "next/link";
import Ico from "@/components/Ico";
import { NotesToVisual, PatientDemo } from "@/components/Demo";
import { Kinetic, ScrollSteps, Spot } from "@/components/Modern";
import { Reveal } from "@/components/Motion";
import { FEATURES, STEPS } from "@/lib/data";

export const metadata = { title: "Product | SMARTCharts", description: "Patient Overview, Therapy Progression and Automated Insights embedded in your EHR." };

export default function Page() {
  return (
    <>
      <section className="phero"><div className="wrap"><span className="eyebrow">Product</span><h1><Kinetic text="One page. *Complete insight* from admission to discharge." /></h1>
        <p>SMARTCharts gives your team one real-time view that turns therapy notes into defendable discharge recommendations.</p>
        <div className="hero-cta"><Link className="btn btn-p" href="/contact">Book a discovery call <Ico name="arrow" size={18} /></Link></div></div></section>

      <section className="sec">
        <div className="wrap">
          <div className="feats">{FEATURES.map((f, n) => <Reveal key={f.t} delay={n * 80}><Spot className="fcard" tilt><span className="fi" style={{ background: f.c }}><Ico name={f.i} size={24} /></span><h3>{f.t}</h3><p>{f.d}</p></Spot></Reveal>)}</div>
        </div>
      </section>

      <section className="sec tint">
        <div className="wrap">
          <Reveal className="head2"><div><span className="eyebrow">Interactive</span><h2 className="h2"><Kinetic text="Patient overview, *live.*" /></h2></div><p className="lead">Sample data only. Drag the session slider and click the rings.</p></Reveal>
          <Reveal delay={80}><PatientDemo /></Reveal>
        </div>
      </section>

      <section className="sec">
        <div className="wrap split">
          <Reveal><span className="eyebrow">Embedded in your EHR</span><h2 className="h2"><Kinetic text="No extra steps. *No extra tabs.*" /></h2><ScrollSteps steps={STEPS} /></Reveal>
          <Reveal delay={100}><NotesToVisual /></Reveal>
        </div>
      </section>

      <section className="sec tint">
        <div className="wrap"><Reveal><div className="shot"><Image src="/img/mockup.png" alt="SMARTCharts on laptop, tablet and phone" width={1165} height={534} sizes="(max-width:900px) 92vw, 900px" /></div></Reveal></div>
      </section>

      <section className="cta"><div className="wrap cta-in"><div><h2><Kinetic text="Book a *discovery call.*" /></h2><p>We&apos;ll show you SMARTCharts on your workflow.</p></div><Link className="btn btn-w" href="/contact">Get started <Ico name="arrow" size={18} /></Link></div></section>
    </>
  );
}
