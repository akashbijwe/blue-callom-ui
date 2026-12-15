import Image from "next/image";
import Link from "next/link";
import Ico from "./Ico";
import { NAV, SERVICES, SITE } from "@/lib/data";

const NAVAX = <a href="https://navax-ai.com/" target="_blank" rel="noopener" style={{ fontWeight: 700, textDecoration: "underline", textUnderlineOffset: 3 }}>Navax AI</a>;

export default function Footer() {
  return (
    <footer className="ftr">
      <div className="wrap">
        <div className="fbig" aria-hidden="true">REDROCK</div>
        <div className="fgrid">
          <div>
            <span className="flogo"><Image src="/img/logo.svg" alt="RedRock Real Estate LLC" width={639} height={176} unoptimized /></span>
            <p>Commercial real estate in Dubai and Sharjah: warehouses, offices, showrooms, shops, labour camps and commercial plots. Established {SITE.since}.</p>
            <div className="soc">{Object.entries(SITE.social).map(([k, v]) => <a key={k} href={v} target="_blank" rel="noopener">{k}</a>)}</div>
          </div>
          <div><h4>Explore</h4><Link href="/">Home</Link>{NAV.map(([n, h]) => <Link key={h} href={h}>{n}</Link>)}</div>
          <div><h4>Services</h4>{SERVICES.filter((s) => s.group !== "project").map((s) => <Link key={s.slug} href={`/services/${s.slug}`}>{s.name}</Link>)}<Link href="/services#project">Project evaluation</Link></div>
          <div>
            <h4>Contact</h4>
            <a href={`tel:${SITE.tel}`}><Ico name="phone" size={15} /> {SITE.phone}</a>
            <a href={`mailto:${SITE.email}`}><Ico name="mail" size={15} /> {SITE.email}</a>
            <a href={SITE.dubai.map} target="_blank" rel="noopener"><Ico name="pin" size={15} /> {SITE.dubai.lines.join(", ")}</a>
            <a href={SITE.sharjah.map} target="_blank" rel="noopener"><Ico name="pin" size={15} /> {SITE.sharjah.lines.join(", ")}</a>
          </div>
        </div>
        <div className="fbot"><span>© {new Date().getFullYear()} RedRock Real Estate LLC · RERA ORN {SITE.rera} · Demo redesign by {NAVAX}</span></div>
      </div>
    </footer>
  );
}
