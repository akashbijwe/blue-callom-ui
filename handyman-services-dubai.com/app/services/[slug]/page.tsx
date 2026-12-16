import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Ico from "@/components/Ico";
import { BookCard } from "@/components/Interactive";
import { Reveal } from "@/components/Motion";
import { PageHead } from "@/components/Sections";
import { SERVICES, SITE, waLink } from "@/lib/data";

export function generateStaticParams() { return SERVICES.map((s) => ({ slug: s.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params; const s = SERVICES.find((x) => x.slug === slug);
  return s ? { title: `${s.name} in Dubai | HMSD Handyman`, description: s.short } : {};
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const i = SERVICES.findIndex((x) => x.slug === slug); if (i < 0) notFound();
  const s = SERVICES[i]; const others = SERVICES.filter((x) => x.slug !== slug).slice(0, 4);
  return (
    <>
      <PageHead eyebrow={s.tag} title={<>{s.name} <span className="hl">in Dubai</span></>} lead={s.short} img={s.img} />
      <section className="sec">
        <div className="wrap split top">
          <div>
            <Reveal><div className="prose">{s.body.map((p) => <p key={p}>{p}</p>)}</div></Reveal>
            <Reveal><h3 className="h3 mt">What is included</h3>
              <ul className="inc">{s.subs.map((c) => <li key={c}><Ico name="check" size={18} /> {c}</li>)}</ul>
            </Reveal>
            <Reveal><div className="note"><Ico name="tape" size={26} /><p>Pricing depends on the job type, wall surface, materials and time. Send a photo on WhatsApp for a quote, or see the <Link href="/pricing"><u>hourly rates</u></Link>.</p></div>
              <div className="cta"><a className="btn btn-m" href={waLink(`Hi HMSD, I need help with: ${s.name}.`)} target="_blank" rel="noopener"><Ico name="chat" size={18} /> Quote on WhatsApp</a><a className="btn btn-d" href={`tel:${SITE.tel}`}><Ico name="phone" size={18} /> {SITE.phone}</a></div>
            </Reveal>
          </div>
          <Reveal delay={100}><div className="stick"><BookCard svc={s.name} /></div></Reveal>
        </div>
      </section>
      <section className="sec paper2">
        <div className="wrap">
          <h3 className="h3">More services</h3>
          <div className="more-g">
            {others.map((o) => (
              <Link key={o.slug} href={`/services/${o.slug}`} className="mini">
                <span className="mini-i">{o.img ? <Image src={o.img} alt="" fill sizes="80px" style={{ objectFit: "cover" }} /> : <Ico name={o.icon} size={30} />}</span>
                <b>{o.name}</b><Ico name="arrow" size={18} />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
