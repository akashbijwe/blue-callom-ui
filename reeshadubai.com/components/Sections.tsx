import Link from "next/link";
import Ico from "./Ico";
import { Kinetic } from "./Modern";
import { Reveal } from "./Motion";
import { SITE } from "@/lib/data";

export function ContactCTA() {
  return (
    <section className="cta-s"><div className="wrap"><Reveal>
      <h2 className="h2"><Kinetic text="Global food trade, *built on trust.*" /></h2>
      <p className="lead">From sourcing the finest ingredients to delivering them worldwide, Reesha Dubai is your trusted partner in import and export excellence.</p>
      <div className="cta"><Link className="btn btn-g" href="/contact#enquire">Enquire now <Ico name="arrow" size={18} /></Link><a className="btn btn-w" href={`tel:${SITE.tel}`}><Ico name="phone" size={18} /> {SITE.phone}</a></div>
    </Reveal></div></section>
  );
}
export function PageHero({ eyebrow, title, lead }: { eyebrow: string; title: string; lead?: string }) {
  return <section className="ph"><div className="wrap"><span className="eyebrow">{eyebrow}</span><h1><Kinetic text={title} /></h1>{lead && <p className="lead">{lead}</p>}</div></section>;
}
