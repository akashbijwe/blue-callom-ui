import Link from "next/link";
import Ico from "./Ico";
import { Kinetic } from "./Modern";
import { Reveal } from "./Motion";
import { SITE } from "@/lib/data";

export function ContactCTA() {
  return (
    <section className="cta-s"><div className="wrap"><Reveal>
      <h2 className="h2"><Kinetic text="Building your dream, *together.*" /></h2>
      <p className="lead">Tell us about your project and get a free quotation. Our project team will guide you from the first idea to the final walkthrough.</p>
      <div className="cta"><Link className="btn btn-m" href="/contact#quote">Request a free quote <Ico name="arrow" size={18} /></Link><a className="btn btn-g" href={`tel:${SITE.tel}`}><Ico name="phone" size={18} /> {SITE.phone}</a></div>
    </Reveal></div></section>
  );
}
export function PageHero({ eyebrow, title, lead }: { eyebrow: string; title: string; lead?: string }) {
  return <section className="ph"><div className="wrap"><span className="eyebrow">{eyebrow}</span><h1><Kinetic text={title} /></h1>{lead && <p className="lead">{lead}</p>}</div></section>;
}
