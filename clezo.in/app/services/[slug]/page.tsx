import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Icon from "@/components/Icon";
import { Reveal } from "@/components/Motion";
import { Centres, Faq } from "@/components/Interactive";
import { SERVICES, WA } from "@/lib/data";

export function generateStaticParams() { return SERVICES.map((s) => ({ slug: s.slug })); }
export async function generateMetadata({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params; const s = SERVICES.find((x) => x.slug === slug);
  return { title: s ? `${s.name} | Clezo Express Laundry` : "Clezo" };
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const s = SERVICES.find((x) => x.slug === slug);
  if (!s) notFound();
  const others = SERVICES.filter((x) => x.slug !== s.slug);
  return (
    <main>
      <section className="page-h"><div className="wrap hgrid">
        <div>
          <span className="eyebrow">{s.eyebrow}</span><h1>{s.headline}</h1><p className="lead">{s.intro}</p>
          <div className="cta"><a className="btn btn-primary" href={WA(`Hi Clezo, I am inquiring about your ${s.name} service.`)} target="_blank" rel="noreferrer">WhatsApp us <Icon name="arrow" size={18} /></a><a className="btn btn-line" href="tel:7900004333">Call 79000 04333</a></div>
          <div className="pricechip"><b>{s.price}</b><span>{s.priceNote}</span></div>
        </div>
        <div className="svc-vis">{s.img ? <Image src={s.img} alt={s.name} fill sizes="(max-width:900px) 90vw, 480px" style={{ objectFit: "cover" }} priority /> : <div className="sp-ic"><Icon name={s.icon} size={120} stroke={1.1} /></div>}</div>
      </div></section>

      <section className="sec"><div className="wrap">
        <div className="secgrid">{s.sections.map((sec, i) => (
          <Reveal key={sec.title} delay={i * 80}><div className="scard2"><h3>{sec.title}</h3><p>{sec.text}</p><ul className="ticks">{sec.items.map((t) => <li key={t}><Icon name="check" size={16} stroke={2.4} />{t}</li>)}</ul></div></Reveal>
        ))}</div>
      </div></section>

      <section className="sec mist"><div className="wrap narrow"><div className="head"><span className="eyebrow">Common questions</span><h2>Quick answers</h2></div><Faq limit={4} /></div></section>

      <section className="sec"><div className="wrap">
        <div className="head"><span className="eyebrow">Book at your nearest centre</span><h2>Thane &amp; Pune</h2></div><Centres light />
        <div className="chips2"><span>More services:</span>{others.map((o) => <Link key={o.slug} href={`/services/${o.slug}`}>{o.name}</Link>)}</div>
      </div></section>
    </main>
  );
}
