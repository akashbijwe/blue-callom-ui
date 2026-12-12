import Image from "next/image";
import Link from "next/link";
import Pic from "@/components/Pic";
import Tiers from "@/components/Tiers";
import { CountUp, Reveal } from "@/components/Motion";
import { Faq, PickupForm, Testimonials } from "@/components/Forms";
import { COMPARE, HOME_SERVICES, MARQUEE, PROCESS, TRUST, WHATSAPP, APP_LINK } from "@/lib/data";

export default function Home() {
  return (
    <main>
      {/* HERO — dark */}
      <section className="hero2">
        <div className="wrap hgrid">
          <div>
            <span className="pill">★ India&apos;s largest laundry &amp; dry clean chain</span>
            <h1>Fresh clothes, <em>picked up</em> free.</h1>
            <p className="lead">Flat 20% off on your first order.</p>
            <div className="cta">
              <Link className="btn btn-orange" href="#book">Schedule free pickup</Link>
              <a className="btn btn-ghost" href={WHATSAPP} target="_blank" rel="noreferrer">WhatsApp us</a>
            </div>
          </div>
          <div className="hero-art">
            <span className="blob b-g" /><span className="blob b-o" />
            <Image src="/img/Drycleaning-laundry-steam-ironing-Packages.webp" alt="Tumbledry team member with a cleaned garment" width={500} height={500} priority className="hero-img" />
            <div className="chip-f c1"><b>1600+</b> stores</div>
            <div className="chip-f c2"><b>48 hrs</b> laundry delivery</div>
          </div>
        </div>
      </section>

      <div className="marq"><div className="marq-in">{[...MARQUEE, ...MARQUEE].map((m, i) => <span key={i}>{m}</span>)}</div></div>

      {/* STATS — white */}
      <section className="sec stats2">
        <div className="wrap sgrid2">
          {[{ n: 1600, s: "+", l: "Stores" }, { n: 650, s: "+", l: "Cities" }, { n: 80, s: " Lac+", l: "Customers" }, { n: 10, s: " Cr+", l: "Garments cleaned" }].map((x) => (
            <Reveal key={x.l}><div className="st"><b><CountUp to={x.n} suffix={x.s} /></b><span>{x.l}</span></div></Reveal>
          ))}
        </div>
      </section>

      {/* SERVICES — soft, bento */}
      <section className="sec soft">
        <div className="wrap">
          <Reveal><div className="head split"><div><span className="eyebrow dark">What we clean</span><h2>Six expert services,<br />one doorstep pickup</h2></div><Link href="/services" className="link-arrow">View all services →</Link></div></Reveal>
          <div className="bento">
            {HOME_SERVICES.map((s, i) => (
              <Reveal key={s.slug} delay={i * 60} className={`bt-w b${i + 1}`}>
                <Link href={`/services/${s.slug}`} className="bt">
                  <Image src={s.img} alt={s.name} fill sizes="(max-width:900px) 100vw, 40vw" style={{ objectFit: "cover" }} />
                  <div className="bt-c"><h3>{s.name}</h3><p>{s.short}</p></div>
                  <span className="arrow">↗</span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS — dark */}
      <section className="sec dark">
        <div className="wrap">
          <Reveal><div className="head"><span className="eyebrow">6-stage process</span><h2>Unmatched garment care,<br />stage by stage</h2></div></Reveal>
          <div className="timeline">{PROCESS.map((p, i) => (
            <Reveal key={p.t} delay={i * 70}><div className="tl"><span className="num">0{i + 1}</span><h4>{p.t}</h4><p>{p.d}</p></div></Reveal>
          ))}</div>
        </div>
      </section>

      {/* WHY — white + comparison */}
      <section className="sec">
        <div className="wrap hgrid">
          <Reveal>
            <span className="eyebrow dark">Impeccable quality, every time</span>
            <h2>Global-standard machines. Gentle on every fabric.</h2>
            <div className="trust">{TRUST.map((t) => (
              <div key={t.t} className="tr"><div className="tr-i"><Image src={t.img} alt="" width={56} height={56} style={{ objectFit: "contain" }} /></div><div><b>{t.t}</b><span>{t.d}</span></div></div>
            ))}</div>
          </Reveal>
          <Reveal delay={120}>
            <div className="cmp">
              <div className="cmp-h"><span /><b>Tumbledry</b><b>Others</b></div>
              {COMPARE.map((c) => <div key={c} className="cmp-r"><span>{c}</span><i className="y">✓</i><i className="n">✕</i></div>)}
              <p className="cmp-f">Up to 99% stain removal vs up to 80% elsewhere.</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* DELIVERY — green */}
      <section className="sec green">
        <div className="wrap hgrid">
          <Reveal>
            <span className="eyebrow ink">Free home pickup &amp; delivery</span>
            <h2>At your door, at a time that suits you.</h2>
            <div className="dgrid">
              <div className="dcard2"><small>Regular delivery</small><b>Free</b><ul><li>Laundry · 48 hours</li><li>Dry clean · 72 hours</li><li>Shoe cleaning · 3–5 days</li></ul></div>
              <div className="dcard2 inv"><small>Express delivery</small><b>1.5× charges</b><ul><li>Same-day or next-day</li><li>Selected services</li></ul></div>
            </div>
          </Reveal>
          <Reveal delay={120}><Pic src="/img/delivery-van.png" alt="Tumbledry delivery van" ratio="4/3" contain /></Reveal>
        </div>
      </section>

      {/* MEMBERSHIP — dark gradient */}
      <section className="sec dark2">
        <div className="wrap">
          <Reveal><div className="head center"><span className="eyebrow">Membership plans</span><h2>Recharge once. Save on every order.</h2></div></Reveal>
          <Reveal delay={100}><Tiers compact /></Reveal>
          <div className="center" style={{ marginTop: 30 }}><Link className="btn btn-ghost" href="/pricing">See pricing &amp; savings calculator</Link></div>
        </div>
      </section>

      {/* TESTIMONIALS — white */}
      <section className="sec">
        <div className="wrap">
          <Reveal><div className="quote-card"><span className="qm">“</span><Testimonials /><div className="qpic"><Image src="/img/Drycleaning-laundry-steam-ironing-Price-and-cost-list.webp" alt="Happy customer" width={500} height={500} /></div></div></Reveal>
        </div>
      </section>

      {/* APP — orange */}
      <section className="sec orange">
        <div className="wrap hgrid">
          <Reveal>
            <span className="eyebrow ink">Tumbledry app</span>
            <h2>Get your clothes cleaned with just a tap.</h2>
            <ul className="ticks ink"><li>Schedule pickup</li><li>Track order status</li><li>Pay online</li></ul>
            <a className="btn btn-black" href={APP_LINK} target="_blank" rel="noreferrer">Download now</a>
            <p className="muted ink">Available on Play Store and iOS App Store</p>
          </Reveal>
          <Reveal delay={100}><Pic src="/img/Tumbledry-Application-1.jpg" alt="Tumbledry mobile app" ratio="4/3" cls="round" contain /></Reveal>
        </div>
      </section>

      {/* FAQ — soft */}
      <section className="sec soft">
        <div className="wrap narrow"><Reveal><div className="head center"><span className="eyebrow dark">FAQs</span><h2>Know more about Tumbledry</h2></div><Faq /></Reveal></div>
      </section>

      {/* BOOK — black */}
      <section className="sec dark" id="book">
        <div className="wrap hgrid">
          <Reveal>
            <span className="eyebrow">Ready when you are</span>
            <h2>Flat 20% off on your 1st order.</h2>
            <p className="lead">Free pickup and drop. Attractive membership plans. We take care of the rest.</p>
          </Reveal>
          <Reveal delay={100}><PickupForm /></Reveal>
        </div>
      </section>
    </main>
  );
}
