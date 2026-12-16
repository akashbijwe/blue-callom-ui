import Image from "next/image";
import Link from "next/link";
import Ico from "./Ico";
import { AREAS, NAV, SERVICES, SITE, waLink } from "@/lib/data";

const NAVAX = <a href="https://navax-ai.com/" target="_blank" rel="noopener" style={{ fontWeight: 700, textDecoration: "underline", textUnderlineOffset: 3 }}>Navax AI</a>;

export default function Footer() {
  return (
    <footer className="ftr">
      <div className="ruler on-dark" aria-hidden="true" />
      <div className="wrap fgrid">
        <div>
          <span className="flogo"><Image src="/img/logo.png" alt="HMSD Handyman Services Dubai" width={286} height={106} /></span>
          <p>Fast, reliable help for small home repairs and installations in apartments, villas and offices across Dubai. Book in minutes, pay after completion.</p>
          <a className="btn btn-o sm" href={waLink("Hi HMSD, I need a handyman quote.")} target="_blank" rel="noopener">Chat on WhatsApp</a>
        </div>
        <div><h4>Navigate</h4><Link href="/">Home</Link>{NAV.map(([n, h]) => <Link key={h} href={h}>{n}</Link>)}</div>
        <div><h4>Services</h4>{SERVICES.slice(0, 8).map((s) => <Link key={s.slug} href={`/services/${s.slug}`}>{s.name}</Link>)}</div>
        <div>
          <h4>Contact</h4>
          <a href={`tel:${SITE.tel}`}><Ico name="phone" size={15} /> {SITE.phone}</a>
          <a href={waLink("Hi HMSD, I need a handyman quote.")} target="_blank" rel="noopener"><Ico name="chat" size={15} /> WhatsApp, 24/7</a>
          <p><Ico name="clock" size={15} /> {SITE.hours}</p>
          <p><Ico name="pin" size={15} /> {AREAS.join(", ")} and across Dubai</p>
        </div>
      </div>
      <div className="wrap fbot"><span>© {new Date().getFullYear()} HMSD Handyman Services Dubai · Demo redesign by {NAVAX}</span></div>
    </footer>
  );
}
