import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Ico from "@/components/Ico";
import { Reveal } from "@/components/Motion";
import { PageHero } from "@/components/Sections";
import { SERVICES } from "@/lib/data";

export function generateStaticParams() { return SERVICES.map((s) => ({ slug: s.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params; const s = SERVICES.find((x) => x.slug === slug);
  return s ? { title: `${s.t} | Fitout Bureau Interiors`, description: s.d.slice(0, 155) } : {};
}

export default async function Service({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const i = SERVICES.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const s = SERVICES[i]; const others = SERVICES.filter((x) => x.slug !== slug).slice(0, 4);
  const next = SERVICES[(i + 1) % SERVICES.length];
  return (
    <main>
      <PageHero eyebrow={`Service ${String(i + 1).padStart(2, "0")} / ${SERVICES.length}`} title={s.t} lead={s.d} img={s.img} />
      <section className="sec tight">
        <div className="wrap sd">
          <Reveal>
            <span className="eyebrow mono">What it covers</span>
            <ul className="pts">{s.pts.map((p) => <li key={p}><Ico name="check" size={18} stroke={2.4} />{p}</li>)}</ul>
            <div className="cta"><Link className="btn btn-b" href="/contact#enquire">Discuss this service <Ico name="arrow" size={18} /></Link><Link className="btn btn-o" href="/projects">See projects</Link></div>
          </Reveal>
          <Reveal delay={100}><div className="sd-i"><Image src={s.img2} alt={`${s.t}, example project`} fill sizes="(max-width:900px) 92vw, 560px" style={{ objectFit: "cover" }} /></div></Reveal>
        </div>
      </section>
      <section className="sec paper2">
        <div className="wrap">
          <div className="head row"><div><span className="eyebrow mono">Also from the studio</span><h2 className="h2">More <em>services.</em></h2></div><Link className="btn btn-o" href={`/services/${next.slug}`}>Next: {next.t} <Ico name="arrow" size={18} /></Link></div>
          <div className="oth">{others.map((o) => <Link key={o.slug} href={`/services/${o.slug}`}><Image src={o.img} alt="" fill sizes="(max-width:700px) 92vw, 25vw" style={{ objectFit: "cover" }} /><b>{o.t}</b></Link>)}</div>
        </div>
      </section>
    </main>
  );
}
