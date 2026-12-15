import Link from "next/link";
import Ico from "./Ico";
import { Kinetic } from "./Modern";
import { Reveal } from "./Motion";
import { SITE } from "@/lib/data";

export function ContactCTA() {
  return (
    <section className="cta-s">
      <div className="wrap"><Reveal>
        <h2 className="h2"><Kinetic text="Get moving with *Shah Movers.*" /></h2>
        <p className="lead">Tell us about your move. We work 24 hours a day, 7 days a week.</p>
        <div className="cta"><Link className="btn btn-w" href="/contact#plan">Get a free quote <Ico name="arrow" size={18} /></Link><a className="btn btn-g" href={`tel:${SITE.telOffice}`}><Ico name="phone" size={18} /> {SITE.office}</a></div>
      </Reveal></div>
    </section>
  );
}
export function PageHero({ eyebrow, title, lead }: { eyebrow: string; title: string; lead?: string }) {
  return (
    <section className="ph"><div className="wrap"><span className="eyebrow">{eyebrow}</span><h1><Kinetic text={title} /></h1>{lead && <p className="lead">{lead}</p>}</div><svg className="ph-w" viewBox="0 0 1440 60" preserveAspectRatio="none" aria-hidden="true"><path d="M0 30 C240 70 480 -10 720 30 S1200 70 1440 30 V60 H0z" fill="#fff" /></svg></section>
  );
}
