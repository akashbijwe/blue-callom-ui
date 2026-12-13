import Image from "next/image";
import Icon from "@/components/Icon";
import { Reveal } from "@/components/Motion";
import { SERVICES, WA } from "@/lib/data";

export const metadata = { title: "Services | Revivo" };

export default function Services() {
  return (
    <main>
      <section className="ph"><div className="wrap"><span className="eyebrow">Our services</span><h1>Everything your wardrobe and home needs</h1><p>Dry cleaning, laundry, steam press, shoes, carpets and more, with free pickup and drop.</p></div></section>
      <section className="sec" style={{ paddingTop: 30 }}>
        <div className="wrap">
          {SERVICES.map((s) => (
            <Reveal key={s.slug}>
              <div className="srow" id={s.slug}>
                <div className="smedia">{s.img ? <Image src={`/img/${s.img}.webp`} alt={s.name} fill sizes="(max-width:900px) 100vw,540px" style={{ objectFit: "cover" }} /> : <div className="sp-ic"><Icon name={s.icon} size={140} stroke={1} /></div>}</div>
                <div>
                  <span className="chip">{s.tag}</span><h3>{s.name}</h3><p>{s.blurb}</p>
                  <ul className="ticks" style={{ marginBottom: 22 }}>{s.points.map((p) => <li key={p}><Icon name="check" size={18} />{p}</li>)}</ul>
                  <div className="cta"><a className="btn btn-primary" href={WA(`Hi Revivo, I would like to book ${s.name}.`)} target="_blank" rel="noreferrer">Book {s.name}</a>{s.from ? <span className="pr" style={{ alignSelf: "center" }}><b style={{ fontSize: "1.3rem" }}>from {s.from}</b></span> : null}</div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </main>
  );
}
