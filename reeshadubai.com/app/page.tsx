import Image from "next/image";
import Link from "next/link";
import Ico from "@/components/Ico";
import { HeroStage, PrivateLabel, Reviews, TradeDesk, TradeFlow } from "@/components/Interactive";
import { Kinetic } from "@/components/Modern";
import { CountUp, Reveal } from "@/components/Motion";
import { ContactCTA } from "@/components/Sections";
import { SITE, TICK, VALUES } from "@/lib/data";

export default function Home() {
  const years = new Date().getFullYear() - SITE.since;
  return (
    <main>
      <section className="hero">
        <div className="wrap hero-g">
          <div>
            <span className="eyebrow">Get to know us</span>
            <h1><Kinetic text="Your one-stop solution for *food commodities.*" /></h1>
            <p className="lead">Reesha General Trading LLC is one of the UAE’s biggest international agro commodity foodstuff export trading companies. We have worked for you since 2016.</p>
            <div className="cta">
              <Link className="btn btn-m" href="/products">Explore products <Ico name="arrow" size={18} /></Link>
              <Link className="btn btn-g" href="/contact#enquire">Enquire now</Link>
            </div>
            <ul className="trust"><li><Ico name="check" size={18} stroke={2.4} /> B2B services</li><li><Ico name="check" size={18} stroke={2.4} /> Global reach</li><li><Ico name="check" size={18} stroke={2.4} /> Trustworthy trading partner</li></ul>
          </div>
          <HeroStage />
        </div>
      </section>

      <section className="tick" aria-label="Products"><div className="tick-t">{[...TICK, ...TICK].map((t, n) => <span key={n} aria-hidden={n >= TICK.length}><i />{t}</span>)}</div></section>

      <section className="sec">
        <div className="wrap split">
          <Reveal>
            <span className="eyebrow dk">Who we are</span>
            <h2 className="h2"><Kinetic text="Purity, precision, *and performance.*" /></h2>
            <p className="lead dk">Reesha Dubai has grown into one of the most reliable names in global agro-commodity and foodstuff trading. We provide premium-grade pulses, grains, seeds, spices and other essential agro-products to markets worldwide, with relationships across the supply chain, from local farmers to international distributors.</p>
            <Link className="btn btn-d" href="/about">About Reesha <Ico name="arrow" size={18} /></Link>
          </Reveal>
          <Reveal delay={100}>
            <div className="stg">
              <div><b><CountUp to={years} suffix="+" /></b><span>Years trading since {SITE.since}</span></div>
              <div><b><CountUp to={SITE.partners} suffix="+" /></b><span>Global partners</span></div>
              <div><b>{SITE.rating}</b><span>Google rating, {SITE.reviews} reviews</span></div>
              <div><b><CountUp to={7} /></b><span>Commodity categories</span></div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="sec cream" id="trade">
        <div className="wrap">
          <Reveal className="head">
            <span className="eyebrow dk">Our product range</span>
            <h2 className="h2"><Kinetic text="Explore the range, *build your enquiry.*" /></h2>
            <p className="lead dk">Pick the commodities you need, tell us where they are going, and send the enquiry in one go.</p>
          </Reveal>
          <Reveal delay={80}><TradeDesk /></Reveal>
        </div>
      </section>

      <section className="range">
        <Image src="/img/range.jpg" alt="The Reesha range of rice, flour, oil, sugar and spices on a wooden shelf" fill sizes="100vw" style={{ objectFit: "cover" }} />
        <div className="range-c wrap"><Reveal><div className="range-card"><span className="eyebrow">Only with Reesha</span><h2>Your health, our promise.</h2><p>Experience the taste of premium quality.</p></div></Reveal></div>
      </section>

      <section className="sec dk">
        <div className="wrap split">
          <Reveal>
            <span className="eyebrow">Private labeling services</span>
            <h2 className="h2"><Kinetic text="Your brand, *our expertise.*" /></h2>
            <p className="lead">Reesha has the robust infrastructure to become your trusted partner in private label food commodities. With global sourcing strength and state-of-the-art processing capabilities, we bring your brand to life.</p>
            <PrivateLabel />
            <Link className="btn btn-g" href="/contact#enquire">Talk to us <Ico name="arrow" size={18} /></Link>
          </Reveal>
          <Reveal delay={100}>
            <div className="plv"><Image src="/img/warehouse.jpg" alt="Forklift moving palletised sacks in a warehouse" fill sizes="(max-width:900px) 92vw, 520px" style={{ objectFit: "cover" }} /><div className="plv-c ca"><b>Seamless service</b><small>From product selection and packaging design to export logistics</small></div><div className="plv-c cb"><b>Tailored solutions</b><small>We manage the entire supply chain to international standards</small></div></div>
          </Reveal>
        </div>
      </section>

      <section className="sec">
        <div className="wrap split rev">
          <Reveal><div className="illu"><Image src="/img/trade.jpg" alt="Illustration of Dubai's skyline, port cranes, container ships and sacks of grain and spices" fill sizes="(max-width:900px) 92vw, 540px" style={{ objectFit: "contain" }} /></div></Reveal>
          <Reveal delay={100}>
            <span className="eyebrow dk">Global trade, trusted quality</span>
            <h2 className="h2"><Kinetic text="Reliable sourcing. *Worldwide reach.*" /></h2>
            <p className="lead dk">We specialize in sourcing, importing and distributing premium food products across global markets, with a process streamlined for freshness, consistency and customer satisfaction at every step, from warehouse to shelf.</p>
            <TradeFlow />
          </Reveal>
        </div>
      </section>

      <section className="sec plum">
        <div className="wrap">
          <Reveal className="head center"><span className="eyebrow">What drives us</span><h2 className="h2"><Kinetic text="Four promises *on every shipment.*" /></h2></Reveal>
          <div className="vals">{VALUES.map(([img, t, d], i) => <Reveal key={t} delay={i * 80}><div className="val"><span><Image src={img} alt="" width={64} height={64} /></span><h3>{t}</h3><p>{d}</p></div></Reveal>)}</div>
        </div>
      </section>

      <section className="sec cream">
        <div className="wrap split">
          <Reveal>
            <span className="eyebrow dk">Google reviews</span>
            <h2 className="h2"><Kinetic text="Customers *love us.*" /></h2>
            <div className="rate"><b>{SITE.rating}</b><div><div className="stars" aria-hidden="true">★★★★★</div><small>Based on {SITE.reviews} Google reviews</small></div></div>
            <p className="lead dk">Quick responses, on-time deliveries and consistent quality, in our customers’ own words.</p>
          </Reveal>
          <Reveal delay={100}><Reviews /></Reveal>
        </div>
      </section>

      <ContactCTA />
    </main>
  );
}
