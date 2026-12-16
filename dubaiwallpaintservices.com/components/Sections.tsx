import Image from "next/image";
import { Kinetic } from "./Modern";

export function PageHero({ eyebrow, title, lead, img }: { eyebrow: string; title: string; lead?: string; img?: string }) {
  return (
    <section className="ph">
      <div className="wrap ph-g">
        <div><span className="eyebrow">{eyebrow}</span><h1><Kinetic text={title} /></h1>{lead && <p className="lead dk">{lead}</p>}</div>
        {img && <div className="ph-img"><Image src={img} alt="" fill sizes="(max-width:900px) 90vw, 480px" priority style={{ objectFit: "cover" }} /></div>}
      </div>
    </section>
  );
}
