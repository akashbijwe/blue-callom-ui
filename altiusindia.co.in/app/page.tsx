import Image from "next/image";
import Link from "next/link";
import Ico from "@/components/Ico";
import { BrandWall, BriefForm, GiftExplorer, LinkArrow, Marquee } from "@/components/Interactive";
import { Kinetic } from "@/components/Modern";
import { Reveal } from "@/components/Motion";
import { CtaBand, Peak } from "@/components/Sections";
import { GIFTS, SERVICED, USP } from "@/lib/data";

export default function Home() {
  return (
    <main>
      <section className="hero">
        <Image className="hero-bg" src="/img/s/1.jpg" alt="" fill priority sizes="100vw" style={{ objectFit: "cover" }} />
        <div className="hero-sh" />
        <Peak className="hero-peak" />
        <div className="wrap hero-c">
          <span className="eyebrow">Pune · Corporate gifting · Service apartments</span>
          <h1><Kinetic text="Gifts that say *higher.* Stays that feel like *home.*" /></h1>
          <p className="lead">Altius India Marketing Solutions takes care of corporate gifting for your employees and service apartments for your business travellers, so you can concentrate on core business matters.</p>
          <div className="cta">
            <Link className="btn btn-l" href="/services/corporate-gifting">Corporate gifting <Ico name="arrow" size={18} /></Link>
            <Link className="btn btn-gh" href="/services/hospitality">Service apartments</Link>
          </div>
        </div>
        <div className="hero-motto wrap"><span>Citius <small>swifter</small></span><span className="on">Altius <small>higher</small></span><span>Fortius <small>stronger</small></span></div>
      </section>

      <Marquee items={GIFTS.map((g) => g.n)} />

      <section className="sec paper">
        <div className="wrap intro">
          <Reveal>
            <span className="eyebrow dk">Who we are</span>
            <h2 className="h2"><Kinetic text="Swift service. *High aims.* A strong team." /></h2>
          </Reveal>
          <Reveal delay={120}>
            <p className="big">The Latin word <em>altius</em> means “higher”. It is one of the three words of the Olympic motto, and we share it with the Greek Olympic tradition: we believe in swift service, high aims and a strong team, with a major focus on high quality standards.</p>
            <p>AIMS is a marketing and hospitality company providing corporate gifting for employees and service apartments for business travellers. We want to be identified as the most preferred company in this segment.</p>
            <LinkArrow href="/about">Our story, vision and values</LinkArrow>
          </Reveal>
        </div>
      </section>

      <section className="duo">
        <Link href="/services/corporate-gifting" className="duo-p">
          <Image src="/img/s/1.jpg" alt="" fill sizes="50vw" style={{ objectFit: "cover" }} />
          <div className="duo-c"><span className="eyebrow">01</span><h3>Corporate gifting</h3><p>Personalised and customised gifts for every occasion, sourced and delivered across India.</p><span className="la">Explore <Ico name="arrow" size={16} /></span></div>
        </Link>
        <Link href="/services/hospitality" className="duo-p">
          <Image src="/img/s/2.jpg" alt="" fill sizes="50vw" style={{ objectFit: "cover" }} />
          <div className="duo-c"><span className="eyebrow">02</span><h3>Service apartments</h3><p>Handpicked homes away from home for business travellers in Pune and Goa.</p><span className="la">Explore <Ico name="arrow" size={16} /></span></div>
        </Link>
      </section>

      <section className="sec ink-s">
        <div className="wrap">
          <Reveal className="sh">
            <span className="eyebrow">A gift for every occasion</span>
            <h2 className="h2"><Kinetic text="Eleven categories. *Every gift* personalised." /></h2>
            <p className="lead">Hover over a category to open it. All gifts are customised to your requirement, and if you cannot find something, we will source it on demand.</p>
          </Reveal>
          <GiftExplorer />
        </div>
      </section>

      <section className="sec paper">
        <div className="wrap">
          <Reveal className="sh">
            <span className="eyebrow dk">Why Altius</span>
            <h2 className="h2"><Kinetic text="Less choosing. *More doing.*" /></h2>
          </Reveal>
          <div className="usp">
            {USP.map((u, i) => (
              <Reveal key={u.t} delay={(i % 3) * 90} className="usp-i">
                <span className="n">{String(i + 1).padStart(2, "0")}</span>
                <h3>{u.t}</h3><p>{u.d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="sec stay">
        <div className="wrap stay-g">
          <Reveal>
            <span className="eyebrow dk">Hospitality · Pune and Goa</span>
            <h2 className="h2"><Kinetic text="Atithi devo bhava. *The guest is god.*" /></h2>
            <p className="lead dk">Every single service apartment is handpicked for best-in-class facilities, furnishings and a secured vicinity, with the small details that make a big difference.</p>
            <ul className="amen">{SERVICED.slice(0, 8).map(([t, ic]) => <li key={t}><Ico name={ic} size={18} />{t}</li>)}</ul>
            <LinkArrow href="/services/hospitality">See all facilities</LinkArrow>
          </Reveal>
          <Reveal delay={150} className="stay-im">
            <div className="a1"><Image src="/img/s/2.jpg" alt="Business traveller at the window of a service apartment" fill sizes="(max-width:900px) 90vw, 40vw" style={{ objectFit: "cover" }} /></div>
            <div className="a2"><Image src="/img/b/3.jpg" alt="Lounge and dining space" fill sizes="30vw" style={{ objectFit: "cover" }} /></div>
          </Reveal>
        </div>
      </section>

      <section className="sec ink-s" id="partners">
        <div className="wrap">
          <Reveal className="sh">
            <span className="eyebrow">Business opportunities</span>
            <h2 className="h2"><Kinetic text="Official channel partner of *The K Brands* in Pune." /></h2>
            <p className="lead">Explore franchise and investment opportunities across spa, wellness, fitness, retail and fashion brands.</p>
          </Reveal>
          <BrandWall />
          <LinkArrow href="/services/business-opportunities">About the partnership</LinkArrow>
        </div>
      </section>

      <section className="sec paper" id="brief">
        <div className="wrap brief-w">
          <Reveal>
            <span className="eyebrow dk">Tell us what you need</span>
            <h2 className="h2"><Kinetic text="Share a brief. *We will take it from here.*" /></h2>
            <p className="lead dk">Pick the categories, tell us roughly how many recipients or guests, and send it across. The brief opens as an email to our team.</p>
          </Reveal>
          <Reveal delay={120}><BriefForm /></Reveal>
        </div>
      </section>
      <CtaBand />
    </main>
  );
}
