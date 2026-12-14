import Link from "next/link";
import Ico from "./Ico";
import { Kinetic } from "./Modern";
import { Reveal } from "./Motion";
import { SITE } from "@/lib/data";

export function ContactCTA() {
  return (
    <section className="cta-s">
      <div className="wrap">
        <Reveal>
          <h2 className="h2"><Kinetic text="Ready to move? *Let’s talk.*" /></h2>
          <p className="lead">Tell us what you’re shipping and where. We’ll take it from there.</p>
          <div className="cta">
            <Link className="btn btn-t" href="/contact#quote">Get a quote <Ico name="arrow" size={18} /></Link>
            <a className="btn btn-g" href={`tel:${SITE.tel1}`}><Ico name="phone" size={18} /> {SITE.phone1}</a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function PageHero({ eyebrow, title, lead, img }: { eyebrow: string; title: string; lead?: string; img?: string }) {
  return (
    <section className="ph" style={img ? { backgroundImage: `linear-gradient(100deg,rgba(5,13,24,.94) 25%,rgba(5,13,24,.55)),url(${img})` } : undefined}>
      <div className="wrap">
        <span className="eyebrow">{eyebrow}</span>
        <h1><Kinetic text={title} /></h1>
        {lead && <p className="lead">{lead}</p>}
      </div>
    </section>
  );
}
