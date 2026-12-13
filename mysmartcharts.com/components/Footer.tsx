import Image from "next/image";
import Link from "next/link";
import { ADDRESS, EMAIL, NSF_URL } from "@/lib/data";
import { Logo } from "./Header";

const NAVAX = (
  <a href="https://navax-ai.com/" target="_blank" rel="noopener" style={{ fontWeight: 700, textDecoration: "underline", textUnderlineOffset: 3 }}>Navax AI</a>
);

export default function Footer() {
  return (
    <footer className="ftr">
      <div className="wrap fgrid">
        <div><Logo light /><p>Turning buried rehab data into faster discharges.</p>
          <div className="badges2"><a href={NSF_URL} target="_blank" rel="noreferrer"><Image src="/img/nsf.png" alt="National Science Foundation" width={928} height={522} /></a><Image src="/img/soc.png" alt="AICPA SOC" width={359} height={357} /></div></div>
        <div><h4>Explore</h4><Link href="/product">Product</Link><Link href="/security">Security &amp; compliance</Link><Link href="/contact">Book a discovery call</Link></div>
        <div><h4>Contact</h4><a href={`mailto:${EMAIL}`}>{EMAIL}</a>{ADDRESS.map((a) => <p key={a}>{a}</p>)}</div>
      </div>
      <div className="wrap legal">© 2025 SMARTCharts, Inc. · Demo redesign by {NAVAX}</div>
    </footer>
  );
}
