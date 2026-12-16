import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Ico from "@/components/Ico";
import { CountUp, Reveal } from "@/components/Motion";
import { LogoBand, PageHero } from "@/components/Sections";
import { SITE, TEAM } from "@/lib/data";

export const metadata: Metadata = { title: "About | Fitout Bureau Interiors", description: "Fitout Bureau Interiors has delivered interior design and fit-out projects in Dubai and the UAE since 2013, led by Chairman Mr. Abdul Jaleel." };

export default function About() {
  return (
    <main>
      <PageHero eyebrow="About us" title={<>Design and build, <em>since {SITE.since}.</em></>} lead="One of the leading interior design and fit-out companies in Dubai, specialising in architectural and interior design, fit-out, joinery, MEP, authority approvals and bespoke furniture." img="/img/c01.jpg" />

      <section className="sec tight">
        <div className="wrap ab">
          <Reveal>
            <p className="big">We understand that every space has its unique identity and purpose. With our expertise in materials and finishes, concept design, detailed architectural drawings, FF&amp;E specification and procurement, we bring your vision to life.</p>
          </Reveal>
          <Reveal delay={100}>
            <p>Led by our Chairman, Mr. Abdul Jaleel, Fitout Bureau Interiors has earned a reputation for being one of the top interior fit-out companies in Dubai and the UAE. With his visionary leadership and industry expertise, we have completed numerous prestigious projects across various sectors.</p>
            <p>With a blend of cutting-edge techniques and time-tested craftsmanship, we ensure that every project adheres to the highest standards of quality, from meticulous planning and efficient execution to sustainable solutions and innovative design.</p>
          </Reveal>
        </div>
      </section>

      <section className="sec ink">
        <div className="wrap nums">
          <div><b><CountUp to={10} suffix="+" /></b><span>business years</span></div>
          <div><b><CountUp to={700} suffix="+" /></b><span>satisfied clients</span></div>
          <div><b><CountUp to={1000} suffix="+" /></b><span>projects completed</span></div>
          <div><b><CountUp to={20} suffix="+" /></b><span>ongoing projects</span></div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap quote">
          <Reveal><div className="quote-i"><Image src="/img/c14.jpg" alt="" fill sizes="(max-width:900px) 92vw, 460px" style={{ objectFit: "cover" }} /></div></Reveal>
          <Reveal delay={100}>
            <span className="eyebrow mono">Chairman&rsquo;s message</span>
            <blockquote>
              <p>Our journey, which began in 2013 as a one-person entity, has been one of perseverance and growth. Over the years, we have navigated numerous challenges, matured through our experiences, and evolved into a reputable establishment.</p>
              <p>This success is rooted in our dedication to ensuring client satisfaction, as reflected in the goodwill and testimonials of our valued patrons.</p>
            </blockquote>
            <b className="by">Mr. Abdul Jaleel</b><small className="mono">Founder / Chairman, Fitout Bureau Interiors</small>
          </Reveal>
        </div>
      </section>

      <LogoBand />

      <section className="sec">
        <div className="wrap">
          <Reveal className="head"><span className="eyebrow mono">The team</span><h2 className="h2">Our designs are <em>delivered by.</em></h2></Reveal>
          <div className="tm">
            {TEAM.map((g) => (
              <Reveal key={g.g}><div className="tm-g"><h3 className="mono">{g.g}</h3><ul>{g.p.map(([n, r]) => <li key={n}><b>{n}</b><span>{r}</span></li>)}</ul></div></Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="sec paper2">
        <div className="wrap cta-b"><h2 className="h2">Join us for a cup of coffee and <em>transform your dream into reality.</em></h2><Link className="btn btn-b" href="/contact#enquire">Book a free consultation <Ico name="arrow" size={18} /></Link></div>
      </section>
    </main>
  );
}
