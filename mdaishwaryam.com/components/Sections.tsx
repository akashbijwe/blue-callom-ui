import Image from "next/image";
import { Kinetic } from "./Modern";

export function PageHero({ eyebrow, title, lead, img }: { eyebrow: string; title: string; lead?: string; img: string }) {
  return (
    <section className="ph"><Image src={img} alt="" fill sizes="100vw" priority style={{ objectFit: "cover" }} />
      <div className="wrap"><span className="eyebrow">{eyebrow}</span><h1><Kinetic text={title} /></h1>{lead && <p className="lead">{lead}</p>}</div>
    </section>
  );
}
