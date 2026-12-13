import Icon from "@/components/Icon";
import { Reveal } from "@/components/Motion";
import { ADDRESS, CITIES, WA } from "@/lib/data";

export const metadata = { title: "Locations | Revivo" };

export default function Locations() {
  return (
    <main>
      <section className="ph"><div className="wrap"><span className="eyebrow">Locations</span><h1>Find Revivo near you</h1><p>Serving Gurgaon, Delhi, Noida and Hyderabad, and growing.</p></div></section>
      <section className="sec" style={{ paddingTop: 30 }}>
        <div className="wrap">
          <div className="whys" style={{ gridTemplateColumns: "repeat(4,1fr)" }}>{CITIES.map((c) => (
            <Reveal key={c}><a className="wy loc" href={WA(`Hi Revivo, I would like a pickup in ${c}.`)} target="_blank" rel="noreferrer"><Icon name="pin" size={34} /><h4>{c}</h4><p>Book a pickup in {c} →</p></a></Reveal>
          ))}</div>
          <div className="ci" style={{ marginTop: 30 }}><Icon name="pin" /><span><b>Flagship store</b><small>{ADDRESS}</small></span></div>
        </div>
      </section>
    </main>
  );
}
