import type { Metadata } from "next";
import Image from "next/image";
import Ico from "@/components/Ico";
import { Faq, Reviews } from "@/components/Interactive";
import { Kinetic } from "@/components/Modern";
import { Reveal } from "@/components/Motion";
import { ContactCTA, PageHero } from "@/components/Sections";
import { WHY } from "@/lib/data";

export const metadata: Metadata = { title: "About | Fixwell", description: "Since 2014, Fixwell has maintained homes across Dubai with bespoke services." };

export default function About() {
  return (
    <main>
      <PageHero eyebrow="About Fixwell" title="Committed to being the best at *what we do.*" lead="Since 2014, we’ve been maintaining homes with bespoke services tailored to the needs of residents across Dubai." />
      <section className="sec"><div className="wrap split">
        <Reveal>
          <span className="eyebrow dk">Dedicated team of professionals</span>
          <p className="lead dk">Fixwell employs experienced professionals led by a highly qualified management team that understands the maintenance industry well. The team provides a 24/7 service desk and ensures prompt on-site response.</p>
          <p className="lead dk">Fixwell runs on the latest technology which streamlines operations, service management and customer service, and uses modern equipment and techniques to minimise downtime and ensure employee and customer safety.</p>
          <ul className="why dkl"><li><span><Ico name="clock" size={20} /></span><div><b>Fast response</b><small>Prompt on-site response.</small></div></li><li><span><Ico name="phone" size={20} /></span><div><b>24/7 service</b><small>Available at the distance of a call.</small></div></li><li><span><Ico name="shield" size={20} /></span><div><b>Core values</b><small>Customer service, performance excellence, integrity and ethics, professionalism, social responsibility.</small></div></li></ul>
        </Reveal>
        <Reveal delay={100}><div className="pools"><Image src="/img/van.jpg" alt="Fixwell service van" fill sizes="(max-width:900px) 92vw, 560px" style={{ objectFit: "cover", objectPosition: "75% 50%" }} /></div></Reveal>
      </div></section>
      <section className="sec plum"><div className="wrap"><Reveal className="head center"><span className="eyebrow">Why choose us</span><h2 className="h2"><Kinetic text="Done right, *every time.*" /></h2></Reveal><div className="vals">{WHY.map(([ic, t, d], i) => <Reveal key={t} delay={i * 80}><div className="val"><span><Ico name={ic} size={30} /></span><h3>{t}</h3><p>{d}</p></div></Reveal>)}</div></div></section>
      <section className="sec"><div className="wrap split"><Reveal><span className="eyebrow dk">Questions</span><h2 className="h2"><Kinetic text="Frequently asked *questions.*" /></h2><p className="lead dk">Can’t find your answer? Call us on the number below.</p></Reveal><Reveal delay={100}><Faq /></Reveal></div></section>
      <section className="sec cream"><div className="wrap split"><Reveal><span className="eyebrow dk">Google reviews</span><h2 className="h2">What clients say</h2></Reveal><Reveal delay={100}><Reviews /></Reveal></div></section>
      <ContactCTA />
    </main>
  );
}
