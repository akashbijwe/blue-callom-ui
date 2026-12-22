import Image from "next/image";
import Link from "next/link";
import { SERVICES, SITE } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="foot">
      <div className="container">
        <div className="foot__grid">
          <div>
            <span className="foot__logo"><Image src="/img/logo.png" alt="Shah Movers" width={522} height={120} /></span>
            {Object.entries(SITE.social).map(([k, v]) => <a key={k} href={v} target="_blank" rel="noopener">{k}</a>)}
          </div>
          <div><h4>Services</h4>{SERVICES.map((s) => <Link key={s.slug} href={`/services/${s.slug}`}>{s.name}</Link>)}</div>
          <div><h4>Company</h4><Link href="/materials">Buy materials</Link><Link href="/about">About us</Link><Link href="/contact">Contact</Link></div>
          <div>
            <h4>Contact</h4>
            <a href={`tel:${SITE.telOffice}`}>{SITE.office}</a>
            <a href={`tel:${SITE.tel1}`}>{SITE.mob1}</a>
            <a href={`tel:${SITE.tel2}`}>{SITE.mob2}</a>
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
          </div>
        </div>
        <div className="foot__bot">
          <span>© {new Date().getFullYear()} Shah Movers</span>
          <span>Demo redesign by <a href="https://navax-ai.com/" target="_blank" rel="noopener">Navax AI</a></span>
        </div>
      </div>
    </footer>
  );
}
