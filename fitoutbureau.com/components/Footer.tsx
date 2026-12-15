import Link from "next/link";
import Ico from "./Ico";
import { NAV, SERVICES, SITE } from "@/lib/data";

const NAVAX = <a href="https://navax-ai.com/" target="_blank" rel="noopener" style={{ fontWeight: 700, textDecoration: "underline", textUnderlineOffset: 3 }}>Navax AI</a>;

export default function Footer() {
  return (
    <footer className="ftr">
      <div className="wrap">
        <div className="f-top">
          <h2>Let&rsquo;s build the<br />space you&rsquo;ve <em>drawn.</em></h2>
          <div>
            <p>Get in touch to discuss over coffee. A free consultation, then design, approvals and build under one roof.</p>
            <Link className="btn btn-w" href="/contact#enquire">Free consultation <Ico name="arrow" size={18} /></Link>
          </div>
        </div>
        <div className="fgrid">
          <div>
            <h4 className="mono">Fitout Bureau Interiors</h4>
            <p>Architectural and interior design, fit-out, joinery, MEP, authority approvals and bespoke furniture, from Al Quoz, Dubai.</p>
            <div className="soc">{Object.entries(SITE.social).map(([k, v]) => <a key={k} href={v} target="_blank" rel="noopener">{k}</a>)}</div>
          </div>
          <div><h4 className="mono">Explore</h4><Link href="/">Home</Link>{NAV.map(([n, h]) => <Link key={h} href={h}>{n}</Link>)}</div>
          <div><h4 className="mono">Services</h4>{SERVICES.slice(0, 7).map((s) => <Link key={s.slug} href={`/services/${s.slug}`}>{s.t}</Link>)}<Link href="/services">All services</Link></div>
          <div>
            <h4 className="mono">Studio</h4>
            <a href={SITE.map} target="_blank" rel="noopener"><Ico name="pin" size={15} /> {SITE.address.join(", ")}</a>
            <a href={`tel:${SITE.tel}`}><Ico name="phone" size={15} /> {SITE.phone}</a>
            <a href={`tel:${SITE.tel2}`}><Ico name="phone" size={15} /> {SITE.phone2}</a>
            <a href={`mailto:${SITE.email}`}><Ico name="mail" size={15} /> {SITE.email}</a>
          </div>
        </div>
      </div>
      <div className="wrap fbot"><span>© {new Date().getFullYear()} Fitout Bureau Interiors · Demo redesign by {NAVAX}</span></div>
    </footer>
  );
}
