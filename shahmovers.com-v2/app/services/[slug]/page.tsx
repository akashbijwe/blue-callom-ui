import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Close, PageHead } from "@/components/Sections";
import { SERVICES, SITE } from "@/lib/data";

export function generateStaticParams() { return SERVICES.map((s) => ({ slug: s.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const s = SERVICES.find((x) => x.slug === slug);
  return s ? { title: `${s.name} | Shah Movers`, description: s.lead } : {};
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const i = SERVICES.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const s = SERVICES[i];
  return (
    <main id="main">
      <PageHead title={s.name} lead={s.lead} />
      <section className="section">
        <div className="container det">
          <div className="det__main">
            {s.body.map((p) => <p className="lead" key={p}>{p}</p>)}
            
          </div>
          <aside className="det__aside">
            <div className="plate plate--ink stack">
              <h3>Get a free quote</h3>
              <Link className="btn btn--primary" href="/contact#plan">Plan my move</Link>
              <a className="link" href={`tel:${SITE.telOffice}`}>{SITE.office}</a>
            </div>
          </aside>
        </div>
        <div className="container det__why" style={{ marginTop: "var(--section-gap-l)" }}>
          {s.list ? <ul className="chips">{s.list.map((l) => <li key={l}>{l}</li>)}</ul> : <span />}
          <div>
            <h2>Why choose us</h2>
            <ul className="rows rows--one">{s.why.map((w) => <li key={w}><p>{w}</p></li>)}</ul>
          </div>
        </div>
      </section>
      <section className="section band-ink">
        <div className="container">
          <div className="sec-head"><h2>Other services</h2></div>
          <ul className="cat cat--ink">
            {SERVICES.filter((x) => x.slug !== s.slug).map((x) => <li key={x.slug}><Link href={`/services/${x.slug}`}><h3>{x.name}</h3><span className="go">See the service</span></Link></li>)}
          </ul>
        </div>
      </section>
      <Close />
    </main>
  );
}
