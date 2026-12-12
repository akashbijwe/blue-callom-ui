import Image from "next/image";
import Link from "next/link";
import Pic from "@/components/Pic";
import { SERVICES, WHATSAPP } from "@/lib/data";

export const metadata = { title: "Services | Tumbledry" };

export default function Services() {
  return (
    <main>
      <section className="page-h"><div className="wrap"><span className="eyebrow">Our expert services</span><h1>Tumbledry stores are your one-stop shop for all your cleaning needs</h1></div></section>
      <section className="sec"><div className="wrap sv-grid">
        {SERVICES.map((s) => (
          <Link key={s.slug} href={`/services/${s.slug}`} className="svc">
            <Pic src={s.img} alt={s.name} ratio="16/10" />
            <div className="svc-b"><Image src={s.icon} alt="" width={36} height={36} unoptimized /><div><h3>{s.name}</h3><p>{s.short}</p></div></div>
            <span className="more">Know more →</span>
          </Link>
        ))}
        <div className="svc cta-card"><h3>Not sure which service?</h3><p>Chat with us and we will arrange a free pickup.</p><a className="btn btn-orange" href={WHATSAPP} target="_blank" rel="noreferrer">Chat on WhatsApp</a></div>
      </div></section>
    </main>
  );
}
