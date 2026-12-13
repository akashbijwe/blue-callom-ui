import Image from "next/image";
import Link from "next/link";
import { APP, EMAIL, PHONE, PHONE_FMT, SERVICES, SOCIAL } from "@/lib/data";

const NAVAX = (
  <a href="https://navax-ai.com/" target="_blank" rel="noopener" style={{ fontWeight: 700, textDecoration: "underline", textUnderlineOffset: 3 }}>Navax AI</a>
);

export default function Footer() {
  return (
    <footer className="ftr">
      <div className="wrap fgrid">
        <div>
          <Image src="/img/logo-white.png" alt="Fabrico" width={420} height={106} className="flogo" />
          <p>India&apos;s largest laundry and dry cleaning chain. 350+ stores, 100+ cities, one standard of care.</p>
          <div className="soc">{Object.entries(SOCIAL).map(([k, v]) => <a key={k} href={v} target="_blank" rel="noreferrer">{k}</a>)}</div>
        </div>
        <div><h4>Services</h4>{SERVICES.slice(0, 6).map((s) => <Link key={s.slug} href={`/services#${s.slug}`}>{s.name}</Link>)}</div>
        <div><h4>Company</h4><Link href="/pricing">Pricing</Link><Link href="/stores">Stores near me</Link><Link href="/franchise">Franchise</Link><Link href="/contact">Contact us</Link><a href={APP.ios} target="_blank" rel="noreferrer">Get the app</a></div>
        <div><h4>Get in touch</h4><p>Fabrico Cleaning Solutions Pvt Ltd, Kakrola, New Delhi 110078</p><a href={`tel:${PHONE}`}>{PHONE_FMT}</a><a href={`mailto:${EMAIL}`}>{EMAIL}</a></div>
      </div>
      <div className="giant-word" aria-hidden="true">Fabrico</div>
      <div className="wrap legal">© 2026 Fabrico Cleaning Solutions Private Limited. · Demo redesign by {NAVAX}</div>
    </footer>
  );
}
