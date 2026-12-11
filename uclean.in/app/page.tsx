import Image from "next/image";
import Link from "next/link";
import ServiceCard from "@/components/ServiceCard";
import { CITIES, CONTACT, REVIEWS, SERVICES, STATS, WHY } from "@/lib/data";

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <div className="fade">
            <span className="pill"><i /> India&apos;s no. 1 laundry &amp; dry-cleaning brand — from an IITian</span>
            <h1>Laundry belongs in a <em>laundromat.</em></h1>
            <p className="lead">Best-in-class laundry, dry cleaning and home cleaning at your doorstep — with free pick-up and drop, and a promise to deliver in under 24 hours*.</p>
            <div className="cta-row">
              <a href={CONTACT.whatsapp} target="_blank" rel="noopener" className="btn btn-primary">Order Now</a>
              <Link href="/pricing" className="btn btn-ghost">Find your nearest laundromat</Link>
            </div>
            <div className="trust">{STATS.slice(0, 3).map((s) => <div key={s.l}><b>{s.v}</b><span>{s.l}</span></div>)}</div>
          </div>
          <div className="hero-art fade">
            <div className="blob" />
            <Image src="/img/services2_.webp" alt="UClean team member carrying fresh laundry" width={900} height={600} priority />
            <div className="float a"><span className="ic">⚡</span><div>Delivered in &lt;24h<small>after pick-up*</small></div></div>
            <div className="float b"><span className="ic">★</span><div>Highest rated<small>laundry brand in India</small></div></div>
          </div>
        </div>
      </section>

      <section className="sec dark">
        <div className="wrap stats">{STATS.map((s) => <div key={s.l}><b>{s.v}</b><span>{s.l}</span></div>)}</div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="head center"><span className="eyebrow">Our services</span><h2>Everything your clothes need</h2><p className="lead">From everyday wash to designer wear, shoes to sofas — handled by trained experts.</p></div>
          <div className="grid g4">{SERVICES.slice(0, 4).map((s) => <ServiceCard key={s.slug} s={s} />)}</div>
          <div style={{ textAlign: "center", marginTop: 40 }}><Link href="/services" className="btn btn-ghost">View all services</Link></div>
        </div>
      </section>

      <section className="sec soft">
        <div className="wrap">
          <div className="head center"><span className="eyebrow">Why UClean?</span><h2>Laundry, done properly</h2></div>
          <div className="why">{WHY.map((w) => <div key={w.t}><Image src={`/img/${w.img}`} alt="" width={76} height={76} />{w.t}</div>)}</div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="head center"><span className="eyebrow">How it works</span><h2>Three taps. Zero hassle.</h2></div>
          <div className="grid g3 how">
            <div className="st"><h3>Schedule</h3><p>Book in the UClean app or on WhatsApp in a few taps — no more traditional laundry hassle.</p></div>
            <div className="st"><h3>Free pick-up</h3><p>We collect from your doorstep, and your clothes are tagged, sorted and cared for at your neighbourhood store.</p></div>
            <div className="st"><h3>Delivered fresh</h3><p>Real-time updates, then delivery in under 24 hours*, packed folded or on hangers — your choice.</p></div>
          </div>
        </div>
      </section>

      <section className="sec dark">
        <div className="wrap app">
          <div>
            <span className="eyebrow">Download UClean App</span>
            <h2>Upgrade your laundry experience</h2>
            <p className="lead" style={{ marginTop: 16 }}>Easy scheduling, real-time updates, and free pick-up and drop-off at your doorstep. Download now and enjoy a stress-free laundry routine.</p>
            <div className="badges">
              <a href={CONTACT.playStore} target="_blank" rel="noopener"><Image src="/img/playstore.png" alt="Get it on Google Play" width={196} height={58} /></a>
              <a href={CONTACT.appStore} target="_blank" rel="noopener"><Image src="/img/app-store.png" alt="Download on the App Store" width={196} height={56} /></a>
            </div>
          </div>
          <div className="phones">
            <Image src="/img/mobile1_11zon.png" alt="UClean app home screen" width={351} height={711} />
            <Image src="/img/mobile2_11zon.png" alt="UClean app orders screen" width={352} height={710} />
          </div>
        </div>
      </section>

      <section className="sec soft">
        <div className="wrap">
          <div className="head center"><span className="eyebrow">Customer speak</span><h2>The highest rated laundry brand in India</h2><p className="lead">Still not sure? Here is a glimpse of our raving reviews.</p></div>
          <div className="grid g3">
            {REVIEWS.map((r) => (
              <div key={r.name} className="review">
                <div className="stars">★★★★★</div><p>“{r.text}”</p>
                <div className="who"><Image src={`/img/${r.img}`} alt={r.name} width={48} height={48} /><div><b>{r.name}</b><span>{r.role}</span></div></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="head center"><span className="eyebrow">Cities we deliver to</span><h2>Wherever you are, we&apos;re nearby</h2></div>
          <div className="chips">{CITIES.map((c) => <span key={c} className="chip">{c}</span>)}<Link href="/pricing" className="chip">+ 160 more</Link></div>
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="banner">
            <div><h2>Own a UClean laundromat</h2><p>India&apos;s laundry market is 96% unorganised. Join the largest chain with a low-investment, small-format store model.</p></div>
            <Link href="/franchise" className="btn btn-lime">Explore franchise</Link>
          </div>
        </div>
      </section>
    </>
  );
}
