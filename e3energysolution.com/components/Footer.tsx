import Image from "next/image";
import Link from "next/link";
import { EMAIL, SOCIAL } from "@/lib/data";

const NAVAX = (
  <a href="https://navax-ai.com/" target="_blank" rel="noopener" style={{ fontWeight: 700, textDecoration: "underline", textUnderlineOffset: 3 }}>Navax AI</a>
);

export default function Footer() {
  return (
    <footer className="ftr">
      <div className="wrap fgrid">
        <div>
          <span className="flogo"><Image src="/img/logo-full-white.png" alt="E3 Energy Solution" width={1453} height={122} /></span>
          <p>Your trusted remediation partner. We rehabilitate and repurpose steel pipelines by pulling composite pipe through them.</p>
          <div className="soc">{Object.entries(SOCIAL).map(([k, v]) => <a key={k} href={v} target="_blank" rel="noreferrer">{k}</a>)}</div>
        </div>
        <div><h4>Explore</h4><Link href="/technology">Technology</Link><Link href="/why-e3">Why E3</Link><Link href="/about">About &amp; ESG</Link></div>
        <div><h4>Get started</h4><Link href="/contact?i=budget">Budget pricing</Link><Link href="/contact?i=scope">Scope a line</Link><Link href="/contact">Contact</Link></div>
        <div><h4>Contact</h4><p>Offices and operations in Canada and the US.</p><a href={`mailto:${EMAIL}`}>{EMAIL}</a></div>
      </div>
      <div className="wrap legal">© 2026 E3 Energy Solution · Demo redesign by {NAVAX}</div>
    </footer>
  );
}
