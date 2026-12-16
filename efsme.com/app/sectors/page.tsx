import type { Metadata } from "next";
import Image from "next/image";
import Ico from "@/components/Ico";
import { Reveal } from "@/components/Motion";
import { CtaBand, PageHero } from "@/components/Sections";
import { SECTORS } from "@/lib/data";

export const metadata: Metadata = { title: "Sectors & verticals | EFS Facilities Services Group", description: "Five specialised EFS sectors: integrated facilities management, infrastructure, leisure and hospitality, security services and staffing solutions." };

export default function Sectors() {
  return (
    <main>
      <PageHero eyebrow="Sectors & verticals" title="Bespoke services for *five* sectors." lead="Each vertical is driven by committed EFS experts with relevant industry experience, supported by IMS rules and HSEQ processes." img="/img/skyline.jpg" pos="50% 60%" />
      <section className="sec">
        <div className="wrap">
          {SECTORS.map((s, i) => (
            <Reveal key={s.id}>
              <article id={s.id} className={`sx ${i % 2 ? "rev" : ""}`}>
                <div className="sx-im"><Image src={s.img} alt={s.name} fill sizes="(max-width:900px) 92vw, 420px" style={{ objectFit: "cover" }} /><span>0{i + 1}</span></div>
                <div className="sx-tx">
                  <h2 className="h2 sm">{s.name}</h2>
                  <p className="lead dk">{s.blurb}</p>
                  <ul className="vgrid">{s.verticals.map((v) => <li key={v.n}><Ico name="check" size={16} /><div><b>{v.n}</b><span>{v.d}</span></div></li>)}</ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
      <CtaBand />
    </main>
  );
}
