import Image from "next/image";
import Link from "next/link";
import Ico from "./Ico";
import { CountUp, Reveal } from "./Motion";
import { AREAS, INSIGHTS, SERVICES, SITE, STATS } from "@/lib/data";

export function Marquee() {
  const items = [...AREAS, ...AREAS];
  return (
    <div className="mq" aria-label="Areas we cover">
      <div className="mq-t">{items.map((a, i) => <span key={i}>{a}<i>/</i></span>)}</div>
    </div>
  );
}

export function Stats() {
  return (
    <section className="stats">
      <div className="wrap">
        <Reveal><p className="mono eyebrow lt">The numbers, from redrockre.ae</p></Reveal>
        <div className="stg">
          {STATS.map((s, i) => (
            <Reveal key={s.l} delay={i * 90}>
              <div className="st"><div className="st-n"><CountUp to={s.n} suffix={s.s} /></div><div className="st-l">{s.l}</div></div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ServiceIndex({ group = "property", limit }: { group?: "property" | "project"; limit?: number }) {
  const rows = SERVICES.filter((s) => (group === "property" ? s.group !== "project" : s.group === "project")).slice(0, limit);
  return (
    <ol className="sx">
      {rows.map((s, i) => (
        <li key={s.slug}>
          <Link href={`/services/${s.slug}`}>
            <span className="sx-n">{String(i + 1).padStart(2, "0")}</span>
            <span className="sx-t"><b>{s.name}</b><em>{s.short}</em></span>
            <span className="sx-i"><Ico name={s.icon} size={22} /></span>
            <span className="sx-a"><Ico name="arrow" size={22} /></span>
          </Link>
        </li>
      ))}
    </ol>
  );
}

export function HeadLease() {
  const h = SERVICES.find((s) => s.slug === "head-lease")!;
  return (
    <section className="hl-sec">
      <div className="wrap hl-g">
        <div>
          <p className="mono eyebrow lt">For landlords</p>
          <h2 className="h2 lt">One tenant.<br />One agreement.<br /><span className="red">Guaranteed fixed income.</span></h2>
          <p className="lead lt">{h.intro}</p>
          <Link href="/services/head-lease" className="btn btn-w">How a head lease works <Ico name="arrow" size={18} /></Link>
        </div>
        <Reveal>
          <div className="hl-flow" aria-label="Head lease flow">
            <div className="hl-node o"><small>OWNER</small><b>Your warehouse compound</b></div>
            <div className="hl-line"><span>single Head Lease Agreement</span></div>
            <div className="hl-node r"><small>REDROCK</small><b>Sole tenant, pays fixed rent</b></div>
            <div className="hl-line"><span>sub-leasing and operations</span></div>
            <div className="hl-sub"><i /><i /><i /><i /><i /><i /></div>
            <p>RedRock manages the individual units and tenants, facilities and maintenance, and assumes occupancy risk.</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function InsightsRow({ limit = 3 }: { limit?: number }) {
  return (
    <div className="ins">
      {INSIGHTS.slice(0, limit).map((n, i) => (
        <Reveal key={n.t} delay={i * 90}>
          <a href={n.href} target="_blank" rel="noopener" className={`ic ${n.img ? "" : "txt"}`}>
            {n.img ? <span className="ic-img"><Image src={n.img} alt="" fill sizes="(max-width:800px) 92vw, 380px" /></span> : <span className="ic-img noimg"><Ico name="chart" size={40} stroke={1.2} /></span>}
            <span className="ic-d">{n.d}</span>
            <h3>{n.t}</h3>
            <span className="ic-m">Read on redrockre.ae <Ico name="arrow" size={16} /></span>
          </a>
        </Reveal>
      ))}
    </div>
  );
}

export function Offices() {
  return (
    <div className="off">
      {[SITE.dubai, SITE.sharjah].map((o, i) => (
        <Reveal key={o.name} delay={i * 100}>
          <a className="of" href={o.map} target="_blank" rel="noopener">
            <small className="mono">{o.name.toUpperCase()}</small>
            <b>RedRock Real Estate</b>
            <span>{o.lines.map((l) => <em key={l}>{l}</em>)}</span>
            <span className="of-a">Open in Maps <Ico name="arrow" size={16} /></span>
          </a>
        </Reveal>
      ))}
    </div>
  );
}

export function CtaBand() {
  return (
    <section className="cta-b">
      <div className="wrap cta-g">
        <h2 className="h2 lt">Looking for space, or holding a property to lease?</h2>
        <div className="cta-r">
          <Link className="btn btn-w" href="/contact#enquire">Talk to an advisor <Ico name="arrow" size={18} /></Link>
          <a className="btn btn-gl" href={`tel:${SITE.tel}`}><Ico name="phone" size={18} /> {SITE.phone}</a>
        </div>
      </div>
    </section>
  );
}

export function PageHead({ kicker, title, children }: { kicker: string; title: string; children?: React.ReactNode }) {
  return (
    <section className="ph">
      <div className="ph-grid" aria-hidden="true" />
      <div className="wrap">
        <p className="mono eyebrow lt">{kicker}</p>
        <h1 className="ph-t">{title}</h1>
        {children && <div className="ph-p">{children}</div>}
      </div>
    </section>
  );
}
