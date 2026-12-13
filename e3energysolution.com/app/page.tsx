import Image from "next/image";
import Link from "next/link";
import HeroSlider from "@/components/HeroSlider";
import { CompareToggle, PullDemo } from "@/components/Interactive";
import Icon from "@/components/Icon";
import { CountUp, Reveal } from "@/components/Motion";
import { Kinetic, ScrollSteps, Spot } from "@/components/Modern";
import { LOCATIONS, SERVICES, STEPS, WHY } from "@/lib/data";

export default function Home() {
  return (
    <>
      <HeroSlider />

      <section className="strip">
        <div className="wrap strip-g">
          <div><b>3″–20″</b><span>composite pipe sizes</span></div>
          <div><b>~2 mi</b><span>pulled per pass</span></div>
          <div><b>US + Canada</b><span>regulatory approval, per E3</span></div>
          <div><b>On & offshore</b><span>proven repeatedly</span></div>
        </div>
      </section>

      <section className="sec dark" id="pull">
        <div className="wrap">
          <Reveal><span className="eyebrow light">The remediation revolution</span>
            <h2 className="h2"><Kinetic text="Watch a pipeline get a *second life." /></h2>
            <p className="lead">The existing steel becomes the carrier. Composite pipe goes in through it, so nothing has to be dug up. Drag the slider or press play.</p></Reveal>
          <Reveal delay={100}><PullDemo /></Reveal>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <Reveal><span className="eyebrow">What we do</span><h2 className="h2"><Kinetic text="One team for the whole *line." /></h2></Reveal>
          <div className="bento">
            {SERVICES.map((s, n) => (
              <Reveal key={s.k} delay={n * 70} className={`b b${n + 1}`}>
                <Spot className="bcard" tilt>
                  <Image src={s.img} alt="" fill sizes="(max-width:900px) 100vw, 40vw" style={{ objectFit: "cover" }} />
                  <div className="bover"><h3>{s.t}</h3><p>{s.d}</p></div>
                </Spot>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="sec ice">
        <div className="wrap split">
          <Reveal>
            <span className="eyebrow">Why pipe in pipe</span>
            <h2 className="h2"><Kinetic text="Faster. Cheaper. No *dig-up." /></h2>
            <p className="lead">Pressure ratings as high as steel, impervious to corrosion, and no new easements. Flip the switch to compare.</p>
            <Link className="btn btn-b" href="/technology">Explore the technology</Link>
          </Reveal>
          <Reveal delay={120}><CompareToggle /></Reveal>
        </div>
      </section>

      <section className="sec">
        <div className="wrap split">
          <Reveal><div className="photo tall"><Image src="/img/process.jpg" alt="E3 offshore work platform" fill sizes="(max-width:900px) 100vw, 50vw" style={{ objectFit: "cover" }} /></div></Reveal>
          <Reveal delay={100}>
            <span className="eyebrow">The process</span>
            <h2 className="h2"><Kinetic text="Three steps from rusty to *rated." /></h2>
            <ScrollSteps steps={STEPS} />
          </Reveal>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <Reveal><span className="eyebrow">Why E3</span><h2 className="h2"><Kinetic text="More than a *contractor." /></h2></Reveal>
          <div className="grid3">
            {WHY.map((w, n) => (
              <Reveal key={w.t} delay={n * 60}>
                <Spot className="card"><span className="ic"><Icon name={w.i} /></span><h3>{w.t}</h3><p>{w.d}</p></Spot>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="sec green">
        <div className="wrap split">
          <Reveal>
            <span className="eyebrow dk">ESG benefits</span>
            <h2 className="h2 dk"><Kinetic text="Less digging. Far less *carbon." /></h2>
            <p className="lead dk">Negligible surface and community disturbance. E3 notes that the Canadian Province of BC acknowledges a 75% reduction in carbon emissions compared to replacement.</p>
            <Link className="btn btn-d" href="/about#esg">Read more</Link>
          </Reveal>
          <Reveal delay={120}><div className="big"><b><CountUp to={75} suffix="%" /></b><span>lower carbon emissions vs. replacement (BC, as cited by E3)</span></div></Reveal>
        </div>
      </section>

      <section className="sec">
        <div className="wrap split">
          <Reveal>
            <span className="eyebrow">Locations</span>
            <h2 className="h2"><Kinetic text="Crews across *Canada and the US." /></h2>
            <ul className="chips">{LOCATIONS.map((l) => <li key={l}><Icon name="pin" /> {l}</li>)}</ul>
          </Reveal>
          <Reveal delay={100}><div className="photo"><Image src="/img/locations.jpg" alt="Map of E3 office and operations locations" fill sizes="(max-width:900px) 100vw, 50vw" style={{ objectFit: "cover", objectPosition: "top" }} /></div></Reveal>
        </div>
      </section>

      <section className="cta">
        <div className="wrap cta-in">
          <h2><Kinetic text="Got a line that's *running out of life?" /></h2>
          <p>Send us the size and length. We&apos;ll come back with budgetary pricing.</p>
          <Link className="btn btn-w" href="/contact?i=budget">Get budget pricing</Link>
        </div>
      </section>
    </>
  );
}
