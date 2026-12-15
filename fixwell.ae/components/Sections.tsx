import Link from "next/link";
import Ico from "./Ico";
import { Kinetic } from "./Modern";
import { Reveal } from "./Motion";
import { SITE } from "@/lib/data";

export function ContactCTA() {
  return (
    <section className="cta-s"><div className="wrap"><Reveal>
      <h2 className="h2"><Kinetic text="Your home maintenance company is *just a call away.*" /></h2>
      <p className="lead">Call us, message us on WhatsApp or fill in the form. Your initial consultation is free.</p>
      <div className="cta"><a className="btn btn-m" href={`tel:${SITE.tel}`}><Ico name="phone" size={18} /> Call {SITE.phone}</a><a className="btn btn-g" href={SITE.wa} target="_blank" rel="noopener">WhatsApp us</a></div>
    </Reveal></div></section>
  );
}
export function PageHero({ eyebrow, title, lead }: { eyebrow: string; title: string; lead?: string }) {
  return <section className="ph"><div className="wrap"><span className="eyebrow">{eyebrow}</span><h1><Kinetic text={title} /></h1>{lead && <p className="lead">{lead}</p>}</div></section>;
}
