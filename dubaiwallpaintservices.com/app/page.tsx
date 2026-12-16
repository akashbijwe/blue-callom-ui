import Image from "next/image";
import Link from "next/link";
import Ico from "@/components/Ico";
import { Faq, HeroStage, QuoteForm, Reviews, ServiceBento, TrustRow, Visualiser } from "@/components/Interactive";
import { Kinetic, ScrollSteps } from "@/components/Modern";
import { CountUp, Reveal } from "@/components/Motion";
import { AREAS, BENEFITS, COLOURS, PERKS, SITE, STEPS, wa } from "@/lib/data";

export default function Home() {
  return (
    <main>
      <section className="hero">
        <div className="wrap hero-g">
          <div className="hero-t">
            <span className="eyebrow">Painting · Wallpaper · Tile fixing · Dubai</span>
            <h1><Kinetic text="Walls with *colour* worth coming home to." /></h1>
            <p className="lead dk">Premium, heat-resistant, eco-friendly paints and a clean, careful team for apartments, villas, offices and commercial properties across Dubai.</p>
            <div className="cta"><Link className="btn btn-g" href="/contact#quote">Get a free quote <Ico name="arrow" size={18} /></Link><a className="btn btn-ln" href={wa("Hello, I'd like a free painting quote.")} target="_blank" rel="noopener"><Ico name="chat" size={18} /> WhatsApp now</a></div>
            <TrustRow />
          </div>
          <HeroStage />
        </div>
      </section>

      <div className="mq" aria-hidden="true"><div className="mq-t">{[0, 1].map((k) => <span key={k}>{COLOURS.map((c) => <b key={c.name + k}><i style={{ background: c.hex }} />{c.name}</b>)}</span>)}</div></div>

      <section className="sec">
        <div className="wrap split">
          <Reveal>
            <span className="eyebrow dk">Trusted wall painting in Dubai</span>
            <h2 className="h2"><Kinetic text="From small apartments to *luxury villas.*" /></h2>
            <p className="lead dk">We are a team of experienced painting professionals providing reliable wall painting across Dubai for residential and commercial properties. Every project is handled with precision and care, using paints made to withstand Dubai’s heat, humidity and changing weather.</p>
            <ul className="perks">{PERKS.map((p) => <li key={p}><Ico name="check" size={16} stroke={2.4} />{p}</li>)}</ul>
            <Link className="btn btn-d" href="/about">About us <Ico name="arrow" size={18} /></Link>
          </Reveal>
          <Reveal delay={120}>
            <div className="duo">
              <div className="d1"><Image src="/img/house.webp" alt="Painter rolling a fresh coat onto a wall" fill sizes="(max-width:900px) 70vw, 380px" style={{ objectFit: "cover" }} /></div>
              <div className="d2"><Image src="/img/apartment.webp" alt="Apartment wall being painted in a fresh green" fill sizes="(max-width:900px) 60vw, 300px" style={{ objectFit: "cover" }} /></div>
              <div className="badge"><b>{SITE.years}</b><span>years of<br />experience</span></div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="sec tint">
        <div className="wrap">
          <Reveal className="head split-h"><div><span className="eyebrow dk">Our services</span><h2 className="h2"><Kinetic text="Everything your walls *need.*" /></h2></div><Link className="btn btn-ln" href="/services">All services <Ico name="arrow" size={18} /></Link></Reveal>
          <Reveal><ServiceBento /></Reveal>
        </div>
      </section>

      <section className="sec dark" id="colours">
        <div className="wrap">
          <Reveal className="head center"><span className="eyebrow lt">Choose your ideal wall colour</span><h2 className="h2"><Kinetic text="Try a colour *before you commit.*" /></h2><p className="lead lt">Pick one of our fifteen featured shades and see how it looks on the wall.</p></Reveal>
          <Reveal><Visualiser /></Reveal>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <Reveal className="head center"><span className="eyebrow dk">Why choose us</span><h2 className="h2"><Kinetic text="One of Dubai’s *best-loved* painting teams." /></h2></Reveal>
          <div className="why">{BENEFITS.map((b, n) => <Reveal key={b.t} delay={n * 100}><div className="wy"><span className="wy-i"><Ico name={b.i} size={26} /></span><h3>{b.t}</h3><p>{b.d}</p></div></Reveal>)}</div>
          <Reveal>
            <div className="stats">
              <div><b>{SITE.years}</b><span>years of experience</span></div>
              <div><b><CountUp to={SITE.projects} suffix="+" /></b><span>projects completed</span></div>
              <div><b>{SITE.rating}<small> / 5</small></b><span>from {SITE.reviews} Google reviews</span></div>
              <div><b>30%</b><span>new-client discount offered, up to</span></div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="sec tint">
        <div className="wrap split steps-w">
          <Reveal><span className="eyebrow dk">How it works</span><h2 className="h2"><Kinetic text="Simple, clean, *on time.*" /></h2><p className="lead dk">We cover floors, furniture and switches before we start, and leave the space clean and tidy when we finish.</p><a className="btn btn-g" href={wa("Hello, I'd like to book a free inspection.")} target="_blank" rel="noopener">Book a free inspection <Ico name="arrow" size={18} /></a></Reveal>
          <ScrollSteps steps={STEPS} />
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <Reveal className="head split-h"><div><span className="eyebrow dk">Happy clients</span><h2 className="h2"><Kinetic text="Rated *4.9* on Google." /></h2></div><p className="lead dk rt">Based on {SITE.reviews} reviews, shown here as published on Google.</p></Reveal>
          <Reviews />
        </div>
      </section>

      <section className="sec ink">
        <div className="wrap">
          <Reveal className="head center"><span className="eyebrow lt">Dubai-wide coverage</span><h2 className="h2"><Kinetic text="Wherever you live in *Dubai.*" /></h2></Reveal>
          <Reveal><div className="areas">{AREAS.map((a) => <span key={a}>{a}</span>)}</div></Reveal>
        </div>
      </section>

      <section className="sec">
        <div className="wrap split faq-w">
          <Reveal><span className="eyebrow dk">Good to know</span><h2 className="h2"><Kinetic text="Frequently *asked.*" /></h2><p className="lead dk">Anything else? Call us on <a href={`tel:${SITE.tel}`} className="ul">{SITE.phone}</a> or message us on WhatsApp.</p></Reveal>
          <Reveal delay={100}><Faq /></Reveal>
        </div>
      </section>

      <section className="sec cta-s" id="quote">
        <div className="wrap split">
          <Reveal><span className="eyebrow lt">Free quote</span><h2 className="h2"><Kinetic text="Book your wall painting *today.*" /></h2><p className="lead lt">Fill out the form and our team will contact you with a free quote. Prefer to chat? Call or WhatsApp {SITE.phone}.</p><a className="big-tel" href={`tel:${SITE.tel}`}><Ico name="phone" size={34} /> {SITE.phone}</a></Reveal>
          <Reveal delay={100}><div className="cbox"><h3>I’d like a quote</h3><QuoteForm idPrefix="h" /></div></Reveal>
        </div>
      </section>
    </main>
  );
}
