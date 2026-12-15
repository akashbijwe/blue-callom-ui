import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Ico from "@/components/Ico";
import { Reveal } from "@/components/Motion";
import { Emergency, PageHead } from "@/components/Sections";
import { SERVICES } from "@/lib/data";

export const metadata: Metadata = { title: "Handyman services in Dubai | HMSD", description: "Drilling, TV mounting, curtains, shelves, furniture assembly, carpentry, doors, partitions, painting, plumbing, drains, electrical and AC services in Dubai." };

export default function Services() {
  return (
    <>
      <PageHead eyebrow="Our services" title={<>Everything on your <span className="hl">to-do list.</span></>} lead="From a single picture frame to a full partition, here is what the HMSD team handles for apartments, villas and offices in Dubai." />
      <section className="sec">
        <div className="wrap sgrid">
          {SERVICES.map((s, i) => (
            <Reveal key={s.slug} delay={(i % 2) * 80}>
              <Link href={`/services/${s.slug}`} className="scard" id={s.slug}>
                <div className="scard-i">{s.img ? <Image src={s.img} alt="" fill sizes="(max-width:800px) 100vw, 220px" style={{ objectFit: "cover" }} /> : <Ico name={s.icon} size={54} stroke={1.3} />}</div>
                <div className="scard-b">
                  <span className="mono">{String(i + 1).padStart(2, "0")} · {s.tag}</span>
                  <h3>{s.name}</h3>
                  <p>{s.short}</p>
                  <div className="chips">{s.subs.slice(0, 5).map((c) => <i key={c}>{c}</i>)}<i className="more">+{Math.max(0, s.subs.length - 5)} more</i></div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
      <Emergency />
    </>
  );
}
