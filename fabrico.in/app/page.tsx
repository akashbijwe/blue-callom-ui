import Image from "next/image";
import Link from "next/link";
import Icon from "@/components/Icon";
import { BookBar, DeliveryToggle, Faq, PhoneMock, Reviews, ServiceTabs } from "@/components/Interactive";
import { Kinetic, ScrollSteps, Spot } from "@/components/Modern";
import { CountUp, Reveal } from "@/components/Motion";
import { APP, CITIES, HOME_SERVICES, SCHEDULE, STATS, STEPS, WHY, WA } from "@/lib/data";

export default function Home() {
  const mq = [...CITIES.slice(0, 14), ...CITIES.slice(0, 14)];
  return (
    <main>
      <section className="hero">
        <div className="wrap hgrid">
          <div>
            <span className="pill"><i /> India&apos;s largest laundry &amp; dry cleaning chain</span>
            <h1><Kinetic text="Laundry, *beautifully handled." /></h1>
            <p className="lead">Free pickup and delivery, expert care for every garment and 24 hour express. Up to 20% off your first order.</p>
            <div className="cta"><a className="btn btn-primary" href={SCHEDULE} target="_blank" rel="noreferrer">Schedule a pickup <Icon name="arrow" size={18} /></a><Link className="btn btn-line" href="/pricing">See pricing</Link></div>
            <ul className="trustline"><li><Icon name="check" size={16} />350+ stores</li><li><Icon name="check" size={16} />Every garment tagged</li><li><Icon name="check" size={16} />Free pickup above ₹349</li></ul>
          </div>
          <div className="hero-vis">
            <div className="blob" />
            <Image className="hv hv1" src="/img/s-wf.png" alt="" width={520} height={390} priority />
            <Image className="hv hv2" src="/img/s-dc.png" alt="" width={520} height={520} priority />
            <Image className="hv hv3" src="/img/s-wi.png" alt="" width={520} height={520} priority />
            <div className="fc f1"><Icon name="clock" /><span><small>Express</small><b>24 hour delivery</b></span></div>
            <div className="fc f2"><Icon name="gift" /><span><small>First order</small><b>Up to 20% off</b></span></div>
            <div className="ring-bg" /><svg className="ring" viewBox="0 0 132 132" aria-hidden="true"><defs><path id="c" d="M66 66m-48 0a48 48 0 1 1 96 0a48 48 0 1 1-96 0" /></defs><text><textPath href="#c">QUALITY · SAVINGS · ASSURED ·</textPath></text></svg><div className="ring-c"><span>100+<br />cities</span></div>
          </div>
        </div>
      </section>

      <div className="wrap"><BookBar /></div>

      <div className="marq" aria-hidden="true"><div className="marq-t">{mq.map((c, i) => <span key={i}>{c}</span>)}</div></div>

      <section className="sec">
        <div className="wrap">
          <Reveal><div className="head"><span className="eyebrow">Services</span><h2>Everything your wardrobe needs</h2><p>From daily wear to wedding wear. Hover a service to explore.</p></div></Reveal>
          <Reveal><ServiceTabs ids={HOME_SERVICES} /></Reveal>
          <div style={{ textAlign: "center", marginTop: 32 }}><Link className="btn btn-line" href="/services">View all services</Link></div>
        </div>
      </section>

      <section className="sec dark">
        <div className="wrap">
          <div className="sgrid">{STATS.map((s) => <div className="st" key={s.l}><b><CountUp to={s.n} suffix={s.s} prefix={s.p} /></b><span>{s.l}</span></div>)}</div>
        </div>
      </section>

      <section className="sec cream">
        <div className="wrap proc">
          <div>
            <Reveal><div style={{ maxWidth: 640, margin: "0 auto 38px" }}><span className="eyebrow">How it works</span><h2>Four steps. Zero effort.</h2></div></Reveal>
            <ScrollSteps steps={STEPS} />
          </div>
          <Reveal><PhoneMock /></Reveal>
        </div>
      </section>

      <section className="sec dark">
        <div className="wrap split">
          <Reveal>
            <span className="eyebrow">Why Fabrico</span><h2>Care you can trust, at a price you will love</h2>
            <p className="sub">Choose how fast you need it. Both come with the same tracked, careful process.</p>
            <ul className="feat">{WHY.slice(0, 3).map((w) => <li key={w.t}><Icon name={w.i} /><div><b>{w.t}</b><span>{w.d}</span></div></li>)}</ul>
          </Reveal>
          <Reveal delay={120}><DeliveryToggle /></Reveal>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <Reveal><div className="head"><span className="eyebrow">Why people stay</span><h2>Built around your clothes</h2></div></Reveal>
          <div className="bento">
            <Spot className="bt b1"><Icon name="tag" /><h4>Every garment, tagged end to end</h4><p>From the moment we pick up to the moment we deliver, your clothes are tracked so nothing is lost or mixed up.</p></Spot>
            <Spot className="bt"><Icon name="leaf" /><h4>Colour-safe care</h4><p>Prevents bleeding, fading and tearing.</p></Spot>
            <Spot className="bt"><Icon name="clock" /><h4>Express in 24h</h4><p>Last-minute plans? We have you.</p></Spot>
            <Spot className="bt"><Icon name="pin" /><h4>Near you</h4><p>350+ stores across 100+ cities.</p></Spot>
            <Spot className="bt b4"><Icon name="gift" /><h4>Up to 20% off</h4><p>On your first order.</p></Spot>
            <Spot className="bt"><Icon name="phone" /><h4>Easy payment</h4><p>Card, net banking, UPI, e-wallet or cash.</p></Spot>
          </div>
        </div>
      </section>

      <section className="sec cream">
        <div className="wrap">
          <Reveal><div className="head"><span className="eyebrow">Loved by customers</span><h2>What our customers say</h2></div></Reveal>
          <Reviews />
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <Reveal>
            <div className="appbox">
              <div><span className="eyebrow" style={{ color: "#bff0e3" }}>The Fabrico app</span><h2>Your laundry, in your pocket</h2><p>Schedule pickups, track every order and pay your way. Scan the code or download.</p>
                <div className="stores"><a href={APP.ios} target="_blank" rel="noreferrer"><Image src="/img/appstore.png" alt="Download on the App Store" width={144} height={48} /></a><a href={APP.android} target="_blank" rel="noreferrer"><Image src="/img/gplay.png" alt="Get it on Google Play" width={144} height={48} /></a><Image className="qr" src="/img/qr.png" alt="QR code to download the app" width={76} height={76} /></div></div>
              <div className="appimg"><Image src="/img/app.png" alt="Fabrico app" fill sizes="420px" /></div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="sec cream">
        <div className="wrap narrow">
          <Reveal><div className="head"><span className="eyebrow">FAQ</span><h2>Questions, answered</h2></div></Reveal>
          <Faq />
        </div>
      </section>

      <section className="sec">
        <div className="wrap"><Reveal><div className="ctab"><h2>Ready for fresher clothes?</h2><p>Schedule a pickup in under a minute. Up to 20% off your first order.</p><div className="cta"><a className="btn btn-white" href={SCHEDULE} target="_blank" rel="noreferrer">Schedule a pickup</a><a className="btn btn-ghost" href={WA("Hi Fabrico, I would like to schedule a pickup.")} target="_blank" rel="noreferrer">Chat on WhatsApp</a></div></div></Reveal></div>
      </section>
    </main>
  );
}
