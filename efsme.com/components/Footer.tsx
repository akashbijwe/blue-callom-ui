import Image from "next/image";
import Link from "next/link";
import Ico from "./Ico";
import { NAV, SERVICES, SITE } from "@/lib/data";

const NAVAX = <a href="https://navax-ai.com/" target="_blank" rel="noopener" style={{ fontWeight: 700, textDecoration: "underline", textUnderlineOffset: 3 }}>Navax AI</a>;

export default function Footer() {
  return (
    <footer className="ftr">
      <div className="wrap">
        <div className="f-top"><h2>Let us run the <em>building,</em><br />so you can run the business.</h2><Link className="btn btn-hv" href="/contact#enquire">Talk to EFS <Ico name="arrow" size={18} /></Link></div>
        <div className="fgrid">
          <div>
            <Image className="flogo" src="/img/logo-white.svg" alt="EFS Facilities Services Group" width={186} height={62} />
            <p>A credible, award-winning integrated facilities management provider serving 25 countries across the Middle East, South Asia, Africa and Turkey.</p>
            <div className="soc">{Object.entries(SITE.social).map(([k, v]) => <a key={k} href={v} target="_blank" rel="noopener">{k}</a>)}</div>
          </div>
          <div><h4>Explore</h4><Link href="/">Home</Link>{NAV.map(([n, h]) => <Link key={h} href={h}>{n}</Link>)}</div>
          <div><h4>Services</h4>{SERVICES.map((s) => <Link key={s.slug} href={`/services/${s.slug}`}>{s.name}</Link>)}</div>
          <div>
            <h4>Head office</h4>
            <a href={SITE.map} target="_blank" rel="noopener"><Ico name="pin" size={15} /> {SITE.address}</a>
            <a href={`tel:${SITE.tel}`}><Ico name="phone" size={15} /> {SITE.phone}</a>
            <a href={`mailto:${SITE.email}`}><Ico name="mail" size={15} /> {SITE.email}</a>
            <p><Ico name="clock" size={15} /> Mon to Fri, 9:00 AM to 6:00 PM</p>
          </div>
        </div>
      </div>
      <div className="wrap fbot"><span>© {new Date().getFullYear()} EFS Facilities Services Group · Demo redesign by {NAVAX}</span></div>
    </footer>
  );
}
