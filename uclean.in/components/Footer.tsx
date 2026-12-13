import Image from "next/image";
import Link from "next/link";
import { CONTACT, NAV, SERVICES } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="cols">
          <div>
            <Image src="/img/logo.png" alt="UClean" width={216} height={60} className="logo-img" />
            <p>India&apos;s largest laundry &amp; dry-cleaning chain — 700+ stores across 200+ cities, and India&apos;s highest rated laundry brand.</p>
          </div>
          <div><h4>Services</h4><ul>{SERVICES.slice(0, 6).map((s) => <li key={s.slug}><Link href={`/services/${s.slug}`}>{s.name}</Link></li>)}</ul></div>
          <div><h4>Company</h4><ul>{NAV.map((n) => <li key={n.href}><Link href={n.href}>{n.label}</Link></li>)}</ul></div>
          <div>
            <h4>Contact us</h4>
            <ul>
              <li><a href={CONTACT.tel}>{CONTACT.phone}</a></li>
              <li><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></li>
              <li style={{ maxWidth: 260 }}>{CONTACT.address}</li>
              <li style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>{CONTACT.social.map((s) => <a key={s.name} href={s.href} target="_blank" rel="noopener">{s.name}</a>)}</li>
            </ul>
          </div>
        </div>
        <div className="bottom"><span>© 2025 UClean. All rights reserved</span><span>Privacy Policy · Terms and conditions · Demo redesign by <a href="https://navax-ai.com/" target="_blank" rel="noopener" style={{ fontWeight: 700, textDecoration: "underline", textUnderlineOffset: 3 }}>Navax AI</a></span></div>
      </div>
    </footer>
  );
}
