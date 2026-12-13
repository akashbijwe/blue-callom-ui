import Image from "next/image";
import Link from "next/link";
import Ico from "@/components/Ico";
import { IndustryPanels } from "@/components/Interactive";
import { Kinetic } from "@/components/Modern";
import { Reveal } from "@/components/Motion";
import { INDUSTRIES } from "@/lib/data";

export const metadata = { title: "Industries | Aerial Vantage", description: "Drone intelligence for agriculture, energy, natural resources and the public sector." };

export default function Page() {
  return (
    <>
      <section className="phero"><div className="wrap"><span className="eyebrow light">Industries</span><h1><Kinetic text="Built for the *places* that matter." /></h1>
        <p>From farms to power lines to city blocks, aerial data turns into decisions faster when the platform fits the job.</p></div></section>
      <section className="sec"><div className="wrap"><Reveal><IndustryPanels /></Reveal></div></section>
      {INDUSTRIES.map((x, n) => (
        <section key={x.k} className={`sec ${n % 2 ? "" : "ice"}`}>
          <div className={`wrap split ${n % 2 ? "" : "flip"}`}>
            <Reveal><span className="eyebrow">{x.k}</span><h2 className="h2"><Kinetic text={`${x.k} *intelligence.*`} /></h2><p className="lead">{x.d}</p>
              <ul className="ticks">{x.pts.map((p) => <li key={p}>{p}</li>)}</ul></Reveal>
            <Reveal delay={100}><div className="photo"><Image src={x.img} alt={x.k} fill sizes="(max-width:900px) 100vw, 45vw" style={{ objectFit: "cover" }} /></div></Reveal>
          </div>
        </section>
      ))}
      <section className="cta"><div className="wrap cta-in"><div><h2><Kinetic text="Tell us your *industry.*" /></h2><p>We&apos;ll show you how the platform fits.</p></div><Link className="btn btn-w" href="/contact">Contact us <Ico name="arrow" size={18} /></Link></div></section>
    </>
  );
}
