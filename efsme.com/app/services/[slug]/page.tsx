import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Ico from "@/components/Ico";
import { EnquiryForm } from "@/components/Interactive";
import { Reveal } from "@/components/Motion";
import { PageHero } from "@/components/Sections";
import { SERVICES } from "@/lib/data";

export function generateStaticParams() { return SERVICES.map((s) => ({ slug: s.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params; const s = SERVICES.find((x) => x.slug === slug);
  return s ? { title: `${s.name} | EFS Facilities Services Group`, description: s.tag } : {};
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const s = SERVICES.find((x) => x.slug === slug); if (!s) notFound();
  const others = SERVICES.filter((x) => x.slug !== s.slug);
  return (
    <main>
      <PageHero eyebrow={`Service ${s.no}`} title={s.name} lead={s.tag} img={s.img} />
      <section className="sec">
        <div className="wrap det">
          <Reveal>
            <span className="eyebrow dk">Overview</span>
            {s.intro.map((p) => <p key={p} className="lead dk">{p}</p>)}
            <ul className="pts">{s.points.map((p) => <li key={p}><Ico name="check" size={18} />{p}</li>)}</ul>
          </Reveal>
          <Reveal delay={100}>
            <div className="scope"><h3>Scope of work</h3><ul>{s.list.map((l, i) => <li key={l}><i>{String(i + 1).padStart(2, "0")}</i>{l}</li>)}</ul></div>
          </Reveal>
        </div>
      </section>
      <section className="sec paper" id="enquire">
        <div className="wrap det">
          <Reveal><span className="eyebrow dk">Enquire</span><h2 className="h2">Talk to EFS about <em>{s.short.toLowerCase()}.</em></h2><p className="lead dk">Send your details and the EFS team will come back to you. Prefer to call? <a className="ul" href="tel:+97144577500">+971 4 457 7500</a>.</p></Reveal>
          <Reveal delay={100}><div className="cbox"><EnquiryForm topic={s.name} /></div></Reveal>
        </div>
      </section>
      <section className="sec">
        <div className="wrap">
          <Reveal className="head split-h"><div><span className="eyebrow dk">Keep exploring</span><h2 className="h2">Other <em>services</em></h2></div><Link className="btn btn-ln" href="/services">All services <Ico name="arrow" size={18} /></Link></Reveal>
          <div className="more-g">{others.slice(0, 3).map((o) => (
            <Link key={o.slug} href={`/services/${o.slug}`} className="mc"><Image src={o.img} alt="" fill sizes="(max-width:900px) 92vw, 380px" style={{ objectFit: "cover" }} /><span className="mc-b"><i>{o.no}</i><b>{o.name}</b></span></Link>
          ))}</div>
        </div>
      </section>
    </main>
  );
}
