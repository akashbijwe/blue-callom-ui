import Image from "next/image";
import Link from "next/link";
import Ico from "./Ico";
import { CountUp, Reveal } from "./Motion";
import { ScrollSteps } from "./Modern";
import { AREAS, SERVICES, SITE, STATS, STEPS, WHY, waLink } from "./../lib/data";

export function Marquee({ dark = false }: { dark?: boolean }) {
  const words = SERVICES.map((s) => s.name);
  const row = [...words, ...words];
  return (
    <div className={`mq ${dark ? "dk" : ""}`} aria-hidden="true">
      <div className="mq-t">{row.map((w, i) => <span key={i}>{w}<em>✦</em></span>)}</div>
    </div>
  );
}

export function PageHead({ eyebrow, title, lead, img }: { eyebrow: string; title: React.ReactNode; lead?: string; img?: string }) {
  return (
    <section className="ph">
      <div className="wrap ph-g">
        <div>
          <span className="eyebrow">{eyebrow}</span>
          <h1>{title}</h1>
          {lead && <p className="lead">{lead}</p>}
        </div>
        {img && <div className="ph-img"><Image src={img} alt="" fill sizes="460px" style={{ objectFit: "cover" }} priority /></div>}
      </div>
      <div className="ruler" aria-hidden="true" />
    </section>
  );
}

export function StatsBand() {
  return (
    <section className="stats">
      <div className="wrap st-g">
        {STATS.map((s) => (
          <Reveal key={s.label}><div className="st"><b><CountUp to={s.to} /></b><span>{s.label}</span></div></Reveal>
        ))}
      </div>
    </section>
  );
}

export function Why() {
  return (
    <div className="why">
      {WHY.map(([t, d], i) => (
        <Reveal key={t} delay={i * 70}><div className="wy"><span className="mono">0{i + 1}</span><h4>{t}</h4><p>{d}</p></div></Reveal>
      ))}
    </div>
  );
}

export function Process() { return <ScrollSteps steps={STEPS} />; }

export function Emergency() {
  return (
    <section className="emg">
      <div className="wrap emg-g">
        <div>
          <span className="eyebrow lt">24/7 emergency handyman</span>
          <h2 className="h2">Something broke at the worst time?</h2>
          <p>A lock problem, a sudden electrical failure, an active water leak, or a door that will not open or close. Reach a 24 hour handyman by WhatsApp or phone, share the issue and your location, and get fast guidance and a booking.</p>
        </div>
        <div className="emg-b">
          <a className="btn btn-d" href={waLink("EMERGENCY: I need a handyman now.")} target="_blank" rel="noopener"><Ico name="chat" size={18} /> Emergency WhatsApp</a>
          <a className="btn btn-w" href={`tel:${SITE.tel}`}><Ico name="phone" size={18} /> Call {SITE.phone}</a>
          <div className="emg-l"><Link href="/services/plumbing">Emergency plumber</Link><Link href="/services/electrical">Emergency electrician</Link><Link href="/services/doors">Door lock-outs</Link></div>
        </div>
      </div>
    </section>
  );
}

export function Review() {
  return (
    <figure className="rev">
      <span className="q">“</span>
      <blockquote>Booked on WhatsApp and the handyman arrived on time. The TV mounting was perfectly level, the cables were tidied, and the area was left clean. Pricing was clear before the visit and the whole process was smooth.</blockquote>
      <figcaption><b>Sarah M</b><span>Customer review, 30 November 2025</span></figcaption>
    </figure>
  );
}

export function Areas() {
  return (
    <div className="areas">
      {AREAS.map((a) => <span key={a}><Ico name="pin" size={16} /> {a}</span>)}
      <span className="more"><Ico name="pin" size={16} /> and across Dubai</span>
    </div>
  );
}
