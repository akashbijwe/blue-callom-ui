import Link from "next/link";
import { notFound } from "next/navigation";
import Pic from "@/components/Pic";
import { PickupForm } from "@/components/Forms";
import { SERVICES, WHATSAPP } from "@/lib/data";

export function generateStaticParams() { return SERVICES.map((s) => ({ slug: s.slug })); }

export async function generateMetadata({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const s = SERVICES.find((x) => x.slug === slug);
  return { title: s ? `${s.name} | Tumbledry` : "Tumbledry" };
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const s = SERVICES.find((x) => x.slug === slug);
  if (!s) notFound();
  const others = SERVICES.filter((x) => x.slug !== s.slug);
  return (
    <main>
      <section className="page-h">
        <div className="wrap hgrid">
          <div>
            <span className="eyebrow">Welcome to Tumbledry · 1600+ stores · 650+ cities</span>
            <h1>{s.headline}</h1>
            <p className="lead">{s.blurb}</p>
            <div className="cta"><a className="btn btn-orange" href={WHATSAPP} target="_blank" rel="noreferrer">Chat on WhatsApp</a><Link className="btn btn-ghost" href="#book">Schedule free pickup</Link></div>
          </div>
          <Pic src={s.img} alt={s.name} ratio="4/3" cls="round" priority />
        </div>
      </section>

      <section className="sec">
        <div className="wrap hgrid">
          <div>
            <h2>The Tumbledry difference</h2>
            <ul className="checks">{s.features.map((f) => <li key={f}>{f}</li>)}</ul>
          </div>
          <div className="card extras"><h3>{s.extras.title}</h3><ul className="pills">{s.extras.items.map((i) => <li key={i}>{i}</li>)}</ul></div>
        </div>
      </section>

      <section className="sec alt"><div className="wrap">
        <div className="more-grid">{s.more.map((m) => <div key={m.title} className="card"><h3>{m.title}</h3><p>{m.text}</p></div>)}</div>
      </div></section>

      <section className="sec" id="book"><div className="wrap hgrid">
        <div><span className="eyebrow dark">Feel the difference, yourself</span><h2>Flat 20% off on your 1st order</h2><p className="lead dark">Free pickup and delivery. Tell us where to come and we will take care of the rest.</p>
          <div className="chips">{others.map((o) => <Link key={o.slug} className="chip" href={`/services/${o.slug}`}>{o.name}</Link>)}</div></div>
        <PickupForm />
      </div></section>
    </main>
  );
}
