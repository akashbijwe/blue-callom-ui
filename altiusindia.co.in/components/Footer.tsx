import Image from "next/image";
import Link from "next/link";
import Ico from "./Ico";
import { NAV, SITE } from "@/lib/data";

const NAVAX = <a href="https://navax-ai.com/" target="_blank" rel="noopener" style={{ fontWeight: 700, textDecoration: "underline", textUnderlineOffset: 3 }}>Navax AI</a>;

export default function Footer() {
  return (
    <footer className="ftr">
      <div className="wrap">
        <div className="f-top"><h2>Citius. <em>Altius.</em> Fortius.</h2><Link className="btn btn-l" href="/contact#brief">Start a conversation <Ico name="arrow" size={18} /></Link></div>
        <div className="fgrid">
          <div>
            <Image className="flogo" src="/img/logo.png" alt="Altius India, aim higher" width={532} height={540} />
            <p>Altius India Marketing Solutions (AIMS) is a marketing and hospitality company: corporate gifting for employees and service apartments for business travellers.</p>
          </div>
          <div><h4>Explore</h4><Link href="/">Home</Link>{NAV.map(([n, h]) => <Link key={h} href={h}>{n}</Link>)}</div>
          <div>
            <h4>Visit and contact</h4>
            <a href={SITE.map} target="_blank" rel="noopener"><Ico name="pin" size={15} /> {SITE.address.join(", ")}</a>
            <a href={`tel:${SITE.tel}`}><Ico name="phone" size={15} /> {SITE.phone}</a>
            <a href={`mailto:${SITE.email}`}><Ico name="mail" size={15} /> {SITE.email}</a>
          </div>
        </div>
      </div>
      <div className="wrap fbot"><span>© {new Date().getFullYear()} Altius India Marketing Solutions · Demo redesign by {NAVAX}</span></div>
    </footer>
  );
}
