import Image from "next/image";
import { Spot } from "@/components/Modern";
import { Reveal } from "@/components/Motion";
import { TEAM, TIMELINE } from "@/lib/data";

export const metadata = { title: "About | Cremmjoy" };

export default function About() {
  return (
    <main>
      <section className="ph"><div className="wrap"><span className="eyebrow">About Cremmjoy</span><h1>The better, safer way to make soft serve</h1><p>Founded in 2019 to commercialise soft serve technology developed at Inventherm, an applied R&amp;D firm in Baton Rouge, Louisiana.</p></div></section>
      <section className="sec" style={{ paddingTop: 30 }}>
        <div className="wrap">
          <div className="tl">{TIMELINE.map((t, i) => <Reveal key={t.y} delay={i * 70}><div className="tl-i"><b>{t.y}</b><h4>{t.t}</h4><p>{t.d}</p></div></Reveal>)}</div>
        </div>
      </section>
      <section className="sec ice">
        <div className="wrap"><Reveal><div className="head"><span className="eyebrow">Leadership &amp; engineering</span><h2>The people behind Cremmjoy</h2></div></Reveal>
          <div className="team t4">{TEAM.map((t) => (
            <Spot key={t.n} className="tm"><div className="tm-i"><Image src={`/img/${t.img}.webp`} alt={t.n} fill sizes="260px" style={{ objectFit: "cover" }} /></div><h4>{t.n}</h4><p>{t.r}</p>{t.b && <small>{t.b}</small>}</Spot>
          ))}</div>
        </div>
      </section>
    </main>
  );
}
