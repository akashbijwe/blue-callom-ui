import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Ico from "@/components/Ico";
import { Faq } from "@/components/Interactive";
import { Kinetic } from "@/components/Modern";
import { Reveal } from "@/components/Motion";
import { PageHero } from "@/components/Sections";
import { SERVICES, SITE, wa } from "@/lib/data";

export function generateStaticParams() { return SERVICES.map((s) => ({ slug: s.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const s = SERVICES.find((x) => x.slug === slug);
  return s ? { title: `${s.name} in Dubai | Dubai Wall Paint Services`, description: s.lead } : {};
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = SERVICES.find((x) => x.slug === slug); if (!s) notFound();
  const others = SERVICES.filter((x) => x.slug !== s.slug).slice(0, 4);
  return (
    <main>
      <PageHero eyebrow="Service" title={`${s.name} in *Dubai.*`} lead={s.lead} img={s.img} />
      <section className="sec">
        <div className="wrap split">
          <Reveal>
            <span className="eyebrow dk">What’s included</span>
            <h2 className="h2"><Kinetic text="Done properly, *start to finish.*" /></h2>
            <ul className="tick">{s.points.map((p) => <li key={p}><span><Ico name="check" size={16} stroke={2.6} /></span>{p}</li>)}</ul>
            <div className="cta"><Link className="btn btn-g" href="/contact#quote">Free quote <Ico name="arrow" size={18} /></Link><a className="btn btn-ln" href={wa(`Hello, I'd like a quote for ${s.name}.`)} target="_blank" rel="noopener"><Ico name="chat" size={18} /> WhatsApp</a></div>
          </Reveal>
          <Reveal delay={100}><div className="big-img"><Image src={s.img} alt={s.name} fill sizes="(max-width:900px) 92vw, 560px" style={{ objectFit: "cover" }} /></div></Reveal>
        </div>
      </section>
      {s.extra && <section className="sec tint"><div className="wrap"><div className="why">{s.extra.map((b, n) => <Reveal key={b.t} delay={n * 100}><div className="wy"><span className="wy-n">0{n + 1}</span><h3>{b.t}</h3><p>{b.d}</p></div></Reveal>)}</div></div></section>}
      <section className="sec">
        <div className="wrap split faq-w">
          <Reveal><span className="eyebrow dk">Before you book</span><h2 className="h2"><Kinetic text="Common *questions.*" /></h2><p className="lead dk">Or call <a className="ul" href={`tel:${SITE.tel}`}>{SITE.phone}</a> for a free consultation.</p></Reveal>
          <Reveal delay={100}><Faq /></Reveal>
        </div>
      </section>
      <section className="sec tint">
        <div className="wrap"><Reveal className="head"><span className="eyebrow dk">More services</span></Reveal>
          <div className="slist four">{others.map((o) => <Link key={o.slug} href={`/services/${o.slug}`} className="mini"><div className="mini-i"><Image src={o.img} alt={o.name} fill sizes="(max-width:900px) 45vw, 280px" style={{ objectFit: "cover" }} /></div><h3>{o.name}</h3></Link>)}</div>
        </div>
      </section>
    </main>
  );
}
