import Image from "next/image";
import Link from "next/link";
import Icon from "@/components/Icon";
import { BookBar, Calculator, Faq, Reviews } from "@/components/Interactive";
import { Kinetic, ScrollSteps, Spot } from "@/components/Modern";
import { CountUp, Reveal } from "@/components/Motion";
import { CITIES, OFFERS, PROCESS, SERVICES, WA, WHY } from "@/lib/data";

const MQ = ["Dry Cleaning", "Laundry", "Steam Press", "Shoe Care", "Carpet & Sofa", "Premium Laundry"];

export default function Home() {
  const mq = [...MQ, ...MQ, ...MQ, ...MQ];
  return (
    <main>
      <section className="hero rhero">
        <div className="wrap hgrid">
          <div>
            <span className="pill"><i /> Free pickup &amp; drop · Open 7 days</span>
            <h1><Kinetic text="Spotless clothes, *revived." /></h1>
            <p className="lead">Adorning your style with spotless clothes. Dry cleaning and laundry at the most affordable prices, picked up and delivered to your door.</p>
            <div className="cta"><a className="btn btn-primary" href={WA("Hi Revivo, I would like to book a pickup.")} target="_blank" rel="noreferrer">Book now <Icon name="arrow" size={18} /></a><Link className="btn btn-ghost" href="/pricing">See pricing</Link></div>
            <ul className="trustline"><li><Icon name="check" size={16} />German machinery</li><li><Icon name="check" size={16} />Organic chemicals</li><li><Icon name="check" size={16} />Bio-compostable packing</li></ul>
          </div>
          <div className="hero-vis">
            <div className="arch"><Image src="/img/laundry.webp" alt="Revivo laundry service" fill sizes="(max-width:900px) 90vw,460px" priority style={{ objectFit: "cover" }} /></div>
            <div className="fc f1"><Icon name="gift" /><span><small>First dry clean</small><b>20% OFF</b></span></div>
            <div className="fc f2"><Icon name="sparkle" /><span><small>Shoe care</small><b>25% OFF</b></span></div>
            <Image className="scoot" src="/img/scooter.png" alt="" width={190} height={131} />
          </div>
        </div>
      </section>

      <div className="wrap"><BookBar /></div>

      <div className="marq" aria-hidden="true"><div className="marq-t">{mq.map((c, i) => <span key={i}>{c}</span>)}</div></div>

      <section className="sec">
        <div className="wrap">
          <Reveal><div className="head"><span className="eyebrow">Services</span><h2>Care for everything you wear</h2><p>From everyday shirts to wedding wear, shoes and carpets.</p></div></Reveal>
          <div className="rbento">{SERVICES.map((s, i) => (
            <Reveal key={s.slug} delay={i * 60} className={`rb rb${i}`}>
              <Link href={`/services#${s.slug}`} className="rtile">
                {s.img ? <Image src={`/img/${s.img}.webp`} alt="" fill sizes="(max-width:900px) 100vw,400px" style={{ objectFit: "cover" }} /> : <span className="rt-ic"><Icon name={s.icon} size={110} stroke={1} /></span>}
                <span className="rt-tag">{s.tag}</span>
                <span className="rt-t"><b>{s.name}</b><em><Icon name="arrow" size={18} /></em></span>
              </Link>
            </Reveal>
          ))}</div>
        </div>
      </section>

      <section className="sec dark">
        <div className="wrap">
          <Reveal><div className="head"><span className="eyebrow">Offers</span><h2>Deals worth booking for</h2></div></Reveal>
          <div className="tix">{OFFERS.map((o, i) => (
            <Reveal key={o.t} delay={i * 80}><a className="tix-c" href={WA(`Hi Revivo, I would like to use the ${o.t} offer.`)} target="_blank" rel="noreferrer"><span className="tix-big">{o.big}</span><span className="tix-b"><small>{o.c}</small><b>{o.t}</b><p>{o.d}</p><em>Claim on WhatsApp →</em></span></a></Reveal>
          ))}</div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <Reveal><div className="head"><span className="eyebrow">Why Revivo</span><h2>Premium care, affordable prices</h2></div></Reveal>
          <div className="whys">{WHY.map((w) => (
            <Spot key={w.t} className="wy"><Image src={`/img/${w.img}.png`} alt="" width={72} height={72} /><h4>{w.t}</h4><p>{w.d}</p></Spot>
          ))}</div>
        </div>
      </section>

      <section className="sec cream">
        <div className="wrap proc2">
          <Reveal><div className="stick"><span className="eyebrow">Our process</span><h2>Eight careful steps for every garment</h2><p className="muted" style={{ fontSize: "1.02rem" }}>From the moment we tag your clothes to the moment they return in eco-friendly packaging.</p><Image src="/img/shirt.png" alt="" width={220} height={220} className="shirt" /></div></Reveal>
          <ScrollSteps steps={PROCESS} />
        </div>
      </section>

      <section className="sec dark">
        <div className="wrap">
          <div className="sgrid">
            <div className="st"><b><CountUp to={4} /></b><span>Cities served</span></div>
            <div className="st"><b><CountUp to={7} /></b><span>Days a week</span></div>
            <div className="st"><b><CountUp to={8} /></b><span>Step care process</span></div>
            <div className="st"><b><CountUp to={1000} suffix="+" /></b><span>Store vision</span></div>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap"><Reveal><div className="head"><span className="eyebrow">Estimator</span><h2>Know your price before you book</h2><p>Real Revivo dry cleaning rates. Minimum order ₹400 + GST.</p></div></Reveal><Calculator /></div>
      </section>

      <section className="sec cream">
        <div className="wrap">
          <Reveal><div className="head"><span className="eyebrow">Reviews</span><h2>Customers love the care</h2></div></Reveal>
          <Reviews />
        </div>
      </section>

      <section className="sec">
        <div className="wrap founders">
          <Reveal><div className="fphoto"><Image src="/img/founders.webp" alt="Revivo founders Vikas Agarwal and Khushboo Gupta" fill sizes="(max-width:900px) 90vw,460px" style={{ objectFit: "cover" }} /></div></Reveal>
          <Reveal delay={100}>
            <span className="eyebrow">Our story</span><h2>#RevivingStyle the most affordable way</h2>
            <p className="muted" style={{ fontSize: "1.05rem" }}>Revivo was founded by Vikas Agarwal and Khushboo Gupta, with a team experienced in scaling hyperlocal consumer brands. A DPIIT-recognised startup, backed by Inflection Point Ventures, with a goal of 1,000+ stores across India.</p>
            <div className="cta" style={{ marginTop: 22 }}><Link className="btn btn-primary" href="/franchise">Get a Revivo franchise</Link><Link className="btn btn-line" href="/locations">Find a store</Link></div>
          </Reveal>
        </div>
      </section>

      <section className="sec cream">
        <div className="wrap narrow"><Reveal><div className="head"><span className="eyebrow">FAQ</span><h2>Quick answers</h2></div></Reveal><Faq /></div>
      </section>

      <section className="sec">
        <div className="wrap"><Reveal><div className="ctab"><h2>Ready for spotless clothes?</h2><p>Book a pickup in under a minute. Up to 20% off your first dry cleaning order.</p><div className="cta"><a className="btn btn-white" href={WA("Hi Revivo, I would like to book a pickup.")} target="_blank" rel="noreferrer">Book on WhatsApp</a><Link className="btn btn-ghost" href="/locations">{CITIES.length} cities served</Link></div></div></Reveal></div>
      </section>
    </main>
  );
}
