import Image from "next/image";
import Link from "next/link";
import Ico from "./Ico";
import { NAV, PRODUCTS, SITE } from "@/lib/data";

const NAVAX = <a href="https://navax-ai.com/" target="_blank" rel="noopener" style={{ fontWeight: 700, textDecoration: "underline", textUnderlineOffset: 3 }}>Navax AI</a>;

export default function Footer() {
  return (
    <footer className="ftr">
      <div className="wrap fgrid">
        <div>
          <span className="flogo"><Image src="/img/logo.png" alt="Reesha" width={520} height={499} /></span>
          <p>Reesha General Trading LLC is your one-stop solution for food commodities needs. We have worked for you since 2016.</p>
          <div className="soc">{Object.entries(SITE.social).map(([k, v]) => <a key={k} href={v} target="_blank" rel="noopener">{k}</a>)}</div>
        </div>
        <div><h4>Navigation</h4><Link href="/">Home</Link>{NAV.map(([n, h]) => <Link key={h} href={h}>{n}</Link>)}</div>
        <div><h4>Products</h4>{PRODUCTS.map((p) => <Link key={p.id} href={`/products#${p.id}`}>{p.name}</Link>)}</div>
        <div>
          <h4>Contact</h4>
          <a href={`tel:${SITE.tel}`}><Ico name="phone" size={15} /> {SITE.phone}</a>
          <a href={`mailto:${SITE.email}`}><Ico name="mail" size={15} /> {SITE.email}</a>
          <a href={SITE.map} target="_blank" rel="noopener"><Ico name="pin" size={15} /> {SITE.address}</a>
          <p><Ico name="clock" size={15} /> {SITE.hours}</p>
        </div>
      </div>
      <div className="wrap fbot"><span>© {new Date().getFullYear()} Reesha General Trading LLC · Demo redesign by {NAVAX}</span></div>
    </footer>
  );
}
