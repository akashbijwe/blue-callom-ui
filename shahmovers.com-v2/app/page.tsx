import Image from "next/image";
import Link from "next/link";
import Planner from "@/components/Planner";
import { Close, Faq } from "@/components/Sections";
import { FAQ, MATERIALS, SERVICES, SITE, STEPS, WHY } from "@/lib/data";

export default function Home() {
  return (
    <main id="main">
      <section className="container hero">
        <figure className="photo hero__photo">
          <Image src="/img/crew.jpg" alt="Two Shah Movers crew members carrying a rolled carpet and a box beside a moving van" fill priority sizes="(min-width: 60rem) 70vw, 100vw" style={{ objectPosition: "50% 30%" }} />
        </figure>
        <div className="hero__plate">
          <h1>Easy, <span className="nowrap">stress-free</span> moving across the UAE.</h1>
          <p>A to Z moving and packing for homes and offices.</p>
          <div className="hero__acts">
            <Link className="btn btn--primary" href="/contact#plan">Get a free quote</Link>
            <a className="btn btn--secondary" href={`tel:${SITE.telOffice}`}>Call {SITE.office}</a>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="sec-head">
            <h2>Everything for your move, under one roof.</h2>
            <p>From a small room to a villa or an entire office.</p>
          </div>
          <ul className="cat">
            {SERVICES.map((s, i) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`}>
                  <span className="fig">0{i + 1}</span>
                  <h3>{s.name}</h3>
                  <p>{s.tag}</p>
                  <span className="go">See the service</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <div className="split__head">
            <h2>From first box to final fixing.</h2>
            <p className="lead">We are a one-stop shop that does the job from start to finish.</p>
          </div>
          <ol className="index">
            {STEPS.map(([t, d], i) => (
              <li key={t}>
                <span className="n fig">0{i + 1}</span>
                <div><h3>{t}</h3><p>{d}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section band-cast" id="plan">
        <div className="container">
          <div className="sec-head">
            <h2>Build your move, get your quote.</h2>
            <p>Pick the size of your move and the help you need.</p>
          </div>
          <Planner idp="home" />
        </div>
      </section>

      <section className="section">
        <div className="container mat-head">
          <h2>Doing a self-move?</h2>
          <div>
            <p className="lead">We supply cartons, tapes, stretch film, foam, bubble wrap and packing paper, and can deliver ahead of your move date.</p>
            <Link className="btn btn--secondary" href="/materials">Buy materials</Link>
          </div>
        </div>
        <ul className="rail" tabIndex={0} aria-label="Packing materials">
          {MATERIALS.map((m, i) => (
            <li key={m.n}>
              <figure className="photo"><Image src={m.img} alt="" fill sizes="(min-width: 60rem) 23vw, 70vw" priority={i < 2} style={{ objectPosition: "35% 60%" }} /></figure>
              <h3>{m.n}</h3>
            </li>
          ))}
        </ul>
      </section>

      <section className="section band-ink">
        <div className="container">
          <div className="sec-head">
            <h2>Moves people recommend.</h2>
          </div>
          <ul className="rows">
            {WHY.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <div className="split__head"><h2>Good to know</h2></div>
          <div className="split__body"><Faq items={FAQ} /></div>
        </div>
      </section>

      <Close />
    </main>
  );
}
