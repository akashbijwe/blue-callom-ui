import Image from "next/image";
import Link from "next/link";
import Ico from "./Ico";
import { Kinetic } from "./Modern";
import { Reveal } from "./Motion";
import { AWARDS, CERTS, TIMELINE } from "@/lib/data";

export function PageHero({ eyebrow, title, lead, img, pos = "center" }: { eyebrow: string; title: string; lead: string; img: string; pos?: string }) {
  return (
    <section className="ph">
      <Image src={img} alt="" fill sizes="100vw" priority style={{ objectFit: "cover", objectPosition: pos }} />
      <div className="ph-sh" />
      <div className="wrap ph-c"><span className="eyebrow">{eyebrow}</span><h1><Kinetic text={title} /></h1><p className="lead">{lead}</p></div>
    </section>
  );
}

export function Marquee({ items }: { items: string[] }) {
  const row = [...items, ...items];
  return (
    <div className="mq" aria-hidden="true"><div className="mq-t">{row.map((t, i) => <span key={i}>{t}<i /></span>)}</div></div>
  );
}

export function Awards() {
  return (
    <div className="awards">
      {AWARDS.map((a, i) => (
        <Reveal key={a.t} delay={i * 50}><div className="aw"><b>{a.y}</b><div><h4>{a.t}</h4><span>{a.by}</span></div></div></Reveal>
      ))}
    </div>
  );
}

export function Certs() {
  return <ul className="certs">{CERTS.map((c) => <li key={c}><Ico name="shield" size={18} />{c}</li>)}</ul>;
}

export function Timeline() {
  return (
    <ol className="tl">
      {TIMELINE.map((t, i) => (
        <li key={t.y}><Reveal delay={i * 40}><b>{t.y}</b><p>{t.t}</p></Reveal></li>
      ))}
    </ol>
  );
}

export function CtaBand({ title = "Ready to talk facilities?", text = "Tell us about your sites and we will point you to the right EFS team." }: { title?: string; text?: string }) {
  return (
    <section className="cta-band">
      <div className="wrap cta-in">
        <div><h2>{title}</h2><p>{text}</p></div>
        <Link className="btn btn-hv" href="/contact#enquire">Request a proposal <Ico name="arrow" size={18} /></Link>
      </div>
    </section>
  );
}
