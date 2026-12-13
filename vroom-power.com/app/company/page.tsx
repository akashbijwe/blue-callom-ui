import Image from "next/image";
import Link from "next/link";
import Ico from "@/components/Ico";
import { Kinetic, Spot } from "@/components/Modern";
import { Reveal } from "@/components/Motion";
import { RECOGNITION, TEAM } from "@/lib/data";

export const metadata = { title: "Company | Vroom Power", description: "Founded in 2021 by solar installer Luke Phelps. Patent-pending, made in the USA, based in Springfield, Missouri." };

export default function Page() {
  return (
    <>
      <section className="phero"><div className="wrap"><span className="eyebrow light">Our story</span><h1><Kinetic text="From farm rooftops to *power intelligence.*" /></h1>
        <p>Vroom Power was founded in 2021 by Luke Phelps, who saw from his work at Red Barn Solar that batteries and net-metering rules were the costliest parts of solar.</p></div></section>

      <section className="sec">
        <div className="wrap split">
          <Reveal><span className="eyebrow">Why we built it</span><h2 className="h2"><Kinetic text="A simpler path *to solar.*" /></h2>
            <p className="lead">Built with CTO James Bartley and Core Source Technologies, the VS3000 removes the battery and the paperwork. The team is raising funds to commercialize and is working with grants, partners and investors.</p>
            <p className="lead">Planned: a foundation donating one kit for every 25 sold to nonprofits, schools, disaster relief and underserved communities, and hiring packaging technicians with disabilities in Springfield, MO.</p></Reveal>
          <Reveal delay={100}><div className="logos on-light"><Image src="/img/contact.png" alt="Smart Solar Management" width={500} height={500} /><Image src="/img/afwerx.png" alt="AFWERX" width={750} height={409} /></div></Reveal>
        </div>
      </section>

      <section className="sec warm">
        <div className="wrap">
          <Reveal><span className="eyebrow">Leadership</span><h2 className="h2"><Kinetic text="The *people* behind it." /></h2></Reveal>
          <div className="team">{TEAM.map((p, n) => (
            <Reveal key={p.n} delay={n * 80}><Spot className="pcard"><div className="ph"><Image src={p.img} alt={p.n} fill sizes="300px" style={{ objectFit: "cover" }} /></div><h3>{p.n}</h3><b>{p.r}</b><p>{p.b}</p></Spot></Reveal>
          ))}</div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap split">
          <Reveal><span className="eyebrow">Press &amp; recognition</span><h2 className="h2"><Kinetic text="In the *news.*" /></h2></Reveal>
          <Reveal delay={100}><ul className="news">{RECOGNITION.map((r) => <li key={r}><Ico name="award" size={20} /><span>{r}</span></li>)}</ul></Reveal>
        </div>
      </section>

      <section className="cta"><div className="wrap cta-in"><div><h2><Kinetic text="Work with *Vroom.*" /></h2><p>Dealers, partners and customers, say hello.</p></div><Link className="btn btn-w" href="/get-a-quote">Get in touch <Ico name="arrow" size={18} /></Link></div></section>
    </>
  );
}
