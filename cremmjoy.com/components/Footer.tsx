import Image from "next/image";
import Link from "next/link";
import { ADDRESS, EMAIL, PHONE, SOCIAL, TEL } from "@/lib/data";

const NAVAX = (
  <a href="https://navax-ai.com/" target="_blank" rel="noopener" style={{ fontWeight: 700, textDecoration: "underline", textUnderlineOffset: 3 }}>Navax AI</a>
);

export default function Footer() {
  return (
    <footer className="ftr">
      <div className="wrap fgrid">
        <div>
          <span className="flogo"><Image src="/img/logo.png" alt="Cremmjoy" width={550} height={182} /></span>
          <p>The better, safer way to make soft serve. Soft-serve and frozen-drink machines that need no disassembly or cleaning.</p>
          <div className="soc">{Object.entries(SOCIAL).map(([k, v]) => <a key={k} href={v} target="_blank" rel="noreferrer">{k}</a>)}</div>
        </div>
        <div><h4>Explore</h4><Link href="/technology">Technology</Link><Link href="/about">About</Link><Link href="/patents">Patents</Link><Link href="/distributors">Distributors</Link></div>
        <div><h4>Get started</h4><Link href="/contact?i=machine">I want Cremmjoy</Link><Link href="/distributors">Sell Cremmjoy</Link><Link href="/contact">Contact</Link></div>
        <div><h4>Cremmjoy Inc.</h4><p>{ADDRESS}</p><a href={`tel:${TEL}`}>{PHONE}</a><a href={`mailto:${EMAIL}`}>{EMAIL}</a></div>
      </div>
      <div className="giant-word" aria-hidden="true">Cremmjoy</div>
      <div className="wrap legal">© 2026 Cremmjoy Inc. · Demo redesign by {NAVAX}</div>
    </footer>
  );
}
