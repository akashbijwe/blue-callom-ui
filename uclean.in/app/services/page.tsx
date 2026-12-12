import Image from "next/image";
import type { Metadata } from "next";
import ServiceCard from "@/components/ServiceCard";
import { SERVICES } from "@/lib/data";

export const metadata: Metadata = { title: "Services | UClean" };

export default function Services() {
  return (
    <>
      <section className="phero"><div className="wrap split">
        <div><span className="eyebrow">Our services</span><h1 style={{ fontSize: "clamp(2.2rem,4.4vw,3.6rem)" }}>All cleaning services, in a click</h1>
          <p className="lead" style={{ marginTop: 18 }}>Laundry, dry cleaning, steam ironing and home cleaning — each with a transparent, multi-stage process.</p></div>
        <div className="rimg"><Image src="/img/services.webp" alt="All cleaning services in a click" width={1349} height={390} /></div>
      </div></section>
      <section className="sec"><div className="wrap"><div className="grid g3">{SERVICES.map((s) => <ServiceCard key={s.slug} s={s} />)}</div></div></section>
    </>
  );
}
