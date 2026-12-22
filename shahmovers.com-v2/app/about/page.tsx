import type { Metadata } from "next";
import Image from "next/image";
import { Close, Faq, PageHead } from "@/components/Sections";
import { FAQ, STATS, WHY } from "@/lib/data";

export const metadata: Metadata = { title: "About | Shah Movers", description: "Shah Movers has provided moving and shifting services across the UAE since 2003." };

export default function About() {
  const [clients, moves, years] = STATS;
  return (
    <main id="main">
      <PageHead title="Movers and packers in Dubai." lead="A relocation company that keeps evolving. Our specialization is moving." />
      <section className="section">
        <div className="container about">
          <div className="about__text">
            <p className="lead">Since 2003 we have provided moving and shifting services in different cities of the UAE. Our movers are professionals who take care of transportation and loading, and thanks to the variety of our transport, we are ready to complete journeys of any complexity.</p>
          </div>
          <div className="about__pic">
            <figure className="photo"><Image src="/img/crew.jpg" alt="Shah Movers crew carrying a carpet and a box beside a moving van" fill sizes="(min-width: 60rem) 40vw, 100vw" /></figure>
            <p className="caption">The Shah Movers crew on a house move.</p>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="plate cast">
            <div className="cast__big"><span className="fig">{clients.n.toLocaleString("en-US")}</span><span>{clients.l}</span></div>
            <ul className="rows rows--one cast__rows">
              <li><span className="fig">{moves.n.toLocaleString("en-US")}</span><p>{moves.l}</p></li>
              <li><span className="fig">{years.n}{years.s}</span><p>{years.l}</p></li>
            </ul>
          </div>
          <div className="about__duo">
  <p className="lead">We offer moving with loaders for villas, offices and apartments, plus rigging, storage, furniture assembly, cargo transportation and garbage collection, by the hour, day or night.</p>
              <p className="lead">Mr. Narayan Banerjee, our Director, has 33 years of experience across engineering disciplines, including 10 years in sustainability in the MENA region, and has been associated with many prestigious projects in the UAE and Middle East.</p>
          </div>
        </div>
      </section>
      <section className="section band-ink">
        <div className="container">
          <div className="sec-head"><h2>Built on trust</h2></div>
          <ul className="rows">{WHY.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ul>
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
