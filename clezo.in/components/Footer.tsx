import Image from "next/image";
import Link from "next/link";
import { EMAIL, PHONE, SERVICES, SOCIAL } from "@/lib/data";

const NAVAX = (
  <a href="https://navax-ai.com/" target="_blank" rel="noopener" style={{ fontWeight: 700, textDecoration: "underline", textUnderlineOffset: 3 }}>Navax AI</a>
);

export default function Footer() {
  return (
    <footer className="ftr">
      <div className="wrap fgrid">
        <div>
          <Image src="/img/logo-white.png" alt="Clezo Express Laundry" width={700} height={268} className="flogo" />
          <p>6 years of care for clothes. Eco-safe hydrocarbon dry cleaning, shoe spa and doorstep pickup across Thane and Pune.</p>
          <div className="soc">{Object.entries(SOCIAL).map(([k, v]) => <a key={k} href={v} target="_blank" rel="noreferrer">{k}</a>)}</div>
        </div>
        <div><h4>Services</h4>{SERVICES.map((s) => <Link key={s.slug} href={`/services/${s.slug}`}>{s.name}</Link>)}</div>
        <div><h4>Company</h4><Link href="/about">About us</Link><Link href="/offers">Offers &amp; deals</Link><Link href="/contact">Contact support</Link></div>
        <div><h4>Get in touch</h4><p>Shop no. 4-5-6, near Hill Crest Society, Chithalsar, Manpada, Thane West 400607</p><a href={`tel:${PHONE}`}>{PHONE}, 7021112858</a><a href={`mailto:${EMAIL}`}>{EMAIL}</a><p className="open">Open 7 days · 8 AM – 10 PM</p></div>
      </div>
      <div className="giant-word" aria-hidden="true">Clezo</div>
      <div className="wrap legal">© 2026 Clezo. All rights reserved. · Demo redesign by {NAVAX}</div>
    </footer>
  );
}
