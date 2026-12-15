import Link from "next/link";
import Image from "next/image";
import { BIZ, SERVICES, waLink } from "@/lib/data";
import Ico from "./Ico";

export default function Footer() {
  return (
    <footer className="ft">
      <div className="ft-big wrap" aria-hidden="true"><span>MOVE</span><span className="o">DAY</span><span>DONE.</span></div>
      <div className="wrap ft-grid">
        <div>
          <div className="ft-logo"><Image src="/img/logo.png" alt="Movers in Dubai" width={868} height={380} /></div>
          <p className="ft-about">A local moving company specialising in home, office and villa relocations across Dubai. Safe packing, on-time moving, stress-free relocation.</p>
          <div className="ft-soc">{BIZ.social.map((s) => <a key={s.n} href={s.u} target="_blank" rel="noopener">{s.n}</a>)}</div>
        </div>
        <div>
          <h5>Services</h5>
          <ul>{SERVICES.slice(0, 8).map((s) => <li key={s.slug}><Link href={`/services/${s.slug}`}>{s.title}</Link></li>)}<li><Link href="/services">All services</Link></li></ul>
        </div>
        <div>
          <h5>Company</h5>
          <ul>
            <li><Link href="/about">About</Link></li><li><Link href="/pricing">Plan and price</Link></li><li><Link href="/contact">Contact</Link></li>
            <li><a href={BIZ.site} target="_blank" rel="noopener">Current website</a></li>
          </ul>
        </div>
        <div>
          <h5>Talk to us</h5>
          <ul className="ft-c">
            <li><Ico name="phone" size={16} /><a href={`tel:${BIZ.tel}`}>{BIZ.phone}</a></li>
            <li><Ico name="chat" size={16} /><a href={waLink()} target="_blank" rel="noopener">WhatsApp, 24/7</a></li>
            <li><Ico name="mail" size={16} /><a href={`mailto:${BIZ.email}`}>{BIZ.email}</a></li>
            <li><Ico name="pin" size={16} /><span>{BIZ.address}</span></li>
          </ul>
        </div>
      </div>
      <div className="wrap ft-bot">
        <span>© 2026 Movers in Dubai. All rights reserved.</span>
        <span>Demo redesign by <a href="https://navax-ai.com/" target="_blank" rel="noopener" style={{ fontWeight: 700, textDecoration: "underline", textUnderlineOffset: 3 }}>Navax AI</a></span>
      </div>
    </footer>
  );
}
