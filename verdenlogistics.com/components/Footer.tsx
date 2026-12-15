import Image from "next/image";
import Link from "next/link";
import Ico from "./Ico";
import { SERVICES, SITE } from "@/lib/data";

const NAVAX = <a href="https://navax-ai.com/" target="_blank" rel="noopener" style={{ fontWeight: 700, textDecoration: "underline", textUnderlineOffset: 3 }}>Navax AI</a>;

export default function Footer() {
  return (
    <footer className="ftr">
      <div className="wrap fgrid">
        <div>
          <Image src="/img/logo.png" alt="Verden Logistics" width={872} height={276} className="flogo" />
          <p>Connecting Dubai with the world: automotive shipping, freight forwarding, project cargo and the paperwork around them.</p>
          <div className="soc">{Object.entries(SITE.social).map(([k, v]) => <a key={k} href={v} target="_blank" rel="noopener">{k}</a>)}</div>
        </div>
        <div><h4>Services</h4>{SERVICES.map((s) => <Link key={s.slug} href={`/services/${s.slug}`}>{s.name}</Link>)}</div>
        <div><h4>Company</h4><Link href="/about">About us</Link><Link href="/regions">Regions</Link><Link href="/contact">Contact</Link><a href={SITE.blog} target="_blank" rel="noopener">Blog</a></div>
        <div>
          <h4>Contact</h4>
          <a href={`tel:${SITE.tel1}`}><Ico name="phone" size={15} /> {SITE.phone1}</a>
          <a href={`tel:${SITE.tel2}`}><Ico name="phone" size={15} /> {SITE.phone2}</a>
          <a href={`mailto:${SITE.email}`}><Ico name="mail" size={15} /> {SITE.email}</a>
          <a href={SITE.map} target="_blank" rel="noopener"><Ico name="pin" size={15} /> {SITE.address}</a>
        </div>
      </div>
      <div className="wrap fbot"><span>© {new Date().getFullYear()} Verden Logistics LLC · Demo redesign by {NAVAX}</span></div>
    </footer>
  );
}
