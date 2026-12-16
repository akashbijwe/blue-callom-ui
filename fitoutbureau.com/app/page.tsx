import Image from "next/image";
import Link from "next/link";
import Ico from "@/components/Ico";
import { Faq, HeroFrame, Planner, SectorIndex } from "@/components/Interactive";
import { Kinetic, ScrollSteps } from "@/components/Modern";
import { CountUp, Reveal } from "@/components/Motion";
import { FeaturedGrid, LogoBand, ServiceIndex, VisitCard, Voices } from "@/components/Sections";
import { SITE, STEPS } from "@/lib/data";

export default function Home() {
  return (
    <main>
      <section className="hero">
        <div className="wrap hero-g">
          <div className="hero-t">
            <span className="eyebrow mono">Dubai · Al Quoz · Interior design and fit-out</span>
            <h1><Kinetic text="We fit out the *spaces* people walk into." /></h1>
            <p className="lead">Architectural and interior design, joinery, MEP, authority approvals and bespoke furniture. One turnkey team, from the first coffee to handover.</p>
            <div className="cta"><Link className="btn btn-b" href="/projects">View our work <Ico name="arrow" size={18} /></Link><Link className="btn btn-o" href="/contact#enquire">Free consultation</Link></div>
          </div>
          <HeroFrame />
        </div>
        <div className="wrap stats">
          <div><b>{SITE.since}</b><span>established in Dubai</span></div>
          <div><b><CountUp to={10} suffix="+" /></b><span>years in business</span></div>
          <div><b><CountUp to={1000} suffix="+" /></b><span>projects completed</span></div>
          <div><b><CountUp to={700} suffix="+" /></b><span>satisfied clients</span></div>
        </div>
      </section>

      <section className="sec intro">
        <div className="wrap intro-g">
          <Reveal>
            <span className="eyebrow mono">Who we are</span>
            <h2 className="h2">Every space has its own identity <em>and purpose.</em></h2>
          </Reveal>
          <Reveal delay={120}>
            <p className="big">Fitout Bureau Interiors is one of the leading interior design and fit-out companies in Dubai. Since 2013 we have delivered offices, stores, restaurants, hotels and homes, from concept design and detailed drawings to joinery, MEP and custom furniture.</p>
            <p>Whether it&rsquo;s an office, retail store, hospitality establishment or residential property, our team of dedicated professionals ensures each project is executed with the highest level of craftsmanship and attention to detail.</p>
            <Link className="ul" href="/about">More about the studio <Ico name="arrow" size={16} /></Link>
          </Reveal>
        </div>
      </section>

      <LogoBand />

      <section className="sec ink">
        <div className="wrap">
          <Reveal className="head"><span className="eyebrow mono">What we do</span><h2 className="h2">Five kinds of space. <em>One standard.</em></h2></Reveal>
          <Reveal><SectorIndex /></Reveal>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <Reveal className="head row"><div><span className="eyebrow mono">Featured projects</span><h2 className="h2">Visions turned into <em>remarkable realities.</em></h2></div><Link className="btn btn-o" href="/projects">All projects <Ico name="arrow" size={18} /></Link></Reveal>
          <FeaturedGrid />
        </div>
      </section>

      <section className="sec paper2">
        <div className="wrap">
          <Reveal className="head row"><div><span className="eyebrow mono">Services</span><h2 className="h2">Everything a fit-out needs, <em>under one roof.</em></h2></div><Link className="btn btn-o" href="/services">All services <Ico name="arrow" size={18} /></Link></Reveal>
          <ServiceIndex limit={8} />
        </div>
      </section>

      <section className="sec">
        <div className="wrap proc">
          <Reveal className="proc-h">
            <span className="eyebrow mono">How a project runs</span>
            <h2 className="h2">From concept to handover, <em>no surprises.</em></h2>
            <p className="lead dk">See exactly how your space will look before a single nail is hammered, with a dedicated project manager and a clear timeline from day one.</p>
            <div className="proc-i"><Image src="/img/c07.jpg" alt="Curved reception desk with arched glass partition" fill sizes="(max-width:900px) 92vw, 420px" style={{ objectFit: "cover" }} /></div>
          </Reveal>
          <ScrollSteps steps={STEPS} />
        </div>
      </section>

      <section className="sec ink">
        <div className="wrap">
          <Reveal className="head"><span className="eyebrow mono">Plan your fit-out</span><h2 className="h2">Sketch your brief, <em>see a timeline.</em></h2></Reveal>
          <Reveal><Planner /></Reveal>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <Reveal className="head"><span className="eyebrow mono">Clients on camera</span><h2 className="h2">In their own <em>words.</em></h2><p className="lead dk">Hear from the teams behind Casagrand, Loop Dxb, Arada, Artal Fashions, Sunday Media and Taj Al Muluk.</p></Reveal>
          <Voices />
        </div>
      </section>

      <section className="sec paper2">
        <div className="wrap faq-g">
          <Reveal><span className="eyebrow mono">FAQ</span><h2 className="h2">Frequently asked <em>questions.</em></h2></Reveal>
          <Reveal delay={100}><Faq /></Reveal>
        </div>
      </section>

      <section className="sec">
        <div className="wrap"><Reveal><VisitCard /></Reveal></div>
      </section>
    </main>
  );
}
