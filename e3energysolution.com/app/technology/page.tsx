import Image from "next/image";
import Link from "next/link";
import { PullDemo, ServiceTabs } from "@/components/Interactive";
import { Kinetic, ScrollSteps } from "@/components/Modern";
import { Reveal } from "@/components/Motion";
import { SERVICES, STEPS } from "@/lib/data";

export const metadata = { title: "Technology | E3 Energy Solution", description: "Pipe in Pipe Replacement, pig tethering, enhanced ILI data and composite pipe services." };

export default function Page() {
  return (
    <>
      <section className="phero"><div className="wrap"><span className="eyebrow light">Technology</span><h1><Kinetic text="The *remediation revolution." /></h1>
        <p>Replace steel lines with modern hybrid materials, use the existing pipe as the carrier, and get operators back online faster and cheaper.</p></div></section>

      <section className="sec">
        <div className="wrap split">
          <Reveal>
            <span className="eyebrow">The E3 solution</span>
            <h2 className="h2"><Kinetic text="Pipe within a *pipe." /></h2>
            <ul className="ticks">
              <li><b>Replace steel with modern hybrid materials.</b> Composite pipe has pressure ratings as high as steel and is impervious to corrosion.</li>
              <li><b>Use the existing pipe as the carrier.</b> No new construction or easements.</li>
              <li><b>Back online faster and cheaper.</b> At a fraction of replacement cost.</li>
            </ul>
            <p className="lead">The new pipe is fully rated on its own, in sizes from 3″ to 20″, and doesn&apos;t rely on the integrity of the host pipe.</p>
          </Reveal>
          <Reveal delay={100}><div className="photo tall"><Image src="/img/whatwedo.jpg" alt="E3 crew on a pipeline rehabilitation job" fill sizes="(max-width:900px) 100vw, 50vw" style={{ objectFit: "cover" }} priority /></div></Reveal>
        </div>
      </section>

      <section className="sec dark"><div className="wrap"><Reveal><PullDemo /></Reveal></div></section>

      <section className="sec" id="services">
        <div className="wrap">
          <Reveal><span className="eyebrow">Services</span><h2 className="h2"><Kinetic text="Everything the *line needs." /></h2></Reveal>
          <Reveal delay={80}><ServiceTabs items={SERVICES} /></Reveal>
        </div>
      </section>

      <section className="sec ice">
        <div className="wrap split">
          <Reveal><span className="eyebrow">How the pull works</span><h2 className="h2"><Kinetic text="Cable, wireline, *done." /></h2><ScrollSteps steps={STEPS} /></Reveal>
          <Reveal delay={100}><div className="photo"><Image src="/img/process.jpg" alt="E3 offshore work platform" fill sizes="(max-width:900px) 100vw, 50vw" style={{ objectFit: "cover" }} /></div></Reveal>
        </div>
      </section>

      <section className="cta"><div className="wrap cta-in"><h2><Kinetic text="Let&apos;s *scope your line." /></h2><p>Tell us the size and length. Get budgetary pricing quickly.</p><Link className="btn btn-w" href="/contact?i=scope">Scope a line</Link></div></section>
    </>
  );
}
