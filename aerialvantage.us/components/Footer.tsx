import Image from "next/image";
import Link from "next/link";
import { ADDRESS, EMAIL, SOCIAL } from "@/lib/data";

const NAVAX = (
  <a href="https://navax-ai.com/" target="_blank" rel="noopener" style={{ fontWeight: 700, textDecoration: "underline", textUnderlineOffset: 3 }}>Navax AI</a>
);

export default function Footer() {
  return (
    <footer className="ftr">
      <div className="wrap fgrid">
        <div>
          <Image className="flogo" src="/img/logo-white.png" alt="Aerial Vantage" width={427} height={323} />
          <p>Accelerating business value with drone data.</p>
          <div className="soc">{Object.entries(SOCIAL).map(([k, v]) => <a key={k} href={v} target="_blank" rel="noreferrer">{k}</a>)}</div>
        </div>
        <div><h4>Products</h4><Link href="/platform">Accelerate</Link><Link href="/floe">FLOE</Link><Link href="/services">Flights as a Service</Link></div>
        <div><h4>Company</h4><Link href="/industries">Industries</Link><Link href="/company">About &amp; leadership</Link><Link href="/company#news">News</Link></div>
        <div><h4>Contact</h4>{ADDRESS.map((a) => <p key={a}>{a}</p>)}<a href={`mailto:${EMAIL}`}>{EMAIL}</a></div>
      </div>
      <div className="wrap legal">© 2026 Aerial Vantage · Demo redesign by {NAVAX}</div>
    </footer>
  );
}
