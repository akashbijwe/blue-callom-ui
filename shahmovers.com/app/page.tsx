import Image from "next/image";
import Link from "next/link";
import Ico from "@/components/Ico";
import { Faq, HeroArt, Journey, MovePlanner } from "@/components/Interactive";
import { Kinetic, Spot } from "@/components/Modern";
import { CountUp, Reveal } from "@/components/Motion";
import { ContactCTA } from "@/components/Sections";
import { MATERIALS, SERVICES, SITE, STATS, WHY } from "@/lib/data";

export default function Home() {
  return (
    <main>
      <section className="hero">
        <div className="wrap hero-g">
          <div>
            <span className="eyebrow">The nation’s best movers</span>
            <h1><Kinetic text="Easy, stress-free *moving across the UAE.*" /></h1>
            <p className="lead">An A–Z moving and packaging services provider for residential and commercial units all over the UAE. We make it easy, stress-free and hassle-free.</p>
            <div className="cta">
              <Link className="btn btn-o" href="/contact#plan">Get a free quote <Ico name="arrow" size={18} /></Link>
              <a className="btn btn-b" href={`tel:${SITE.telOffice}`}><Ico name="phone" size={18} /> {SITE.office}</a>
            </div>
            <ul className="trust"><li><Ico name="check" size={18} stroke={2.4} /> Residential &amp; commercial</li><li><Ico name="check" size={18} stroke={2.4} /> Packing &amp; storage</li><li><Ico name="check" size={18} stroke={2.4} /> Handyman &amp; materials</li></ul>
          </div>
          <HeroArt />
        </div>
      </section>

      <section className="stats">
        <div className="wrap sgrid4">{STATS.map((s) => <div key={s.l}><b><CountUp to={s.n} suffix={s.s} /></b><span>{s.l}</span></div>)}</div>
      </section>

      <section className="sec">
        <div className="wrap">
          <Reveal className="head">
            <span className="eyebrow">What we do</span>
            <h2 className="h2"><Kinetic text="Everything for your move, *under one roof.*" /></h2>
            <p className="lead dk">From a small room to a villa or an entire office, flexible services that fit your needs.</p>
          </Reveal>
          <div className="svgrid">
            {SERVICES.map((s, i) => (
              <Reveal key={s.slug} delay={(i % 3) * 80}>
                <Spot className="svc" tilt>
                  <Link href={`/services/${s.slug}`}>
                    <span className="svc-i"><Ico name={s.icon} size={28} /></span>
                    <h3>{s.name}</h3><p>{s.short}</p>
                    <i className="svc-a"><Ico name="arrow" size={18} /></i>
                  </Link>
                </Spot>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="sec tint">
        <div className="wrap">
          <Reveal className="head center">
            <span className="eyebrow">A to Z</span>
            <h2 className="h2"><Kinetic text="From first box to *final fixing.*" /></h2>
            <p className="lead dk">We are a one-stop shop that does the job from start to finish.</p>
          </Reveal>
          <Reveal delay={80}><Journey /></Reveal>
        </div>
      </section>

      <section className="sec" id="plan">
        <div className="wrap">
          <Reveal className="head">
            <span className="eyebrow">Plan your move</span>
            <h2 className="h2"><Kinetic text="Build your move, *get your quote.*" /></h2>
            <p className="lead dk">Pick the size of your move and the help you need. We will confirm the details and revert with a quote.</p>
          </Reveal>
          <Reveal delay={80}><MovePlanner /></Reveal>
        </div>
      </section>

      <section className="sec dk">
        <div className="wrap">
          <Reveal className="head center">
            <span className="eyebrow">Why choose us</span>
            <h2 className="h2"><Kinetic text="Moves people *recommend.*" /></h2>
            <p className="lead">Most of our business comes from referrals and word of mouth. Clients loved the service enough to share us with friends and family.</p>
          </Reveal>
          <div className="why">
            {WHY.map(([ic, t, d], i) => <Reveal key={t} delay={(i % 3) * 80}><div className="wy"><span><Ico name={ic} size={26} /></span><h3>{t}</h3><p>{d}</p></div></Reveal>)}
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap split">
          <Reveal>
            <span className="eyebrow">Packing materials</span>
            <h2 className="h2"><Kinetic text="Doing a *self-move?*" /></h2>
            <p className="lead dk">Not everyone needs a full relocation service. We supply cartons, tapes, stretch film, foam, bubble wrap and packing paper, and can deliver ahead of your move date.</p>
            <Link className="btn btn-o" href="/materials">Buy materials <Ico name="arrow" size={18} /></Link>
          </Reveal>
          <Reveal delay={100}>
            <div className="mstrip">{MATERIALS.map((m, i) => <div key={m.n} className={`ms ms${i}`}><Image src={m.img} alt={m.n} fill sizes="200px" style={{ objectFit: "cover", objectPosition: "35% 60%" }} /><span>{m.n}</span></div>)}</div>
          </Reveal>
        </div>
      </section>

      <section className="sec tint">
        <div className="wrap split">
          <Reveal>
            <span className="eyebrow">Our crew</span>
            <h2 className="h2"><Kinetic text="Trained crews, *careful hands.*" /></h2>
            <p className="lead dk">Our movers are professionals who take care of transportation and loading, supported by enough manpower when your timeline is tight and equipment suited to any journey.</p>
            <Image className="crew" src="/img/crew.jpg" alt="Two Shah Movers crew members carrying a rolled carpet and a box" width={510} height={320} />
          </Reveal>
          <Reveal delay={100}><h3 className="fq-h">Good to know</h3><Faq /></Reveal>
        </div>
      </section>

      <ContactCTA />
    </main>
  );
}
