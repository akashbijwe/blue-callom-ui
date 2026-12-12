import Pic from "@/components/Pic";
import { CityPrice } from "@/components/Forms";
import { WHATSAPP } from "@/lib/data";

export const metadata = { title: "Pricing & Offers | Tumbledry" };

const PACKS = [
  { src: "/img/laundry-drycleaning-steam-ironing-packages-2000-10-Value.webp", alt: "Value package" },
  { src: "/img/laundry-drycleaning-steam-ironing-packages-5000-15-Plus.webp", alt: "Plus package" },
  { src: "/img/laundry-drycleaning-steam-ironing-packages-5000-20-Max.webp", alt: "Max package" },
];

export default function Pricing() {
  return (
    <main>
      <section className="page-h"><div className="wrap"><span className="eyebrow">Flat 20% off on 1st order · Free pickup &amp; delivery</span><h1>Transparent laundry &amp; dry clean price list</h1><p className="lead">Looking for a transparent price list in India? Pick your city to see its rates.</p></div></section>
      <section className="sec"><div className="wrap narrow"><CityPrice /></div></section>
      <section className="sec alt"><div className="wrap">
        <div className="head"><span className="eyebrow dark">Membership plans</span><h2>Packages for laundry, dry cleaning &amp; steam ironing</h2></div>
        <div className="packs">{PACKS.map((p) => <Pic key={p.src} src={p.src} alt={p.alt} ratio="1/1" cls="pack" contain />)}</div>
        <div className="center"><a className="btn btn-orange" href={WHATSAPP} target="_blank" rel="noreferrer">Ask for today&apos;s rates on WhatsApp</a></div>
      </div></section>
    </main>
  );
}
