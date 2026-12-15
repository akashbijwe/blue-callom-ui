import type { Metadata } from "next";
import Image from "next/image";
import Ico from "@/components/Ico";
import { Process } from "@/components/Interactive";
import { Kinetic } from "@/components/Modern";
import { Reveal } from "@/components/Motion";
import { ContactCTA, PageHero } from "@/components/Sections";
import { WHY } from "@/lib/data";

export const metadata: Metadata = { title: "About | Primex Technical Services", description: "Primex Renovation: residential and commercial turnkey renovation in Dubai, Sharjah and Abu Dhabi." };

export default function About() {
  return (
    <main>
      <PageHero eyebrow="About us" title="Your trusted home *renovation partner.*" lead="Specialists in residential and commercial turnkey renovation, from design to completion." />
      <section className="sec"><div className="wrap split">
        <Reveal>
          <span className="eyebrow dk">Welcome to Primex Renovation</span>
          <p className="lead dk">We believe your living and working spaces should feel like home. Specialising in both residential and commercial turnkey renovation solutions, we bring your vision to life, from design to completion.</p>
          <p className="lead dk">With over two decades of experience (25+ years in pool and landscaping, and 30+ years of British heritage in landscaping alone), we consistently aim to exceed expectations with craftsmanship and professionalism.</p>
          <p className="lead dk">Our teams manage every phase of the journey: planning and design, construction, interior finishes and the final walkthrough, with <b>transparent communication and attention to detail.</b></p>
        </Reveal>
        <Reveal delay={100}><div className="pools"><Image src="/img/office2.jpg" alt="Modern renovated office interior" fill sizes="(max-width:900px) 92vw, 560px" style={{ objectFit: "cover" }} /></div></Reveal>
      </div></section>
      <section className="sec cream"><div className="wrap"><Reveal className="head center"><span className="eyebrow dk">Our approach</span><h2 className="h2"><Kinetic text="One process, *start to finish.*" /></h2></Reveal><Reveal><Process /></Reveal></div></section>
      <section className="sec plum"><div className="wrap"><div className="vals">{WHY.map(([ic, t, d], i) => <Reveal key={t} delay={i * 80}><div className="val"><span><Ico name={ic} size={30} /></span><h3>{t}</h3><p>{d}</p></div></Reveal>)}</div></div></section>
      <ContactCTA />
    </main>
  );
}
