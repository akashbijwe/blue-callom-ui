import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Ico from "@/components/Ico";
import { EnquiryForm, Gallery } from "@/components/Interactive";
import { Kinetic } from "@/components/Modern";
import { Reveal } from "@/components/Motion";
import { PROJECTS } from "@/lib/data";

export function generateStaticParams() { return PROJECTS.map((p) => ({ slug: p.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params; const p = PROJECTS.find((x) => x.slug === slug);
  return p ? { title: `${p.name} | MD Aishwaryam`, description: `${p.tag}. ${p.area}.` } : {};
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const p = PROJECTS.find((x) => x.slug === slug); if (!p) notFound();
  const others = PROJECTS.filter((x) => x.slug !== p.slug).slice(0, 3);
  return (
    <main>
      <section className="ph tall"><Image src={p.img} alt={p.name} fill sizes="100vw" priority style={{ objectFit: "cover" }} />
        <div className="wrap"><span className={`pc-s ${p.status === "Ongoing" ? "on" : ""}`}>{p.status} · {p.type}</span><h1><Kinetic text={p.name} /></h1><p className="lead">{p.tag}</p></div>
      </section>
      <section className="sec">
        <div className="wrap det">
          <Reveal>
            <span className="eyebrow dk">About the project</span>
            <h2 className="h2">{p.beds} homes in <em>{p.area.split(",")[0]}</em></h2>
            <p className="lead dk">{p.tag}. At MD Aishwaryam, each project is a testament to our vision of creating luxurious, timeless and future-ready spaces, defined by design excellence and the promise of trust we have built since 1991.</p>
            <ul className="facts dkf"><li><b>{p.beds}</b><span>configuration</span></li><li><b>{p.status}</b><span>status</span></li><li><b>{p.rera ? "RERA" : "Delivered"}</b><span>{p.rera ?? "ready to move in"}</span></li></ul>
            <div className="spec"><span><Ico name="pin" size={18} /> {p.area}</span><span><Ico name="building" size={18} /> {p.fact}</span></div>
          </Reveal>
          <Reveal delay={100}><div className="cbox"><h3>Enquire about {p.name}</h3><EnquiryForm project={p.name} /></div></Reveal>
        </div>
      </section>
      {p.gallery.length > 1 && <section className="sec ivory"><div className="wrap"><Reveal className="head"><span className="eyebrow dk">Gallery</span><h2 className="h2"><Kinetic text="Walk through the *project.*" /></h2><p className="lead dk">Artist’s impressions. Tap any image to enlarge.</p></Reveal><Reveal><Gallery imgs={p.gallery} name={p.name} /></Reveal></div></section>}
      <section className="sec">
        <div className="wrap">
          <Reveal className="head split-h"><div><span className="eyebrow dk">More from MD Aishwaryam</span><h2 className="h2">Other projects</h2></div><Link className="btn btn-ln" href="/projects">All projects <Ico name="arrow" size={18} /></Link></Reveal>
          <div className="pgrid three">{others.map((o) => <Link key={o.slug} href={`/projects/${o.slug}`} className="pc"><Image src={o.img} alt={o.name} fill sizes="(max-width:900px) 92vw, 400px" style={{ objectFit: "cover" }} /><span className={`pc-s ${o.status === "Ongoing" ? "on" : ""}`}>{o.status}</span><div className="pc-b"><small>{o.beds} · {o.area}</small><h3>{o.name}</h3></div></Link>)}</div>
        </div>
      </section>
    </main>
  );
}
