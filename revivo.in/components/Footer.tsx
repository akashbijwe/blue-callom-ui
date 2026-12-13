import Image from "next/image";
import Link from "next/link";
import { ADDRESS, EMAIL, PHONE, PHONE_FMT, SERVICES, SOCIAL } from "@/lib/data";

const NAVAX = (
  <a href="https://navax-ai.com/" target="_blank" rel="noopener" style={{ fontWeight: 700, textDecoration: "underline", textUnderlineOffset: 3 }}>Navax AI</a>
);

export default function Footer() {
  return (
    <footer className="ftr">
      <div className="wrap fgrid">
        <div>
          <Image src="/img/logo-white.png" alt="Revivo" width={420} height={98} className="flogo" />
          <p>Adorning your style with spotless clothes. The most affordable dry cleaning and laundry brand in India.</p>
          <div className="soc">{Object.entries(SOCIAL).map(([k, v]) => <a key={k} href={v} target="_blank" rel="noreferrer">{k}</a>)}</div>
        </div>
        <div><h4>Services</h4>{SERVICES.map((s) => <Link key={s.slug} href={`/services#${s.slug}`}>{s.name}</Link>)}</div>
        <div><h4>Company</h4><Link href="/pricing">Pricing</Link><Link href="/locations">Locations</Link><Link href="/franchise">Get a franchise</Link><Link href="/contact">Contact us</Link></div>
        <div><h4>Get in touch</h4><p>{ADDRESS}</p><a href={`tel:${PHONE}`}>{PHONE_FMT}</a><a href={`mailto:${EMAIL}`}>{EMAIL}</a><p>Mon to Sun, 10 AM to 8 PM</p></div>
      </div>
      <div className="giant-word" aria-hidden="true">Revivo</div>
      <div className="wrap legal">© 2026 Revivo, a product of Vikhush Enterprises Private Limited. · Demo redesign by {NAVAX}</div>
    </footer>
  );
}
