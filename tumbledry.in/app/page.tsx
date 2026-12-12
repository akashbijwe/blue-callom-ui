import Image from "next/image";
import Link from "next/link";
import Pic from "@/components/Pic";
import { Faq, PickupForm, Testimonials } from "@/components/Forms";
import { PROCESS, SERVICES, STATS, TRUST, WHATSAPP, APP_LINK } from "@/lib/data";

export default function Home() {
  return (
    <main>
      <section className="hero">
        <div className="wrap hgrid">
          <div>
            <span className="eyebrow">World class · now in India</span>
            <h1>World-class <em>dry clean</em> &amp; <em className="g">laundry</em> service</h1>
            <p className="lead">World-renowned machines and German eco-friendly cleaning solutions. Flat 20% off on your first order.</p>
            <div className="cta">
              <a className="btn btn-orange" href={WHATSAPP} target="_blank" rel="noreferrer">Chat on WhatsApp</a>
              <Link className="btn btn-ghost" href="#pickup">Schedule free pickup</Link>
            </div>
            <ul className="ticks"><li>Hohenstein certified</li><li>Woolmark certified</li><li>Separate wash per customer</li></ul>
          </div>
          <div className="hvis">
            <Pic src="/img/Services-offered-at-Tumbledry-scaled-n.jpg" alt="Clean, ironed clothes in a wardrobe" ratio="5/4" cls="round" priority />
            <div className="float f1"><b>650+</b><span>cities</span></div>
            <div className="float f2"><b>20% off</b><span>on 1st order</span></div>
          </div>
        </div>
      </section>

      <section className="stats"><div className="wrap sgrid">{STATS.map((s) => <div key={s.l}><b>{s.n}</b><span>{s.l}</span></div>)}</div></section>

      <section className="sec">
        <div className="wrap">
          <div className="head"><span className="eyebrow dark">Our expert services</span><h2>One-stop shop for all your cleaning needs</h2></div>
          <div className="sv-grid">
            {SERVICES.map((s) => (
              <Link key={s.slug} href={`/services/${s.slug}`} className="svc">
                <Pic src={s.img} alt={s.name} ratio="16/10" />
                <div className="svc-b"><Image src={s.icon} alt="" width={36} height={36} unoptimized /><div><h3>{s.name}</h3><p>{s.short}</p></div></div>
                <span className="more">Know more →</span>
              </Link>
            ))}
            <div className="svc cta-card"><h3>Not sure which service?</h3><p>Chat with us and we will arrange a free pickup.</p><a className="btn btn-orange" href={WHATSAPP} target="_blank" rel="noreferrer">Chat on WhatsApp</a></div>
          </div>
        </div>
      </section>

      <section className="sec alt">
        <div className="wrap hgrid">
          <div>
            <span className="eyebrow dark">Impeccable quality, every time</span>
            <h2>Global-standard machines and cleaning solutions</h2>
            <p className="lead dark">Equipped with global standard machines and cleaning solutions to deliver fresh and sparkling clothes, every time.</p>
            <div className="trust">{TRUST.map((t) => (
              <div key={t.t} className="tr"><div className="tr-i"><Image src={t.img} alt="" width={56} height={56} style={{ objectFit: "contain" }} /></div><div><b>{t.t}</b><span>{t.d}</span></div></div>
            ))}</div>
          </div>
          <Pic src="/img/Impeccable-Dry-Cleaning.webp" alt="Crisp shirt cuff" ratio="4/3" cls="round" />
        </div>
      </section>

      <section className="sec" id="process">
        <div className="wrap">
          <div className="head"><span className="eyebrow dark">6-stage process</span><h2>Unmatched garment care</h2><p className="lead dark">Specialised machinery and skilled experts for each stage.</p></div>
          <ol className="steps">{PROCESS.map((p, i) => <li key={p.t}><span>{i + 1}</span><h4>{p.t}</h4><p>{p.d}</p></li>)}</ol>
        </div>
      </section>

      <section className="sec delivery">
        <div className="wrap hgrid">
          <div>
            <span className="eyebrow">Free home pickup &amp; delivery</span>
            <h2>Best laundry &amp; dry clean service, now with free home delivery</h2>
            <p className="lead">Free pickup and delivery at a time of your convenience. Express delivery is available too.</p>
            <div className="dgrid">
              <div className="dcard"><h4>Regular delivery</h4><b>Free</b><ul><li>Laundry: 48 hours</li><li>Dry clean: 72 hours</li><li>Shoe cleaning: 3 to 5 days</li></ul></div>
              <div className="dcard hot"><h4>Express delivery</h4><b>1.5× charges</b><ul><li>Same-day or next-day</li><li>Selected services</li></ul></div>
            </div>
          </div>
          <Pic src="/img/delivery-van.png" alt="Tumbledry delivery van" ratio="4/3" contain />
        </div>
      </section>

      <section className="sec" id="pickup">
        <div className="wrap hgrid">
          <div>
            <span className="eyebrow dark">More reasons to try us</span>
            <h2>Flat 20% off on your 1st order</h2>
            <ul className="ticks dark"><li>Attractive membership plans</li><li>Free pick up &amp; drop</li><li>Free softener, cuff &amp; collar cleaning with laundry</li></ul>
            <Link className="btn btn-green" href="/pricing">Explore pricing &amp; offers</Link>
          </div>
          <PickupForm />
        </div>
      </section>

      <section className="sec alt">
        <div className="wrap center">
          <div className="head"><span className="eyebrow dark">India&apos;s largest laundry &amp; dry cleaning chain</span><h2>Loved by 80 Lac+ customers</h2></div>
          <Testimonials />
        </div>
      </section>

      <section className="sec app">
        <div className="wrap hgrid">
          <div>
            <span className="eyebrow">Tumbledry app</span>
            <h2>Get your clothes cleaned with just a tap</h2>
            <ul className="ticks"><li>Schedule pickup</li><li>Track order status</li><li>Pay online</li></ul>
            <a className="btn btn-orange" href={APP_LINK} target="_blank" rel="noreferrer">Download now</a>
            <p className="muted">Available on Play Store and iOS App Store</p>
          </div>
          <Pic src="/img/Tumbledry-Application-1.jpg" alt="Tumbledry mobile app" ratio="4/3" contain />
        </div>
      </section>

      <section className="sec">
        <div className="wrap narrow"><div className="head"><span className="eyebrow dark">FAQs</span><h2>Know more about Tumbledry</h2></div><Faq /></div>
      </section>
    </main>
  );
}
