import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Ico from "@/components/Ico";
import { Reveal } from "@/components/Motion";
import { ContactCTA, PageHero } from "@/components/Sections";
import { SERVICES, SITE } from "@/lib/data";

export function generateStaticParams() { return SERVICES.map((s) => ({ slug: s.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params; const s = SERVICES.find((x) => x.slug === slug);
  return s ? { title: `${s.name} | Verden Logistics`, description: s.lead } : {};
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const i = SERVICES.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const s = SERVICES[i]; const next = SERVICES[(i + 1) % SERVICES.length];
  return (
    <main>
      <PageHero eyebrow={`Service 0${i + 1}`} title={s.name} lead={s.lead} img={s.img} />
      <section className="sec">
        <div className="wrap det">
          <div>
            <Reveal>{s.body.map((p) => <p className="lead dk" key={p}>{p}</p>)}</Reveal>
            <div className="pts">
              {s.points.map(([t, d], n) => (
                <Reveal key={t} delay={n * 70}><div className="pt"><span><Ico name={s.icon} size={22} /></span><h3>{t}</h3><p>{d}</p></div></Reveal>
              ))}
            </div>
            <Link className="btn btn-d" href={`/services/${next.slug}`}>Next: {next.name} <Ico name="arrow" size={18} /></Link>
          </div>
          <aside>
            <div className="aq">
              <h3>Get a quote for {s.name}</h3>
              <p>Tell us what you’re moving and where.</p>
              <Link className="btn btn-t" href="/contact#quote">Request a quote <Ico name="arrow" size={18} /></Link>
              <a className="aq-l" href={`tel:${SITE.tel1}`}><Ico name="phone" size={16} /> {SITE.phone1}</a>
              <a className="aq-l" href={`mailto:${SITE.email}`}><Ico name="mail" size={16} /> {SITE.email}</a>
            </div>
            <nav className="os"><h4>Other services</h4>{SERVICES.filter((x) => x.slug !== s.slug).map((x) => <Link key={x.slug} href={`/services/${x.slug}`}><Ico name={x.icon} size={16} /> {x.name}</Link>)}</nav>
          </aside>
        </div>
      </section>
      <ContactCTA />
    </main>
  );
}
