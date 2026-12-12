import Link from "next/link";
import Icon from "@/components/Icon";
import { Reveal } from "@/components/Motion";
import { Pricing } from "@/components/Interactive";
import { SERVICES } from "@/lib/data";

export const metadata = { title: "Services | Clezo Express Laundry" };

export default function Services() {
  return (
    <main>
      <section className="page-h"><div className="wrap"><span className="eyebrow">Six care verticals</span><h1>Complete wardrobe and home care</h1><p className="lead">Doorstep dry cleaning, laundry by kilo and steam press for delicate couture, daily wear, footwear and living spaces.</p></div></section>
      <section className="sec"><div className="wrap sgrid3">
        {SERVICES.map((s, i) => (
          <Reveal key={s.slug} delay={i * 60}><Link href={`/services/${s.slug}`} className="scard"><span className="ic"><Icon name={s.icon} size={28} /></span><h3>{s.name}</h3><p>{s.short}</p><div className="sf"><b>{s.price}</b><span>View details <Icon name="arrow" size={16} /></span></div></Link></Reveal>
        ))}
      </div></section>
      <section className="sec mist"><div className="wrap"><div className="head"><span className="eyebrow">Transparent pricing</span><h2>Starting rates</h2></div><Pricing /></div></section>
    </main>
  );
}
