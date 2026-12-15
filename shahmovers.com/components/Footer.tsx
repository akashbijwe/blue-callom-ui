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
          <span className="flogo"><Image src="/img/logo.png" alt="Shah Movers" width={522} height={120} /></span>
          <p>Moving and packaging services for residential and commercial units all over the UAE. Easy, stress-free and hassle-free.</p>
          <div className="soc">{Object.entries(SITE.social).map(([k, v]) => <a key={k} href={v} target="_blank" rel="noopener">{k}</a>)}</div>
        </div>
        <div><h4>Services</h4>{SERVICES.map((s) => <Link key={s.slug} href={`/services/${s.slug}`}>{s.name}</Link>)}</div>
        <div><h4>Company</h4><Link href="/materials">Buy materials</Link><Link href="/about">About us</Link><Link href="/contact">Contact</Link></div>
        <div>
          <h4>Contact</h4>
          <a href={`tel:${SITE.telOffice}`}><Ico name="phone" size={15} /> {SITE.office}</a>
          <a href={`tel:${SITE.tel1}`}><Ico name="phone" size={15} /> {SITE.mob1}</a>
          <a href={`tel:${SITE.tel2}`}><Ico name="phone" size={15} /> {SITE.mob2}</a>
          <a href={`mailto:${SITE.email}`}><Ico name="mail" size={15} /> {SITE.email}</a>
          <a href={SITE.map} target="_blank" rel="noopener"><Ico name="pin" size={15} /> {SITE.address}</a>
        </div>
      </div>
      <div className="wrap fbot"><span>© {new Date().getFullYear()} Shah Movers · Demo redesign by {NAVAX}</span></div>
    </footer>
  );
}
