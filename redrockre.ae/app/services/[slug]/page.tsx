import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Ico from "@/components/Ico";
import { CtaBand, PageHead } from "@/components/Sections";
import { SERVICES } from "@/lib/data";

export function generateStaticParams() { return SERVICES.map((s) => ({ slug: s.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const s = SERVICES.find((x) => x.slug === slug);
  return s ? { title: `${s.name} | RedRock Real Estate`, description: s.short } : {};
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = SERVICES.find((x) => x.slug === slug);
  if (!s) notFound();
  const others = SERVICES.filter((x) => x.slug !== s.slug && (s.group === "project" ? x.group === "project" : x.group !== "project"));
  return (
    <>
      <PageHead kicker={s.group === "project" ? "Project evaluation" : s.group === "head" ? "For landlords" : "Property services"} title={s.name}>
        <p>{s.intro ?? s.short}</p>
      </PageHead>
      <section className="sec">
        <div className="wrap sv-g">
          <div>
            <h2 className="h3">{s.pointsTitle}</h2>
            <ul className="feat two-c">{s.points.map((p) => <li key={p}><Ico name="check" size={16} stroke={2.2} />{p}</li>)}</ul>
            {s.extra?.map((x) => (
              <div className="xtra" key={x.title}>
                <h3>{x.title}</h3>
                {x.body && <p>{x.body}</p>}
                {x.items.length > 0 && <ul>{x.items.map((i) => <li key={i}>{i}</li>)}</ul>}
              </div>
            ))}
          </div>
          <aside className="sv-side">
            <h4>Other services</h4>
            {others.map((o) => <Link key={o.slug} href={`/services/${o.slug}`}><span>{o.name}</span><Ico name="arrow" size={16} /></Link>)}
          </aside>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
