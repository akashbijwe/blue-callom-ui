import Image from "next/image";
import Icon from "@/components/Icon";
import { Reveal } from "@/components/Motion";
import { SERVICES, WA } from "@/lib/data";

export const metadata = { title: "Services | Fabrico" };

export default function Services() {
  return (
    <main>
      <section className="ph"><div className="wrap"><span className="eyebrow">Our services</span><h1>One chain, every kind of care</h1><p>From everyday wash and fold to wedding wear, shoes and curtains.</p></div></section>
      <section className="sec" style={{ paddingTop: 30 }}>
        <div className="wrap">
          {SERVICES.map((s) => (
            <Reveal key={s.slug}>
              <div className="srow" id={s.slug}>
                <div className="smedia">{s.img ? <Image src={`/img/${s.img}.png`} alt={s.name} fill sizes="(max-width:900px) 100vw,540px" className="contain" /> : <div className="sp-ic"><Icon name={s.icon} size={140} stroke={1} /></div>}</div>
                <div>
                  <span className="chip">{s.tag} · {s.time}</span><h3>{s.name}</h3><p>{s.blurb}</p>
                  <ul className="ticks" style={{ marginBottom: 22 }}>{s.points.map((p) => <li key={p}><Icon name="check" size={18} />{p}</li>)}</ul>
                  <div className="cta"><a className="btn btn-primary" href={WA(`Hi Fabrico, I would like to book ${s.name}.`)} target="_blank" rel="noreferrer">Book {s.name}</a>{s.from ? <span className="pr" style={{ alignSelf: "center" }}><b style={{ fontSize: "1.3rem" }}>from ₹{s.from}</b></span> : null}</div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </main>
  );
}
