import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SERVICES, BIZ, waLink } from "@/lib/data";
import { CTA, PageHero } from "@/components/Sections";
import { Faq } from "@/components/Interactive";
import Ico from "@/components/Ico";

export function generateStaticParams() { return SERVICES.map((s) => ({ slug: s.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params; const s = SERVICES.find((x) => x.slug === slug);
  return s ? { title: `${s.title} in Dubai | Movers in Dubai`, description: s.short } : {};
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = SERVICES.find((x) => x.slug === slug);
  if (!s) notFound();
  const others = SERVICES.filter((x) => x.slug !== s.slug && x.tag === s.tag).slice(0, 3);
  const more = others.length ? others : SERVICES.slice(0, 3);
  return (
    <>
      <PageHero kicker={s.title} title={s.title} sub={s.short} img={s.img} />
      <section className="sec">
        <div className="wrap sd">
          <div>
            <div className="eyebrow">{s.tag} moving</div>
            <h2 className="h2">What the crew does.</h2>
            <p className="sub" style={{ maxWidth: "none" }}>{s.intro}</p>
            <ul className="tick big">{s.points.map((p) => <li key={p}><Ico name="check" size={20} stroke={3} />{p}</li>)}</ul>
            <div className="hero-cta"><a className="btn btn-or" href={waLink(`Hi Movers in Dubai, I need a quote for: ${s.title}`)} target="_blank" rel="noopener"><Ico name="chat" size={18} /> Quote this on WhatsApp</a><a className="btn btn-line" href={`tel:${BIZ.tel}`}><Ico name="phone" size={18} /> {BIZ.phone}</a></div>
          </div>
          <aside className="sd-side">
            <div className="ticket">
              <div className="ticket-h"><span>INCLUDED ON EVERY BOOKING</span></div>
              <ul className="tick"><li><Ico name="check" size={16} stroke={3} />Fixed quote, no move-day surprises</li><li><Ico name="check" size={16} stroke={3} />Free packing materials</li><li><Ico name="check" size={16} stroke={3} />0% advance, pay after the move</li><li><Ico name="check" size={16} stroke={3} />Building permits arranged</li><li><Ico name="check" size={16} stroke={3} />Open 24/7</li></ul>
            </div>
          </aside>
        </div>
      </section>
      <section className="sec paper">
        <div className="wrap">
          <div className="eyebrow">Also in {s.tag.toLowerCase()}</div><h2 className="h2">Related services</h2>
          <div className="svc-grid">{more.map((m) => (
            <Link key={m.slug} href={`/services/${m.slug}`} className="svc"><div className="svc-img"><Image src={`/img/${m.img}.jpg`} alt={m.title} fill sizes="(max-width:700px) 100vw, 33vw" /></div><div className="svc-b"><h3>{m.title}</h3><p>{m.short}</p><span className="svc-go">Details <Ico name="arrow" size={15} /></span></div></Link>
          ))}</div>
        </div>
      </section>
      <section className="sec"><div className="wrap split"><div><div className="eyebrow">FAQ</div><h2 className="h2">Good to know.</h2></div><Faq /></div></section>
      <CTA />
    </>
  );
}
