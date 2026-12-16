import Image from "next/image";
import Link from "next/link";
import Ico from "@/components/Ico";
import { Kinetic } from "@/components/Modern";
import { Reveal } from "@/components/Motion";
import { PageHero } from "@/components/Sections";
import { SERVICES } from "@/lib/data";

export const metadata = { title: "Services | Dubai Wall Paint Services", description: "House, villa, apartment, studio, door, ceiling, 3D and decorative painting, wallpaper fixing and tile fixing in Dubai." };

export default function Services() {
  return (
    <main>
      <PageHero eyebrow="Our services" title="Painting, wallpaper and *tile fixing.*" lead="A complete range of solutions for homes and commercial properties across Dubai." img="/img/wall.webp" />
      <section className="sec">
        <div className="wrap">
          <div className="slist">{SERVICES.map((s, n) => (
            <Reveal key={s.slug}>
              <Link href={`/services/${s.slug}`} className="sl">
                <div className="sl-i"><Image src={s.img} alt={s.name} fill sizes="(max-width:900px) 92vw, 300px" style={{ objectFit: "cover" }} /></div>
                <div className="sl-t"><small>{String(n + 1).padStart(2, "0")}</small><h3>{s.name}</h3><p>{s.short}</p></div>
                <span className="sl-a"><Ico name="arrow" size={22} /></span>
              </Link>
            </Reveal>))}
          </div>
        </div>
      </section>
      <section className="sec tint"><div className="wrap center-c"><h2 className="h2"><Kinetic text="Not sure what you *need?*" /></h2><p className="lead dk">Tell us about your space and we will advise. The inspection and quote are free.</p><Link className="btn btn-g" href="/contact#quote">Get a free quote <Ico name="arrow" size={18} /></Link></div></section>
    </main>
  );
}
