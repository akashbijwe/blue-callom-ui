import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Ico from "@/components/Ico";
import { Reveal } from "@/components/Motion";
import { ContactCTA, PageHero } from "@/components/Sections";
import { PRODUCTS } from "@/lib/data";

export const metadata: Metadata = { title: "Products | Reesha General Trading", description: "Whole wheat flour, rice, grains, spices, milk powder, canned foods and edible oil from Reesha General Trading, Dubai." };

export default function Products() {
  return (
    <main>
      <PageHero eyebrow="Our products range" title="Products *we offer.*" lead="Quality drives every product we provide. Seven categories, sourced globally and supplied in bulk." />
      <section className="sec"><div className="wrap prows">
        {PRODUCTS.map((p, i) => (
          <Reveal key={p.id}><div id={p.id} className={`prow ${i % 2 ? "alt" : ""}`}>
            <div className="prow-v">{p.photo ? <Image src={p.photo} alt={p.name} fill sizes="(max-width:900px) 92vw, 480px" style={{ objectFit: "cover" }} /> : <span><Image src={p.icon} alt={p.name} width={220} height={220} /></span>}<Image className="prow-i" src={p.icon} alt="" width={88} height={88} /></div>
            <div className="prow-b"><small>0{i + 1}</small><h2>{p.name}</h2><p>{p.lead}</p><ul>{p.tags.map((t) => <li key={t}>{t}</li>)}</ul><Link className="btn btn-m sm" href="/contact#enquire">Enquire about {p.name.toLowerCase()} <Ico name="arrow" size={16} /></Link></div>
          </div></Reveal>
        ))}
      </div></section>
      <ContactCTA />
    </main>
  );
}
