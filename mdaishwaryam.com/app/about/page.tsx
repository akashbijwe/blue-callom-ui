import type { Metadata } from "next";
import Image from "next/image";
import Ico from "@/components/Ico";
import { Kinetic } from "@/components/Modern";
import { CountUp, Reveal } from "@/components/Motion";
import { PageHero } from "@/components/Sections";
import { AWARDS, LEADERS, PILLARS } from "@/lib/data";

export const metadata: Metadata = { title: "About | MD Aishwaryam", description: "Since 1991, MD Aishwaryam has delivered luxury residential projects and commercial spaces in Pune." };

export default function About() {
  return (
    <main>
      <PageHero img="/img/r6.jpg" eyebrow="About us" title="Crafting landmarks. *Creating legacies.*" lead="Luxury with a purpose. Legacy with integrity." />
      <section className="sec">
        <div className="wrap split">
          <Reveal>
            <span className="eyebrow dk">Who we are</span>
            <p className="lead dk">Since our inception in 1991, MD Aishwaryam has grown to become one of Pune’s most respected real estate developers, known for delivering luxury residential projects, high-end commercial spaces and thoughtfully designed smart homes.</p>
            <p className="lead dk">Headquartered in Pune, MD Aishwaryam is a design-led, customer-focused real estate brand. Each project is crafted with a focus on aesthetics, functionality, sustainability and long-term value. We have delivered over <b>1 million sq.ft.</b> of construction, welcoming more than <b>2,000 happy families and businesses</b>.</p>
            <div className="nums"><div><b><CountUp to={33} suffix="+" /></b><span>years</span></div><div><b><CountUp to={1} suffix="M+" /></b><span>sq.ft. built</span></div><div><b><CountUp to={2000} suffix="+" /></b><span>families</span></div></div>
          </Reveal>
          <Reveal delay={100}><div className="duo"><div className="d1"><Image src="/img/r3.jpg" alt="Commercial promenade with shops and cafes" fill sizes="(max-width:900px) 70vw, 380px" style={{ objectFit: "cover" }} /></div><div className="d2"><Image src="/img/r1.jpg" alt="Retail frontage of Aishwaryam Future" fill sizes="(max-width:900px) 60vw, 320px" style={{ objectFit: "cover" }} /></div></div></Reveal>
        </div>
      </section>
      <section className="sec ink-s">
        <div className="wrap">
          <Reveal className="head center"><span className="eyebrow">Vision & mission</span><h2 className="h2"><Kinetic text="More than construction: *lifestyle spaces that endure.*" /></h2></Reveal>
          <div className="pil"><Reveal><div className="vis"><small>Our vision</small><p>To be recognised as India’s most admired premium real estate brand, known for redefining luxury through thoughtful design, and to set new benchmarks in urban architecture, customer satisfaction and ethical business practices.</p></div></Reveal>
            <div className="pil-l">{PILLARS.map(([t, d], i) => <Reveal key={t} delay={i * 90}><div className="pi"><span><Ico name="check" size={18} stroke={2.6} /></span><div><b>{t}</b><small>{d}</small></div></div></Reveal>)}</div></div>
        </div>
      </section>
      <section className="sec">
        <div className="wrap">
          <Reveal className="head center"><span className="eyebrow dk">Our leaders</span><h2 className="h2"><Kinetic text="Visionaries, engineers and *creative thinkers.*" /></h2></Reveal>
          <div className="lead-g">{LEADERS.map((l, i) => <Reveal key={l.n} delay={i * 100}><div className="ld"><span>{l.n.replace("Mr. ", "")[0]}</span><h3>{l.n}</h3><small>{l.r}</small><p>{l.t}</p></div></Reveal>)}</div>
        </div>
      </section>
      <section className="sec ivory">
        <div className="wrap"><Reveal className="head center"><span className="eyebrow dk">Achievements</span><h2 className="h2"><Kinetic text="Quality, *recognised.*" /></h2></Reveal>
          <div className="awards">{AWARDS.map(([y, t], i) => <Reveal key={t} delay={i * 90}><div className="aw"><Image src={i % 2 ? "/img/ribbon.png" : "/img/trophy.png"} alt="" width={110} height={110} /><small>{y}</small><h3>{t}</h3></div></Reveal>)}</div></div>
      </section>
    </main>
  );
}
