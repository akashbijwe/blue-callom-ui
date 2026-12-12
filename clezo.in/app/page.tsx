import Image from "next/image";
import Link from "next/link";
import Icon from "@/components/Icon";
import { CountUp, Reveal } from "@/components/Motion";
import { BookBar, Centres, CompareToggle, Coupon, Faq, PhoneMock, Pricing, ServiceTabs } from "@/components/Interactive";
import { APP_ANDROID, APP_IOS, OFFERS, STATS, STEPS, WA } from "@/lib/data";

export default function Home() {
  return (
    <main>
      <section className="hero">
        <div className="wrap hgrid">
          <div>
            <span className="pill"><i /> 6 years of eco-safe care · Thane &amp; Pune</span>
            <h1>Gentle care for <em>cherished</em> memories.</h1>
            <p className="lead">PERC-free dry cleaning and laundry, picked up and delivered to your door.</p>
            <div className="cta">
              <a className="btn btn-primary" href={WA("Hi Clezo, I would like to claim the 20% off first pickup.")} target="_blank" rel="noreferrer">Claim 20% off first pickup <Icon name="arrow" size={18} /></a>
              <Link className="btn btn-line" href="/services">Explore services</Link>
            </div>
            <ul className="trustline"><li><Icon name="star" size={16} /> 4.9 rated by 12,000+ households</li><li><Icon name="leaf" size={16} /> 100% PERC-free</li><li><Icon name="clock" size={16} /> Open 7 days, 8 AM – 10 PM</li></ul>
          </div>
          <div className="hero-vis">
            <div className="arch"><Image src="/img/sweaters.webp" alt="Freshly cleaned, neatly folded knitwear" fill priority sizes="(max-width:900px) 90vw, 480px" style={{ objectFit: "cover" }} /></div>
            <div className="fc f1"><span className="dot" /><div><small>Pickup confirmed</small><b>Tomorrow · 10:00 AM</b></div></div>
            <div className="fc f2"><Icon name="leaf" /><div><small>Hydrocarbon care</small><b>Zero chemical odour</b></div></div>
            <div className="fc f3"><b>₹155</b><small>dry cleaning from</small></div>
          </div>
        </div>
      </section>

      <div className="wrap"><Reveal><BookBar /></Reveal></div>

      <section className="stats">
        <div className="wrap sgrid">{STATS.map((x) => (
          <Reveal key={x.l}><div className="st"><b>{x.pre ? "₹" : ""}<CountUp to={x.n} suffix={x.s} /></b><span>{x.pre ? "Free pickup above" : x.l}</span></div></Reveal>
        ))}</div>
      </section>

      <section className="sec">
        <div className="wrap">
          <Reveal><div className="head"><span className="eyebrow">Six care verticals</span><h2>Complete wardrobe and home care</h2><p>Thoughtful doorstep dry cleaning, laundry by kilo and steam press, tailored for delicate couture, daily wear, footwear and living spaces.</p></div></Reveal>
          <Reveal delay={100}><ServiceTabs /></Reveal>
        </div>
      </section>

      <section className="sec navy">
        <div className="wrap hgrid">
          <Reveal>
            <span className="eyebrow">Why hydrocarbon</span>
            <h2>Gentler on fabrics. Safer for skin.</h2>
            <p className="sub">Ordinary dry cleaning relies on harsh petrochemical solvents that strip softness from silk, wool and leather. Clezo uses biodegradable hydrocarbon cleaning designed for modern wardrobes.</p>
            <ul className="feat">
              <li><Icon name="leaf" /><div><b>Zero chemical odour</b><span>Clothes return smelling fresh, never like solvents.</span></div></li>
              <li><Icon name="star" /><div><b>Colour &amp; zari protection</b><span>Lifts haldi, oil and party spills while embroidery stays bright.</span></div></li>
              <li><Icon name="check" /><div><b>Shrink-free, soft-touch finish</b><span>Controlled-temperature cycles preserve drape and fit.</span></div></li>
            </ul>
          </Reveal>
          <Reveal delay={120}><CompareToggle /></Reveal>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <Reveal><div className="head"><span className="eyebrow">Simple 3-step doorstep process</span><h2>Fresh clothes without stepping out</h2></div></Reveal>
          <div className="steps">{STEPS.map((s, i) => (
            <Reveal key={s.t} delay={i * 100}><div className="step"><span className="n">0{i + 1}</span><h4>{s.t}</h4><p>{s.d}</p></div></Reveal>
          ))}</div>
        </div>
      </section>

      <section className="sec mist">
        <div className="wrap">
          <Reveal><div className="head"><span className="eyebrow">Transparent pricing</span><h2>Know what you pay, before you book</h2></div></Reveal>
          <Reveal delay={100}><Pricing /></Reveal>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <Reveal><div className="head"><span className="eyebrow">Member rewards</span><h2>Thoughtful savings on every order</h2></div></Reveal>
          <div className="ogrid">
            <Reveal><div className="ocard main"><span className="tagx">WELCOME OFFER</span><h3>Your first clean deserves 20% more care</h3><p>New to Clezo? Enjoy 20% off your first eligible order across laundry, dry cleaning and other eligible services.</p><Coupon /><Link href="/offers" className="link">View all offers →</Link></div></Reveal>
            <div className="osmall">{OFFERS.slice(1).map((o, i) => (
              <Reveal key={o.t} delay={i * 90}><div className="ocard"><span className="tagx">{o.tag}</span><h4>{o.t}</h4><p>{o.d}</p></div></Reveal>
            ))}</div>
          </div>
        </div>
      </section>

      <section className="sec navy app">
        <div className="wrap hgrid">
          <Reveal>
            <span className="eyebrow">Clezo mobile app</span>
            <h2>Your doorstep laundry care, now in your pocket.</h2>
            <ul className="feat">
              <li><Icon name="clock" /><div><b>60-second doorstep booking</b><span>Schedule pickups with one tap from home or office.</span></div></li>
              <li><Icon name="washer" /><div><b>Individual wash drums</b><span>Zero clothes mixing, dedicated drum sanitization.</span></div></li>
              <li><Icon name="pin" /><div><b>Live garment tracking</b><span>Watch wash, steam press and delivery in real time.</span></div></li>
            </ul>
            <div className="cta"><a className="btn btn-primary" href={APP_ANDROID} target="_blank" rel="noreferrer">Google Play</a><a className="btn btn-ghost" href={APP_IOS} target="_blank" rel="noreferrer">App Store</a></div>
          </Reveal>
          <Reveal delay={120}><PhoneMock /></Reveal>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <Reveal><div className="head"><span className="eyebrow">Our story</span><h2>Three years of research. One clear vision.</h2></div></Reveal>
          <div className="tline">
            {[["2018", "The idea", "A question sparked our journey: why can't garment care be better?"], ["2018–2020", "Research & preparation", "Nearly three years exploring garment-care technologies, machinery and cleaning methods."], ["2020", "First live store", "The Clezo vision became a real customer experience."], ["Today", "Five centres", "Thane West and Pune, trusted by thousands of families every week."]].map(([y, t, d], i) => (
              <Reveal key={y} delay={i * 90}><div className="tl"><b>{y}</b><h4>{t}</h4><p>{d}</p></div></Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="sec mist">
        <div className="wrap">
          <Reveal><div className="head"><span className="eyebrow">Find your nearest centre</span><h2>Five neighbourhood stores</h2></div></Reveal>
          <Reveal delay={100}><Centres light /></Reveal>
        </div>
      </section>

      <section className="sec">
        <div className="wrap narrow">
          <Reveal><div className="head"><span className="eyebrow">Common fabric care questions</span><h2>Answers, in one place</h2></div><Faq /></Reveal>
        </div>
      </section>

      <section className="cta-band">
        <div className="wrap">
          <Reveal><h2>Ready for fresher clothes?</h2><p>Book a free doorstep pickup in under a minute.</p>
            <div className="cta"><a className="btn btn-white" href={WA("Hi Clezo, I would like to book a doorstep pickup.")} target="_blank" rel="noreferrer">Book on WhatsApp</a><a className="btn btn-ghost" href="tel:7900004333">Call 79000 04333</a></div></Reveal>
        </div>
      </section>
    </main>
  );
}
