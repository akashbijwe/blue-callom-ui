import Image from "next/image";
import Link from "next/link";
import Ico from "./Ico";
import { NAV, SERVICES, SITE } from "@/lib/data";

const NAVAX = <a href="https://navax-ai.com/" target="_blank" rel="noopener" style={{ fontWeight: 700, textDecoration: "underline", textUnderlineOffset: 3 }}>Navax AI</a>;

export default function Footer() {
  return (
    <footer className="ftr">
      <div className="wrap fgrid">
        <div>
          <span className="flogo"><Image src="/img/logo.png" alt="Primex 247" width={800} height={380} /></span>
          <p>Primex Technical Services LLC: residential and commercial turnkey renovation, fit-out, pools and landscaping across Dubai, Sharjah and Abu Dhabi.</p>
        </div>
        <div><h4>Navigation</h4><Link href="/">Home</Link>{NAV.map(([n, h]) => <Link key={h} href={h}>{n}</Link>)}</div>
        <div><h4>Services</h4>{SERVICES.map((s) => <Link key={s.id} href={`/services#${s.id}`}>{s.name}</Link>)}</div>
        <div>
          <h4>Contact</h4>
          <a href={`tel:${SITE.tel}`}><Ico name="phone" size={15} /> {SITE.phone}</a>
          <a href={`mailto:${SITE.email}`}><Ico name="mail" size={15} /> {SITE.email}</a>
          <a href={SITE.map} target="_blank" rel="noopener"><Ico name="pin" size={15} /> {SITE.address}</a>
          <p><Ico name="clock" size={15} /> {SITE.hours}</p>
        </div>
      </div>
      <div className="wrap fbot"><span>© {new Date().getFullYear()} Primex Technical Services LLC · Demo redesign by {NAVAX}</span></div>
    </footer>
  );
}
