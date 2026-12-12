import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { CONTACT, SERVICES } from "@/lib/data";

export function generateStaticParams() { return SERVICES.map((s) => ({ slug: s.slug })); }

export async function generateMetadata(props: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const s = SERVICES.find((x) => x.slug === slug);
  return { title: s ? `${s.name} | UClean` : "UClean" };
}

export default async function ServicePage(props: PageProps<"/services/[slug]">) {
  const { slug } = await props.params;
  const s = SERVICES.find((x) => x.slug === slug);
  if (!s) notFound();
  const others = SERVICES.filter((x) => x.slug !== s.slug).slice(0, 3);
  return (
    <>
      <section className="phero"><div className="wrap split">
        <div className="fade">
          <div className="crumb"><Link href="/services">Services</Link> / {s.name}</div>
          <h1 style={{ fontSize: "clamp(2.2rem,4.4vw,3.6rem)" }}>{s.name}</h1>
          <p className="lead" style={{ margin: "18px 0 8px" }}>{s.intro}</p>
          <div className="promise">{["Affordable rates", "Skin friendly", "UV-safe air drying", "Less & fresh water"].map((p) => <span key={p}>{p}</span>)}</div>
          <div className="cta-row" style={{ marginTop: 28 }}>
            <a href={CONTACT.whatsapp} target="_blank" rel="noopener" className="btn btn-primary">Book now</a>
            <Link href="/pricing" className="btn btn-ghost">View pricing</Link>
          </div>
        </div>
        <div className="rimg"><Image src={s.img} alt={s.name} width={570} height={330} priority /></div>
      </div></section>

      <section className="sec">
        <div className="wrap">
          <div className="head"><span className="eyebrow">Our process</span><h2>Every garment gets the full treatment</h2><p className="lead">A comprehensive multi-stage process to deliver sparkling, fresh results — every time.</p></div>
          <div className="steps">{s.steps.map((st, i) => <div key={st.t} className="step"><div className="n">{i + 1}</div><h3 style={{ fontSize: "1.05rem" }}>{st.t}</h3><p>{st.d}</p></div>)}</div>
          <p style={{ marginTop: 36, fontWeight: 700, color: "var(--g700)" }}>Trust us for keeping your clothes ‘AS GOOD AS NEW’!</p>
        </div>
      </section>

      <section className="sec soft"><div className="wrap">
        <div className="head"><h2>More services</h2></div>
        <div className="grid g3">{others.map((o) => (
          <Link key={o.slug} href={`/services/${o.slug}`} className="scard"><div className="ph"><Image src={o.img} alt={o.name} width={570} height={330} /></div><div className="body"><h3>{o.name}</h3><p>{o.tag}</p><span className="more">Learn more →</span></div></Link>
        ))}</div>
      </div></section>
    </>
  );
}
