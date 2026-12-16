import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Ico from "@/components/Ico";
import { ListingCard } from "@/components/Interactive";
import { CtaBand } from "@/components/Sections";
import { SITE, aed, rateTxt, waFor } from "@/lib/data";
import { LISTINGS } from "@/lib/listings";

export function generateStaticParams() { return LISTINGS.map((l) => ({ slug: l.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const l = LISTINGS.find((x) => x.slug === slug);
  return l ? { title: `${l.title} | RedRock Real Estate`, description: `${l.title}. ${aed(l.sqft)} sqft in ${l.area}.` } : {};
}

export default async function Property({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const l = LISTINGS.find((x) => x.slug === slug);
  if (!l) notFound();
  const rent = l.mode === "rent";
  const more = LISTINGS.filter((x) => x.mode === l.mode && x.ref !== l.ref && (x.area.split(",")[0] === l.area.split(",")[0])).slice(0, 3);
  const rest = more.length ? more : LISTINGS.filter((x) => x.mode === l.mode && x.ref !== l.ref).slice(0, 3);
  const specs: [string, string][] = [
    ["Reference", l.ref], ["Type", l.type], ["Size", `${aed(l.sqft)} sqft`], ["Rate", `AED ${rateTxt(l)} / sqft${rent ? " / year" : ""}`],
    [rent ? "Annual rent" : "Asking price", l.total ? `AED ${aed(l.total)}` : "On request"],
    ...(l.deposit ? [["Security deposit", /\d/.test(l.deposit) ? `AED ${l.deposit}` : l.deposit] as [string, string]] : []),
    ...(l.cheques ? [["Payment", `${l.cheques} cheques`] as [string, string]] : []),
    ...(l.dld ? [["DLD permit", "154046"] as [string, string]] : []),
  ];
  return (
    <>
      <section className="pd-top">
        <div className="wrap">
          <nav className="crumb mono"><Link href="/properties">Properties</Link> / <span>{l.ref}</span></nav>
          <div className="pd-g">
            <div className="pd-img">
              <Image src={l.img} alt={l.title} fill priority sizes="(max-width:980px) 100vw, 660px" />
              <span className={`lc-tag ${l.mode}`}>{rent ? "For rent" : "For sale"}</span>
            </div>
            <div className="pd-info">
              <p className="mono eyebrow lt">{l.type} / {l.area}</p>
              <h1>{l.title}</h1>
              <div className="pd-price"><small>{rent ? "ANNUAL RENT" : "ASKING PRICE"}</small><b><i>AED</i> {l.total ? aed(l.total) : rateTxt(l)}</b><span>AED {rateTxt(l)} / sqft{rent ? " / year" : ""} · {aed(l.sqft)} sqft</span></div>
              <div className="pd-cta">
                <a className="btn btn-r" href={`tel:${l.tel}`}><Ico name="phone" size={18} /> Call advisor</a>
                <a className="btn btn-gl" href={waFor(l)} target="_blank" rel="noopener"><Ico name="chat" size={18} /> WhatsApp</a>
                <a className="btn btn-gl" href={`mailto:${l.mail}?subject=${encodeURIComponent(l.ref + " " + l.title)}`}><Ico name="mail" size={18} /> Email</a>
              </div>
              {l.illus && <p className="pd-note">Pictures are for illustration purposes only, as noted on the original listing.</p>}
            </div>
          </div>
        </div>
      </section>
      <section className="sec">
        <div className="wrap pd-body">
          <div>
            <h2 className="h3">Specification</h2>
            <dl className="specs">{specs.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
            {l.fees && <p className="pd-fees">{l.fees}.</p>}
          </div>
          <div>
            <h2 className="h3">Features</h2>
            <ul className="feat">{l.features.map((f) => <li key={f}><Ico name="check" size={16} stroke={2.2} />{f}</li>)}</ul>
          </div>
        </div>
      </section>
      <section className="sec alt">
        <div className="wrap">
          <h2 className="h2">Similar listings</h2>
          <div className="lgrid">{rest.map((x) => <div className="lw" key={x.ref}><ListingCard l={x} /></div>)}</div>
          <p className="src">Listing data as published by RedRock Real Estate LLC (RERA ORN {SITE.rera}). <a href={l.url} target="_blank" rel="noopener">View on redrockre.ae</a></p>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
