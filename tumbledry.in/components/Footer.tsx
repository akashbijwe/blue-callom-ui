import Image from "next/image";
import Link from "next/link";
import { PHONES, SERVICES, APP_LINK } from "@/lib/data";

const NAVAX = (
  <a href="https://navax-ai.com/" target="_blank" rel="noopener" style={{ fontWeight: 700, textDecoration: "underline", textUnderlineOffset: 3 }}>Navax AI</a>
);

export default function Footer() {
  return (
    <footer className="ftr">
      <div className="wrap fgrid">
        <div>
          <Image src="/img/logo.png" alt="Tumbledry" width={328} height={94} className="logo" style={{ filter: "brightness(1)" }} />
          <p>India&apos;s largest dry clean &amp; laundry chain with 1600+ stores across 650+ cities, trusted by more than 80 Lac+ customers.</p>
          <a className="btn btn-green sm" href={APP_LINK} target="_blank" rel="noreferrer">Download the app</a>
        </div>
        <div><h4>Services</h4>{SERVICES.map((s) => <Link key={s.slug} href={`/services/${s.slug}`}>{s.name}</Link>)}</div>
        <div><h4>Company</h4><Link href="/pricing">Pricing &amp; offers</Link><Link href="/locations">Store locator</Link><Link href="/franchise">Get franchise</Link><Link href="/contact">Contact us</Link></div>
        <div><h4>Call us</h4>{PHONES.map((p) => <a key={p} href={`tel:${p.replace(/\s/g, "")}`}>{p}</a>)}<p className="muted">www.tumbledry.in</p></div>
      </div>
      <div className="wrap legal">© 2026 Tumbledry Solutions Pvt. Ltd. All rights reserved. · Demo redesign by {NAVAX}</div>
    </footer>
  );
}
