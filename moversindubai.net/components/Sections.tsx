import Link from "next/link";
import Image from "next/image";
import { AREAS, BIZ, CASES, KIT, PROCESS, SERVICES, TIPS, WHY, waLink } from "@/lib/data";
import { CountUp, Reveal } from "./Motion";
import { Kinetic, ScrollSteps } from "./Modern";
import Ico from "./Ico";
import { QuoteForm } from "./Interactive";

export function Hero() {
  return (
    <section className="hero">
      <div className="wrap hero-in">
        <div className="hero-l">
          <div className="tape"><i className="live" /> Fixed price. 0% advance. Open 24/7.</div>
          <h1><Kinetic text="You *pack* nothing. You *pay* after." /></h1>
          <p className="lead">Movers in Dubai is a family-owned moving team for apartments, villas and offices. We send a fixed quote on WhatsApp, handle the building permits, bring free packing materials, and you pay once everything is delivered.</p>
          <div className="hero-cta">
            <a className="btn btn-or" href={waLink()} target="_blank" rel="noopener"><Ico name="chat" size={18} /> WhatsApp for a fixed price</a>
            <a className="btn btn-line" href={`tel:${BIZ.tel}`}><Ico name="phone" size={18} /> {BIZ.phone}</a>
          </div>
          <div className="hero-trust">
            <span><b>98%</b> on-time rate</span><span><b>5,000+</b> completed moves</span><span><b>30 min</b> arrival window</span>
          </div>
        </div>
        <div className="hero-r">
          <div className="crate">
            <div className="crate-main"><Image src="/img/truck.jpg" alt="Movers in Dubai truck on a Dubai street" fill priority sizes="(max-width:900px) 100vw, 46vw" /></div>
            <div className="crate-sm a"><Image src="/img/wrapped.jpg" alt="Furniture wrapped and ready for loading" fill sizes="300px" /></div>
            <div className="crate-lbl"><span>FRAGILE</span><span>THIS SIDE UP</span><svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 20V6M6 11l6-6 6 6" /></svg></div>
            <div className="seal"><svg viewBox="0 0 120 120"><defs><path id="c" d="M60 60m-44 0a44 44 0 1 1 88 0a44 44 0 1 1-88 0" /></defs><text><textPath href="#c" startOffset="0">FIXED QUOTE · PAY AFTER · FIXED QUOTE · PAY AFTER ·</textPath></text></svg><b>AED<br />0</b><small>advance</small></div>
          </div>
        </div>
      </div>
      <Ticker />
    </section>
  );
}

export function Ticker() {
  const items = [...AREAS, ...AREAS];
  return (
    <div className="ticker" aria-hidden="true">
      <div className="ticker-in">{items.map((a, i) => <span key={i}>{a}<i>/</i></span>)}</div>
    </div>
  );
}

export function Numbers() {
  return (
    <section className="nums">
      <div className="wrap nums-g">
        <Reveal><div className="num"><b><CountUp to={5000} suffix="+" /></b><span>completed moves across Dubai</span></div></Reveal>
        <Reveal delay={80}><div className="num"><b><CountUp to={98} suffix="%" /></b><span>on-time rate</span></div></Reveal>
        <Reveal delay={160}><div className="num"><b>24/7</b><span>support, weekends and holidays</span></div></Reveal>
        <Reveal delay={240}><div className="num"><b>8 yrs</b><span>founder in Dubai&apos;s moving industry</span></div></Reveal>
      </div>
    </section>
  );
}

export function Guarantee() {
  const P = [
    { i: "doc", t: "Fixed price, in writing", d: "We guarantee the price we quote. No additions on move day unless you add items or locations not in the original booking." },
    { i: "clock", t: "30-minute arrival window", d: "We guarantee on-time arrival within 30 minutes of the agreed time. If we are delayed, we tell you in advance." },
    { i: "shield", t: "Damage? We fix it.", d: "In the rare case of damage caused by our crew, we resolve it directly. No arguments, no deflection." },
  ];
  return (
    <section className="sec dark">
      <div className="wrap">
        <Reveal><div className="eyebrow">The Movers in Dubai guarantee</div><h2 className="h2">Three promises printed on every booking.</h2></Reveal>
        <div className="prom">
          {P.map((p, i) => (
            <Reveal key={p.t} delay={i * 100}><div className="prom-c"><span className="prom-n">0{i + 1}</span><Ico name={p.i} size={30} /><h3>{p.t}</h3><p>{p.d}</p></div></Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ServicePreview() {
  const pick = ["house-moving", "apartment-moving", "villa-moving", "office-relocation", "piano-moving", "billiards-snooker-moving"].map((s) => SERVICES.find((x) => x.slug === s)!);
  return (
    <section className="sec">
      <div className="wrap">
        <div className="sec-h">
          <Reveal><div className="eyebrow">What we move</div><h2 className="h2">From a studio to a grand piano.</h2></Reveal>
          <Link href="/services" className="btn btn-line">All {SERVICES.length} services <Ico name="arrow" size={16} /></Link>
        </div>
        <div className="bento">
          {pick.map((s, i) => (
            <Reveal key={s.slug} className={`b${i + 1}`}>
              <Link href={`/services/${s.slug}`} className="bt">
                <Image src={`/img/${s.img}.jpg`} alt={s.title} fill sizes="(max-width:900px) 100vw, 40vw" />
                <div className="bt-o"><span className="svc-tag">{s.tag}</span><h3>{s.title}</h3><p>{s.short}</p></div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function WhyUs() {
  return (
    <section className="sec paper">
      <div className="wrap">
        <Reveal><div className="eyebrow">Why Dubai residents choose us</div><h2 className="h2">Real crew. Real trucks. Real accountability.</h2></Reveal>
        <div className="why">
          {WHY.map((w, i) => (
            <Reveal key={w.t} delay={(i % 3) * 80}><div className="why-c"><div className="why-i"><Ico name={w.i} size={24} /></div><h3>{w.t}</h3><p>{w.d}</p></div></Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Founder() {
  return (
    <section className="sec">
      <div className="wrap founder">
        <Reveal className="fo-img">
          <div className="polaroid"><Image src="/img/founder.jpg" alt="Jhangeer Khan, founder of Movers in Dubai" width={560} height={790} sizes="(max-width:900px) 80vw, 420px" /><span>Jhangeer Khan, founder</span></div>
          <div className="polaroid p2"><Image src="/img/crew-loading.jpg" alt="Loading a delivery on the truck" width={400} height={300} sizes="300px" /><span>On a loading job</span></div>
        </Reveal>
        <Reveal delay={100} className="fo-t">
          <div className="eyebrow">Meet the founder</div>
          <h2 className="h2">Two years on the ground. Then he built it properly.</h2>
          <p>Jhangeer Khan has worked in Dubai&apos;s moving industry for over 8 years. After spending his first two years handling moves, learning the city, and watching how poorly most companies treated their clients, he founded this company 6 years ago to do it properly.</p>
          <p>Today that decision has resulted in over 5,000 completed moves across Dubai, a trained in-house crew, and a reputation built on word of mouth and repeat clients. He still oversees every operation personally. When something goes wrong, he is the one who fixes it.</p>
          <Link href="/about" className="btn btn-line">About the company <Ico name="arrow" size={16} /></Link>
        </Reveal>
      </div>
    </section>
  );
}

export function Process() {
  return (
    <section className="sec ink">
      <div className="wrap proc">
        <div className="proc-l">
          <Reveal><div className="eyebrow">How it works</div><h2 className="h2">Four steps. One WhatsApp message.</h2>
            <p className="sub">Tell us where you are moving from, where to, and when. That is all we need to start. A fixed, no-obligation quote usually comes back within the hour.</p>
            <a className="btn btn-or" href={waLink()} target="_blank" rel="noopener">Start on WhatsApp <Ico name="arrow" size={16} /></a>
          </Reveal>
          <div className="proc-img"><Image src="/img/crew-floor.jpg" alt="Crew wrapping furniture at a client's home" fill sizes="(max-width:900px) 100vw, 30vw" /></div>
        </div>
        <ScrollSteps steps={PROCESS} />
      </div>
    </section>
  );
}

export function Cases() {
  return (
    <section className="sec">
      <div className="wrap">
        <Reveal><div className="eyebrow">Real moving cases</div><h2 className="h2">How tight Dubai moves get done.</h2></Reveal>
        <div className="cases">
          {CASES.map((c, i) => (
            <Reveal key={c.t} delay={i * 100}><article className="case"><span className="case-k">{c.k}</span><h3>{c.t}</h3><p>{c.d}</p><div className="barcode" aria-hidden="true" /></article></Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Kit() {
  return (
    <section className="sec paper">
      <div className="wrap kit">
        <Reveal className="kit-img"><Image src="/img/delivery.jpg" alt="Securing equipment on the truck bed" fill sizes="(max-width:900px) 100vw, 35vw" /></Reveal>
        <Reveal delay={100}>
          <div className="eyebrow">Equipment and materials</div><h2 className="h2">The kit on every truck.</h2>
          <ul className="tick">{KIT.map((k) => <li key={k}><Ico name="check" size={18} stroke={3} />{k}</li>)}</ul>
          <p className="sub">Items are strapped inside the truck to prevent shifting. We do not overload vehicles: each truck carries only what it can carry safely.</p>
        </Reveal>
      </div>
    </section>
  );
}

export function Tips() {
  return (
    <section className="sec">
      <div className="wrap">
        <Reveal><div className="eyebrow">Save money</div><h2 className="h2">Five tips from the crew.</h2></Reveal>
        <div className="tips">{TIPS.map((t, i) => <Reveal key={t.t} delay={i * 60}><div className="tip"><span>{i + 1}</span><h4>{t.t}</h4><p>{t.d}</p></div></Reveal>)}</div>
      </div>
    </section>
  );
}

export function AreasBlock() {
  return (
    <section className="sec paper">
      <div className="wrap">
        <Reveal><div className="eyebrow">Serving all Dubai communities</div><h2 className="h2">Every cluster, tower and villa lane.</h2></Reveal>
        <div className="areas">{AREAS.map((a) => <span key={a}><Ico name="pin" size={14} />{a}</span>)}</div>
      </div>
    </section>
  );
}

export function CTA() {
  return (
    <section className="cta" id="quote">
      <div className="wrap cta-in">
        <div>
          <div className="eyebrow">Ready to move?</div>
          <h2 className="h2">Get your free quote in 60 seconds.</h2>
          <p className="sub">Tell us where you are moving from, where you are moving to, and when. WhatsApp us now for a fixed, no-obligation quote within the hour. Free packing materials with every booking.</p>
          <div className="cta-c">
            <a href={`tel:${BIZ.tel}`}><Ico name="phone" size={18} />{BIZ.phone}</a>
            <a href={`mailto:${BIZ.email}`}><Ico name="mail" size={18} />{BIZ.email}</a>
          </div>
        </div>
        <QuoteForm compact />
      </div>
    </section>
  );
}

export function PageHero({ kicker, title, sub, img }: { kicker: string; title: string; sub?: string; img?: string }) {
  return (
    <section className="phero">
      <div className="wrap phero-in">
        <div>
          <div className="crumb"><Link href="/">Home</Link> / {kicker}</div>
          <h1 className="ph1">{title}</h1>
          {sub && <p className="lead">{sub}</p>}
        </div>
        {img && <div className="phero-img"><Image src={`/img/${img}.jpg`} alt={title} fill priority sizes="(max-width:900px) 100vw, 40vw" /></div>}
      </div>
    </section>
  );
}
