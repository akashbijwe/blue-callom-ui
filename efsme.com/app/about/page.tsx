import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Ico from "@/components/Ico";
import { Footprint } from "@/components/Interactive";
import { Kinetic } from "@/components/Modern";
import { CountUp, Reveal } from "@/components/Motion";
import { Awards, Certs, CtaBand, PageHero, Timeline } from "@/components/Sections";

export const metadata: Metadata = { title: "About | EFS Facilities Services Group", description: "Why EFS: a regional leader in integrated facilities management across 25 countries, with 40 operating companies and 97% client retention." };

const VALUES = ["Honesty", "Integrity", "People's wellbeing", "Transparency", "Trust", "Progression & development", "Corporate social responsibility", "Teamwork", "Enterprise ownership", "Innovation", "Mutual respect", "Diversity & inclusion"];

export default function About() {
  return (
    <main>
      <PageHero eyebrow="Why EFS" title="Leading across *MEASA,* building sustainable enterprises." lead="From a small platform to more than 75 million sq. metres of managed area, 40 operating companies and 97% client retention." img="/img/hq-banner.jpg" pos="40% 50%" />

      <section className="sec">
        <div className="wrap who">
          <Reveal className="who-img"><div className="frame"><Image src="/img/electrical.jpg" alt="EFS engineers at an electrical panel" fill sizes="(max-width:900px) 92vw, 520px" style={{ objectFit: "cover" }} /></div></Reveal>
          <Reveal delay={100}>
            <span className="eyebrow dk">Who we are</span>
            <h2 className="h2">A regional leader in <em>integrated FM.</em></h2>
            <p className="lead dk">EFS is a regional leader in integrated facilities management across 25 countries. We offer services from design and development to operational performance assessment, review, stabilisation and transformation.</p>
            <p className="lead dk">EFS has surpassed 2.5 billion USD in contract backlog, with 97% client retention, and works with 500+ government and multinational clients.</p>
            <div className="mini"><div><b><CountUp to={75} suffix="M+" /></b><span>sq. metres managed</span></div><div><b><CountUp to={40} /></b><span>operating companies</span></div><div><b><CountUp to={97} suffix="%" /></b><span>client retention</span></div></div>
          </Reveal>
        </div>
      </section>

      <section className="sec ink">
        <div className="wrap">
          <Reveal className="head"><span className="eyebrow">Vision, mission and values</span><h2 className="h2"><Kinetic text="Our industry-*ready* approach." /></h2></Reveal>
          <div className="vm">
            <Reveal><div className="vm-c"><small className="mono">Vision</small><p>To be the preferred facilities management service provider of choice.</p></div></Reveal>
            <Reveal delay={80}><div className="vm-c"><small className="mono">Mission</small><p>To ensure superior service delivery by engaging stakeholders to take ownership and build a sustainable enterprise.</p></div></Reveal>
          </div>
          <Reveal><ul className="vals">{VALUES.map((v) => <li key={v}>{v}</li>)}</ul></Reveal>
          <Reveal><h3 className="sub">Accreditations</h3><Certs /></Reveal>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <Reveal className="head"><span className="eyebrow dk">Global presence</span><h2 className="h2">Committed to <em>worldwide</em> improvement.</h2><p className="lead dk">We currently serve 25 countries with 40 operating companies, 500+ prestigious clients and 75+ service lines, managing more than 75 million sq. metres.</p></Reveal>
          <Reveal><div className="fp light"><Footprint /></div></Reveal>
        </div>
      </section>

      <section className="sec paper" id="awards">
        <div className="wrap">
          <Reveal className="head"><span className="eyebrow dk">Awards</span><h2 className="h2">The <em>chosen</em> ones.</h2><p className="lead dk">EFS has been the winning candidate for several records and awards since 2014, with accreditations that reflect its credibility in the industry.</p></Reveal>
          <Awards />
        </div>
      </section>

      <section className="sec">
        <div className="wrap tlw">
          <Reveal><span className="eyebrow dk">Legacy</span><h2 className="h2">A heritage of <em>trust.</em></h2><p className="lead dk">Selected milestones from the EFS journey.</p></Reveal>
          <Timeline />
        </div>
      </section>

      <section className="sec paper" id="people">
        <div className="wrap ppl">
          <Reveal className="ppl-img"><div className="frame wide"><Image src="/img/people.jpg" alt="EFS people gathered outdoors" fill sizes="(max-width:900px) 92vw, 640px" style={{ objectFit: "cover" }} /></div></Reveal>
          <Reveal delay={100}>
            <span className="eyebrow dk">People first</span>
            <h2 className="h2">Where people <em>come first.</em></h2>
            <p className="lead dk">EFS has seized a global opportunity with determined, committed employees from over 70 nationalities. Employee wellbeing and growth come first, with coaching available to all EFSians and a no-discrimination policy.</p>
            <p className="lead dk">Moulding leaders for tomorrow: a BICSc-accredited Centre of Excellence and a Centre of Technical Excellence support talent development across hard and soft services.</p>
            <a className="btn btn-ln" href="https://efsme.com/careers/" target="_blank" rel="noopener">View careers <Ico name="arrow" size={18} /></a>
          </Reveal>
        </div>
      </section>
      <CtaBand />
    </main>
  );
}
