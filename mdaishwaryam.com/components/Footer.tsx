import Image from "next/image";
import Link from "next/link";
import Ico from "./Ico";
import { NAV, PROJECTS, SITE } from "@/lib/data";

const NAVAX = <a href="https://navax-ai.com/" target="_blank" rel="noopener" style={{ fontWeight: 700, textDecoration: "underline", textUnderlineOffset: 3 }}>Navax AI</a>;

export default function Footer() {
  return (
    <footer className="ftr">
      <div className="wrap">
        <div className="f-top"><h2>Build. Live. <em>Beautifully.</em></h2><Link className="btn btn-m" href="/contact#enquire">Book a site visit <Ico name="arrow" size={18} /></Link></div>
        <div className="fgrid">
          <div>
            <Image className="flogo" src="/img/logo-d.png" alt="MD Group" width={564} height={459} />
            <p>Since {SITE.since}, one of Pune’s most respected real estate developers: luxury residences, commercial spaces and lifestyle amenities.</p>
            <div className="soc">{Object.entries(SITE.social).map(([k, v]) => <a key={k} href={v} target="_blank" rel="noopener">{k}</a>)}</div>
          </div>
          <div><h4>Explore</h4><Link href="/">Home</Link>{NAV.map(([n, h]) => <Link key={h} href={h}>{n}</Link>)}</div>
          <div><h4>Projects</h4>{PROJECTS.map((p) => <Link key={p.slug} href={`/projects/${p.slug}`}>{p.name}</Link>)}</div>
          <div>
            <h4>Visit & contact</h4>
            <a href={SITE.map} target="_blank" rel="noopener"><Ico name="pin" size={15} /> {SITE.address.slice(1).join(", ")}</a>
            <a href={`tel:${SITE.tel}`}><Ico name="phone" size={15} /> {SITE.phone}</a>
            <a href={`mailto:${SITE.email}`}><Ico name="mail" size={15} /> {SITE.email}</a>
            <p><Ico name="clock" size={15} /> {SITE.hours}</p>
          </div>
        </div>
      </div>
      <div className="wrap fbot"><span>© {new Date().getFullYear()} MD Aishwaryam · Demo redesign by {NAVAX}</span></div>
    </footer>
  );
}
