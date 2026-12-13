import Image from "next/image";
import Link from "next/link";
import { EMAIL, SITE } from "@/lib/data";

const NAVAX = (
  <a href="https://navax-ai.com/" target="_blank" rel="noopener" style={{ fontWeight: 700, textDecoration: "underline", textUnderlineOffset: 3 }}>Navax AI</a>
);

export default function Footer() {
  return (
    <footer className="ftr">
      <div className="wrap fgrid">
        <div>
          <Image className="flogo" src="/img/logo-rw.png" alt="Vroom Power" width={700} height={358} />
          <p>Solar-direct smart power management technology. Patent-pending. Made in USA.</p>
        </div>
        <div><h4>Explore</h4><Link href="/vs3000">VS3000</Link><Link href="/markets">Markets</Link><Link href="/company">Company</Link></div>
        <div><h4>Buy</h4><Link href="/get-a-quote">Get a quote</Link><a href={`${SITE}/new-page-1`} target="_blank" rel="noreferrer">Find an authorized dealer</a><a href={`${SITE}/new-dealer-application`} target="_blank" rel="noreferrer">Become a dealer</a></div>
        <div><h4>Contact</h4><a href={`mailto:${EMAIL}`}>{EMAIL}</a><p>Springfield, MO</p></div>
      </div>
      <div className="wrap legal">© 2026 Vroom Power · Demo redesign by {NAVAX}</div>
    </footer>
  );
}
