import Image from "next/image";
import Link from "next/link";
import Ico from "@/components/Ico";
import { Emi, EnquiryForm, HeroSlider, ProjectGrid, Verticals } from "@/components/Interactive";
import { Kinetic } from "@/components/Modern";
import { CountUp, Reveal } from "@/components/Motion";
import { AWARDS, POSTS, PROJECTS, SITE } from "@/lib/data";

const AMEN = ["Rooftop infinity pools", "Wellness spas", "Co-working lounges", "Concierge services", "Gated communities", "Clubhouses", "Landscaped podiums", "Children’s play areas"];

export default function Home() {
  const f = PROJECTS[0];
  return (
    <main>
      <section className="hero-w">
        <HeroSlider />
        <div className="wrap stats">
          <div><b>{SITE.since}</b><span>established</span></div>
          <div><b><CountUp to={33} suffix="+" /></b><span>years of experience</span></div>
          <div><b><CountUp to={1} suffix="M+" /></b><span>sq.ft. constructed</span></div>
          <div><b><CountUp to={2000} suffix="+" /></b><span>happy families & businesses</span></div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap split">
          <Reveal>
            <span className="eyebrow dk">Welcome to MD Aishwaryam</span>
            <h2 className="h2"><Kinetic text="Luxury with a purpose. *Legacy with integrity.*" /></h2>
            <p className="lead dk">Since 1991, MD Aishwaryam has grown into one of Pune’s most respected real estate developers, known for luxury residential projects, high-end commercial spaces and thoughtfully designed smart homes. Every square foot we build is a reflection of trust, innovation and timeless elegance.</p>
            <Link className="btn btn-d" href="/about">Our story <Ico name="arrow" size={18} /></Link>
          </Reveal>
          <Reveal delay={120}>
            <div className="duo"><div className="d1"><Image src="/img/r5.jpg" alt="Landscaped podium garden with seating and palms" fill sizes="(max-width:900px) 70vw, 380px" style={{ objectFit: "cover" }} /></div><div className="d2"><Image src="/img/r4.jpg" alt="Modern building with timber-clad facade" fill sizes="(max-width:900px) 60vw, 320px" style={{ objectFit: "cover" }} /></div><div className="badge"><b>33+</b><span>years of<br />trust</span></div></div>
          </Reveal>
        </div>
      </section>

      <section className="sec ink-s">
        <div className="wrap">
          <Reveal className="head center"><span className="eyebrow">Our vertical offerings</span><h2 className="h2"><Kinetic text="Spaces designed to *elevate everyday life.*" /></h2></Reveal>
          <Reveal><Verticals /></Reveal>
        </div>
      </section>

      <section className="feat">
        <Image src="/img/r2.jpg" alt="" fill sizes="100vw" style={{ objectFit: "cover" }} />
        <div className="wrap feat-g">
          <Reveal>
            <span className="eyebrow">Now selling · {f.area}</span>
            <h2 className="h2"><Kinetic text="Aishwaryam *Future.*" /></h2>
            <p className="lead">{f.tag}. Your home, your future.</p>
            <ul className="facts"><li><b>{f.beds}</b><span>residences</span></li><li><b>Ongoing</b><span>under construction</span></li><li><b>RERA</b><span>{f.rera}</span></li></ul>
            <div className="cta"><Link className="btn btn-m" href={`/projects/${f.slug}`}>Explore the project <Ico name="arrow" size={18} /></Link><Link className="btn btn-gh" href="/contact#enquire">Book a site visit</Link></div>
          </Reveal>
          <Reveal delay={120}><div className="feat-c"><Image src="/img/future-poster.jpg" alt="Aishwaryam Future, Punawale: your home, your future" fill sizes="(max-width:900px) 70vw, 380px" style={{ objectFit: "cover" }} /></div></Reveal>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <Reveal className="head split-h"><div><span className="eyebrow dk">Our projects</span><h2 className="h2"><Kinetic text="Addresses *people are proud of.*" /></h2></div><Link className="btn btn-ln" href="/projects">All projects <Ico name="arrow" size={18} /></Link></Reveal>
          <Reveal><ProjectGrid /></Reveal>
        </div>
      </section>

      <div className="mq" aria-hidden="true"><div className="mq-t">{[...AMEN, ...AMEN].map((t, i) => <span key={i}>{t}<em>◆</em></span>)}</div></div>

      <section className="sec">
        <div className="wrap">
          <Reveal className="head center"><span className="eyebrow dk">Recognition</span><h2 className="h2"><Kinetic text="Trust, *recognised.*" /></h2></Reveal>
          <div className="awards">{AWARDS.map(([y, t], i) => <Reveal key={t} delay={i * 90}><div className="aw"><Image src={i % 2 ? "/img/ribbon.png" : "/img/trophy.png"} alt="" width={110} height={110} /><small>{y}</small><h3>{t}</h3></div></Reveal>)}</div>
        </div>
      </section>

      <section className="sec ivory">
        <div className="wrap split">
          <Reveal><span className="eyebrow dk">Plan your purchase</span><h2 className="h2"><Kinetic text="Know your *monthly EMI.*" /></h2><p className="lead dk">Slide to estimate the monthly instalment for your dream home. Talk to our team for loan assistance and current offers.</p></Reveal>
          <Reveal delay={100}><Emi /></Reveal>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <Reveal className="head split-h"><div><span className="eyebrow dk">News & blogs</span><h2 className="h2"><Kinetic text="Insights from *Pune real estate.*" /></h2></div><a className="btn btn-ln" href="https://www.mdaishwaryam.com/blog" target="_blank" rel="noopener">Read the blog <Ico name="arrow" size={18} /></a></Reveal>
          <div className="posts">{POSTS.map((p, i) => <Reveal key={p.t} delay={i * 90}><a className="post" href="https://www.mdaishwaryam.com/blog" target="_blank" rel="noopener"><small>{p.d}</small><h3>{p.t}</h3><span>Read more <Ico name="arrow" size={16} /></span></a></Reveal>)}</div>
        </div>
      </section>

      <section className="sec ink-s">
        <div className="wrap split">
          <Reveal>
            <span className="eyebrow">Let’s start a conversation</span>
            <h2 className="h2"><Kinetic text="Your next landmark *begins here.*" /></h2>
            <p className="lead">Dream home, the perfect commercial space or an exclusive pre-launch investment: our team will guide you every step of the way, with personalised consultations and site visits.</p>
            <a className="big-tel" href={`tel:${SITE.tel}`}><Ico name="phone" size={22} /> {SITE.phone}</a>
          </Reveal>
          <Reveal delay={100}><div className="cbox"><h3>Help us reach you</h3><EnquiryForm /></div></Reveal>
        </div>
      </section>
    </main>
  );
}
