import Image from "next/image";
import Link from "next/link";
import Ico from "./Ico";
import { COLOURS, NAV, SERVICES, SITE, wa } from "@/lib/data";

const NAVAX = <a href="https://navax-ai.com/" target="_blank" rel="noopener" style={{ fontWeight: 700, textDecoration: "underline", textUnderlineOffset: 3 }}>Navax AI</a>;

export default function Footer() {
  return (
    <footer className="ftr">
      <div className="chipbar" aria-hidden="true">{COLOURS.map((c) => <i key={c.name} style={{ background: c.hex }} />)}</div>
      <div className="wrap">
        <div className="f-top"><h2>Ready for a <em>fresh coat?</em></h2><div className="cta"><Link className="btn btn-g" href="/contact#quote">Get a free quote <Ico name="arrow" size={18} /></Link><a className="btn btn-gh" href={wa("Hello, I'd like a free painting quote.")} target="_blank" rel="noopener">WhatsApp us</a></div></div>
        <div className="fgrid">
          <div>
            <div className="flogo"><Image src="/img/logo.png" alt="Dubai Wall Paint Services" width={886} height={281} /></div>
            <p>Professional wall painting, wallpaper fixing and tile fixing for apartments, villas, offices and commercial properties across Dubai.</p>
            <div className="soc"><a href={SITE.facebook} target="_blank" rel="noopener">Facebook</a></div>
          </div>
          <div><h4>Explore</h4><Link href="/">Home</Link>{NAV.map(([n, h]) => <Link key={h} href={h}>{n}</Link>)}</div>
          <div><h4>Services</h4>{SERVICES.slice(0, 7).map((s) => <Link key={s.slug} href={`/services/${s.slug}`}>{s.name}</Link>)}<Link href="/services">All services</Link></div>
          <div>
            <h4>Get in touch</h4>
            <a href={`tel:${SITE.tel}`}><Ico name="phone" size={15} /> {SITE.phone}</a>
            <a href={wa("Hello, I'd like a free painting quote.")} target="_blank" rel="noopener"><Ico name="chat" size={15} /> WhatsApp</a>
            <a href={`mailto:${SITE.email}`}><Ico name="mail" size={15} /> {SITE.email}</a>
            <p><Ico name="pin" size={15} /> Serving all of Dubai</p>
          </div>
        </div>
      </div>
      <div className="wrap fbot"><span>© {new Date().getFullYear()} Dubai Wall Paint Services · Demo redesign by {NAVAX}</span></div>
    </footer>
  );
}
