import Image from "next/image";
import Link from "next/link";
import Ico from "./Ico";
import { Reveal } from "./Motion";
import { CLIENT_LOGOS, FEATURED, SERVICES, SITE, VOICES } from "@/lib/data";

export function PageHero({ eyebrow, title, lead, img }: { eyebrow: string; title: React.ReactNode; lead?: string; img?: string }) {
  return (
    <section className="ph">
      <div className="wrap ph-g">
        <div>
          <span className="eyebrow mono">{eyebrow}</span>
          <h1>{title}</h1>
          {lead && <p className="lead">{lead}</p>}
        </div>
        {img && <div className="ph-i"><Image src={img} alt="" fill sizes="(max-width:900px) 92vw, 480px" priority style={{ objectFit: "cover" }} /></div>}
      </div>
    </section>
  );
}

export function LogoBand() {
  /* eslint-disable-next-line @next/next/no-img-element */
  const row = CLIENT_LOGOS.map((s) => <img key={s} src={s} alt="" loading="lazy" width={107} height={86} />);
  return (
    <div className="lg" aria-label="Clients and partners">
      <div className="lg-t"><div>{row}</div><div aria-hidden="true">{row}</div></div>
    </div>
  );
}

export function ServiceIndex({ limit }: { limit?: number }) {
  const list = SERVICES.slice(0, limit);
  return (
    <ol className="sv">
      {list.map((s, i) => (
        <li key={s.slug}>
          <Link href={`/services/${s.slug}`}>
            <span className="mono sv-n">{String(i + 1).padStart(2, "0")}</span>
            <span className="sv-t">{s.t}</span>
            <span className="sv-d">{s.d.length > 130 ? s.d.slice(0, 127).replace(/\s+\S*$/, "") + "…" : s.d}</span>
            <span className="sv-i"><Image src={s.img} alt="" fill sizes="220px" style={{ objectFit: "cover" }} /></span>
            <Ico name="arrow" size={24} />
          </Link>
        </li>
      ))}
    </ol>
  );
}

export function FeaturedGrid() {
  return (
    <div className="fg">
      {FEATURED.map((p, i) => (
        <Reveal key={p.src} delay={(i % 3) * 80} className={`fg-${i}`}>
          <Link href={`/projects?c=${encodeURIComponent(p.cat)}`} className="fg-c">
            <div className="fg-img"><Image src={p.src} alt={p.alt} fill sizes="(max-width:700px) 92vw, (max-width:1100px) 46vw, 40vw" style={{ objectFit: "cover" }} /></div>
            <div className="fg-b"><small className="mono">{String(i + 1).padStart(2, "0")} · {p.cat}</small><h3>{p.title}</h3><span>{p.place}</span></div>
          </Link>
        </Reveal>
      ))}
    </div>
  );
}

export function Voices() {
  return (
    <div className="vo">
      {VOICES.map((v, i) => (
        <Reveal key={v.n} delay={(i % 3) * 80}>
          <a className="vo-c" href={`https://www.youtube.com/watch?v=${v.v}`} target="_blank" rel="noopener">
            <span className="vo-p"><Ico name="play" size={18} stroke={2} /></span>
            <b>{v.n}</b><small className="mono">{v.r}</small>
            <p>{v.d}</p>
            <span className="vo-l">Watch the video <Ico name="arrow" size={15} /></span>
          </a>
        </Reveal>
      ))}
    </div>
  );
}

export function VisitCard() {
  return (
    <div className="vc">
      <div><span className="mono">Studio</span><p>{SITE.address.map((a) => <span key={a}>{a}<br /></span>)}</p><a className="ul" href={SITE.map} target="_blank" rel="noopener">Open in Maps</a></div>
      <div><span className="mono">Talk to us</span><p><a href={`tel:${SITE.tel}`}>{SITE.phone}</a><br /><a href={`tel:${SITE.tel2}`}>{SITE.phone2}</a><br /><a href={`mailto:${SITE.email}`}>{SITE.email}</a></p><a className="ul" href={SITE.wa} target="_blank" rel="noopener">WhatsApp us</a></div>
      <div><span className="mono">Hours</span><p>{SITE.hours.map(([d, h]) => <span key={d} className="hr"><em>{d}</em>{h}</span>)}</p></div>
    </div>
  );
}
