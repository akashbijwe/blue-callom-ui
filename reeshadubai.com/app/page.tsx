import Image from "next/image";
import Link from "next/link";
import Ico from "@/components/Ico";
import { HeroStage, PrivateLabel, Reviews, TradeFlow } from "@/components/Interactive";
import { Kinetic } from "@/components/Modern";
import { CountUp, Reveal } from "@/components/Motion";
import { ContactCTA } from "@/components/Sections";
import { PRODUCTS, SITE, TICK, VALUES } from "@/lib/data";

export default function Home() {
  const years = new Date().getFullYear() - SITE.since;
  const dark = new Set(["grains", "spices", "canned-food", "oil"]);
  return (
    <main>
      <section className="hero"><HeroStage /></section>

      <section className="tick" aria-label="Products"><div className="tick-t">{[...TICK, ...TICK].map((t, n) => <span key={n} aria-hidden={n >= TICK.length}><b>✺</b>{t}</span>)}</div></section>

      <section className="sec" id="range">
        <div className="wrap">
          <Reveal className="head split-h">
            <div><span className="eyebrow dk">From our pantry</span><h2 className="h2"><Kinetic text="Seven staples, *one trusted supplier.*" /></h2></div>
            <p className="lead dk">Quality drives every product we provide. Pick a category to see what we supply in bulk.</p>
          </Reveal>
          <div className="bento">
            {PRODUCTS.map((p, i) => (
              <Reveal key={p.id} delay={i * 50} className={`b-${i}`}>
                <Link href={`/products#${p.id}`} data-id={p.id} className={`bt ${dark.has(p.id) ? "lt" : ""}`}>
                  <span className="bt-n">0{i + 1}</span>
                  <h3>{p.name}</h3>
                  <p>{p.tags.slice(0, 2).join(" · ")}</p>
                  <Image className="bt-i" src={p.icon.replace(".png", dark.has(p.id) ? "-w.png" : "-p.png")} alt="" width={200} height={200} />
                  <i className="bt-a"><Ico name="arrow" size={20} /></i>
                </Link>
              </Reveal>))}
          </div>
        </div>
      </section>

      <section className="sec warm">
        <div className="wrap split">
          <Reveal>
            <div className="collage">
              <div className="cl a"><Image src="/img/grains.jpg" alt="Bowls of grains, pulses and seeds seen from above" fill sizes="(max-width:900px) 70vw, 340px" style={{ objectFit: "cover" }} /></div>
              <div className="cl b"><Image src="/img/spices.jpg" alt="Spices and herbs in bowls and wooden scoops" fill sizes="(max-width:900px) 70vw, 340px" style={{ objectFit: "cover" }} /></div>
              <div className="seal" aria-hidden="true">
                <svg viewBox="0 0 120 120"><defs><path id="c" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" /></defs><text><textPath href="#c">• Bonding sweet moments • Since {SITE.since} </textPath></text></svg>
                <b>{years}+</b>
              </div>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <span className="eyebrow dk">Who we are</span>
            <h2 className="h2"><Kinetic text="Purity, precision, *and performance.*" /></h2>
            <p className="lead dk">Reesha Dubai has grown into one of the most reliable names in global agro-commodity and foodstuff trading. We provide premium-grade pulses, grains, seeds, spices and other essential agro-products to markets worldwide, with relationships across the supply chain, from local farmers to international distributors.</p>
            <div className="nums">
              <div><b><CountUp to={years} suffix="+" /></b><span>years trading</span></div>
              <div><b><CountUp to={SITE.partners} suffix="+" /></b><span>global partners</span></div>
              <div><b>{SITE.rating}<small>★</small></b><span>{SITE.reviews} Google reviews</span></div>
            </div>
            <Link className="btn btn-d" href="/about">About Reesha <Ico name="arrow" size={18} /></Link>
          </Reveal>
        </div>
      </section>

      <section className="sec plum">
        <div className="wrap split">
          <Reveal>
            <span className="eyebrow">Private labeling services</span>
            <h2 className="h2"><Kinetic text="Your brand, *our expertise.*" /></h2>
            <p className="lead">Reesha has the robust infrastructure to become your trusted partner in private label food commodities. With global sourcing strength and state-of-the-art processing capabilities, we bring your brand to life.</p>
            <PrivateLabel />
            <Link className="btn btn-m" href="/contact#enquire">Talk to us <Ico name="arrow" size={18} /></Link>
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

      <section className="sec warm">
        <div className="wrap">
          <Reveal className="head center"><span className="eyebrow dk">What drives us</span><h2 className="h2"><Kinetic text="Four promises *on every shipment.*" /></h2></Reveal>
          <div className="vals">{VALUES.map(([img, t, d], i) => <Reveal key={t} delay={i * 80}><div className={`val v${i}`}><span><Image src={img} alt="" width={64} height={64} /></span><h3>{t}</h3><p>{d}</p></div></Reveal>)}</div>
        </div>
      </section>

      <section className="sec rev-s">
        <div className="wrap">
          <Reveal className="head split-h">
            <div><span className="eyebrow dk">Google reviews</span><h2 className="h2"><Kinetic text="Customers *love us.*" /></h2></div>
            <div className="rate"><b>{SITE.rating}</b><div><div className="stars" aria-hidden="true">★★★★★</div><small>Based on {SITE.reviews} Google reviews</small></div></div>
          </Reveal>
          <Reveal><Reviews /></Reveal>
        </div>
      </section>

      <ContactCTA />
    </main>
  );
}
