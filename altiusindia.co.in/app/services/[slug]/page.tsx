import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Ico from "@/components/Ico";
import { BrandWall, GiftExplorer } from "@/components/Interactive";
import { Kinetic } from "@/components/Modern";
import { Reveal } from "@/components/Motion";
import { CtaBand, PageHead } from "@/components/Sections";
import { SERVICED, SERVICES, USP } from "@/lib/data";

export function generateStaticParams() { return SERVICES.map((s) => ({ slug: s.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params; const s = SERVICES.find((x) => x.slug === slug);
  return s ? { title: `${s.name} | Altius India`, description: s.short } : {};
}

export default async function Service({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const s = SERVICES.find((x) => x.slug === slug); if (!s) notFound();
  return (
    <main>
      <PageHead eyebrow="Altius India" title={s.name} lead={s.short} img={s.wide} />
      <section className="sec paper">
        <div className="wrap split">
          <Reveal>
            <p className="big">{s.lead}</p>
            <ul className="tick">{s.points.map((p) => <li key={p}><Ico name="check" size={18} /><span>{p}</span></li>)}</ul>
            <Link className="btn btn-d" href="/contact#brief">Share your requirement <Ico name="arrow" size={18} /></Link>
          </Reveal>
          <Reveal delay={120} className="frame"><Image src={s.wide} alt={s.name} fill sizes="(max-width:900px) 90vw, 45vw" style={{ objectFit: "cover" }} /></Reveal>
        </div>
      </section>

      {slug === "corporate-gifting" && (<>
        <section className="sec ink-s"><div className="wrap">
          <Reveal className="sh"><span className="eyebrow">Categories</span><h2 className="h2"><Kinetic text="Categorised *systematically,* customised personally." /></h2></Reveal>
          <GiftExplorer />
        </div></section>
        <section className="sec paper"><div className="wrap">
          <Reveal className="sh"><span className="eyebrow dk">What sets us apart</span><h2 className="h2"><Kinetic text="Six reasons teams *gift with us.*" /></h2></Reveal>
          <div className="usp">{USP.map((u, i) => <Reveal key={u.t} delay={(i % 3) * 90} className="usp-i"><span className="n">{String(i + 1).padStart(2, "0")}</span><h3>{u.t}</h3><p>{u.d}</p></Reveal>)}</div>
        </div></section>
      </>)}

      {slug === "hospitality" && (
        <section className="sec ink-s"><div className="wrap">
          <Reveal className="sh"><span className="eyebrow">Facilities</span><h2 className="h2"><Kinetic text="The feel of home, *with a business edge.*" /></h2><p className="lead">Service apartments let business personnel experience the warmth and luxury of a second home rather than a cool hotel or guest house.</p></Reveal>
          <ul className="amen big-a">{SERVICED.map(([t, ic]) => <li key={t}><Ico name={ic} size={22} />{t}</li>)}</ul>
          <div className="tri">{["/img/b/1.jpg", "/img/b/2.jpg", "/img/b/3.jpg"].map((m) => <div key={m}><Image src={m} alt="Service apartment interior" fill sizes="(max-width:800px) 90vw, 33vw" style={{ objectFit: "cover" }} /></div>)}</div>
        </div></section>
      )}

      {slug === "business-opportunities" && (
        <section className="sec ink-s"><div className="wrap">
          <Reveal className="sh"><span className="eyebrow">The K Brands</span><h2 className="h2"><Kinetic text="A *plethora* of brands to explore." /></h2></Reveal>
          <BrandWall />
        </div></section>
      )}
      <CtaBand />
    </main>
  );
}
