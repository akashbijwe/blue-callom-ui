import Image from "next/image";
import Link from "next/link";
import Icon from "@/components/Icon";
import { Kinetic } from "@/components/Modern";
import { CountUp, Reveal } from "@/components/Motion";
import { LOCATIONS, REPURPOSE } from "@/lib/data";

export const metadata = { title: "About & ESG | E3 Energy Solution", description: "A purpose-built team for the pipeline industry's toughest challenges." };

export default function Page() {
  return (
    <>
      <section className="phero"><div className="wrap"><span className="eyebrow light">Who we are</span><h1><Kinetic text="Built for the *toughest challenges." /></h1>
        <p>E3 is a purpose-built team assembled to tackle the pipeline industry&apos;s toughest challenges using the world&apos;s best technologies.</p></div></section>

      <section className="sec">
        <div className="wrap split">
          <Reveal>
            <span className="eyebrow">Our story</span>
            <h2 className="h2"><Kinetic text="Millions of miles reaching *end of life." /></h2>
            <p className="lead">E3 was founded to address the millions of miles of pipe reaching the end of their useful life through age and internal or external corrosion. A young company, with industry veterans who have deployed billions of infrastructure dollars and constructed thousands of miles of pipeline.</p>
            <p className="lead">We work in extreme environments, from frozen tundra to extreme heat, onshore and offshore, for small independents and major integrated conglomerates.</p>
          </Reveal>
          <Reveal delay={100}><div className="photo tall"><Image src="/img/team.jpg" alt="E3 team on site" fill sizes="(max-width:900px) 100vw, 50vw" style={{ objectFit: "cover" }} priority /></div></Reveal>
        </div>
      </section>

      <section className="sec green" id="esg">
        <div className="wrap split">
          <Reveal>
            <span className="eyebrow dk">ESG benefits</span>
            <h2 className="h2 dk"><Kinetic text="The *energy transition needs pipe too." /></h2>
            <p className="lead dk">Transporting energy is still needed. Pipe in pipe means negligible surface and community disturbance, and existing pipelines, even abandoned ones, can be repurposed.</p>
            <ul className="chips">{REPURPOSE.map((r) => <li key={r}><Icon name="check" /> {r}</li>)}</ul>
          </Reveal>
          <Reveal delay={120}><div className="big"><span className="big-ic"><Icon name="leaf" size={36} /></span><b><CountUp to={75} suffix="%" /></b><span>lower carbon emissions vs. replacement (BC, as cited by E3)</span></div></Reveal>
        </div>
      </section>

      <section className="sec">
        <div className="wrap split">
          <Reveal><span className="eyebrow">Locations</span><h2 className="h2"><Kinetic text="Offices and *operations." /></h2>
            <p className="lead">Offices and operations on both sides of the border, ready to mobilize.</p></Reveal>
          <Reveal delay={100}><div className="locphoto"><Image src="/img/apart2.jpg" alt="E3 field crew on site" fill sizes="(max-width:900px) 100vw, 50vw" style={{ objectFit: "cover" }} /><ul className="loc-chips">{LOCATIONS.map((l) => <li key={l}><Icon name="pin" size={18} /> {l}</li>)}</ul></div></Reveal>
        </div>
      </section>

      <section className="cta"><div className="wrap cta-in"><h2><Kinetic text="Talk to the *team." /></h2><p>Careers, relationships or a line to remediate, we&apos;d like to hear from you.</p><Link className="btn btn-w" href="/contact">Contact E3</Link></div></section>
    </>
  );
}
