import Link from "next/link";
import Ico from "@/components/Ico";
import { Kinetic, Spot } from "@/components/Modern";
import { Reveal } from "@/components/Motion";
import { NEWS, TEAM, VALUES } from "@/lib/data";

export const metadata = { title: "Company | Aerial Vantage", description: "A drone airline providing data acquisition and analytics, headquartered at the MSU Technology Innovation Center in East Lansing, Michigan." };

export default function Page() {
  return (
    <>
      <section className="phero"><div className="wrap"><span className="eyebrow light">Meet Aerial Vantage</span><h1><Kinetic text="A *drone airline* with a data brain." /></h1>
        <p>Founded in 2021, Aerial Vantage provides data acquisition and analytics with a small, agile team. Headquartered at the MSU Technology Innovation Center in East Lansing, Michigan.</p></div></section>

      <section className="sec">
        <div className="wrap">
          <Reveal><span className="eyebrow">Values</span><h2 className="h2"><Kinetic text="What we *stand* for." /></h2></Reveal>
          <ul className="vals">{VALUES.map((v, n) => <Reveal key={v} delay={n * 60}><li><b>0{n + 1}</b>{v}</li></Reveal>)}</ul>
        </div>
      </section>

      <section className="sec ice">
        <div className="wrap">
          <Reveal><span className="eyebrow">Leadership</span><h2 className="h2"><Kinetic text="Decades in aviation, *data* and drones." /></h2></Reveal>
          <div className="team">{TEAM.map((p, n) => (
            <Reveal key={p.n} delay={n * 80}><Spot className="pcard"><span className="av">{p.n.split(" ").map((s) => s[0]).join("")}</span><h3>{p.n}</h3><b>{p.r}</b><p>{p.b}</p></Spot></Reveal>
          ))}</div>
        </div>
      </section>

      <section className="sec" id="news">
        <div className="wrap split">
          <Reveal><span className="eyebrow">News</span><h2 className="h2"><Kinetic text="Latest from *Aerial Vantage.*" /></h2></Reveal>
          <Reveal delay={100}><ul className="news">{NEWS.map((n) => (<li key={n.u}><a href={n.u} target="_blank" rel="noreferrer"><time>{n.d}</time><span>{n.t}</span><Ico name="arrow" size={18} /></a></li>))}</ul></Reveal>
        </div>
      </section>

      <section className="cta"><div className="wrap cta-in"><div><h2><Kinetic text="Let&apos;s *talk.*" /></h2><p>Light on our feet, ready to pivot with you.</p></div><Link className="btn btn-w" href="/contact">Contact us <Ico name="arrow" size={18} /></Link></div></section>
    </>
  );
}
