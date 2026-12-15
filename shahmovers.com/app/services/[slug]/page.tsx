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
  return s ? { title: `${s.name} | Shah Movers`, description: s.lead } : {};
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const i = SERVICES.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const s = SERVICES[i]; const next = SERVICES[(i + 1) % SERVICES.length];
  return (
    <main>
      <PageHero eyebrow={`Service 0${i + 1}`} title={s.name} lead={s.lead} />
      <section className="sec">
        <div className="wrap det">
          <div>
            <Reveal>{s.body.map((p) => <p className="lead dk" key={p}>{p}</p>)}</Reveal>
            {s.list && <Reveal><ul className="chips">{s.list.map((l) => <li key={l}><Ico name="check" size={16} stroke={2.4} /> {l}</li>)}</ul></Reveal>}
            <h3 className="why-h">Why choose us</h3>
            <div className="pts">{s.why.map((w, n) => <Reveal key={w} delay={n * 60}><div className="pt"><span><Ico name={s.icon} size={20} /></span><p>{w}</p></div></Reveal>)}</div>
            <Link className="btn btn-b" href={`/services/${next.slug}`}>Next: {next.name} <Ico name="arrow" size={18} /></Link>
          </div>
          <aside>
            <div className="aq"><h3>Get a free quote</h3><p>Tell us about your move.</p><Link className="btn btn-w" href="/contact#plan">Plan my move <Ico name="arrow" size={18} /></Link><a className="aq-l" href={`tel:${SITE.telOffice}`}><Ico name="phone" size={16} /> {SITE.office}</a><a className="aq-l" href={`mailto:${SITE.email}`}><Ico name="mail" size={16} /> {SITE.email}</a></div>
            <nav className="os"><h4>Other services</h4>{SERVICES.filter((x) => x.slug !== s.slug).map((x) => <Link key={x.slug} href={`/services/${x.slug}`}><Ico name={x.icon} size={16} /> {x.name}</Link>)}</nav>
          </aside>
        </div>
      </section>
      <ContactCTA />
    </main>
  );
}
