import { Calculator, DeliveryToggle } from "@/components/Interactive";
import { Reveal } from "@/components/Motion";
import { FROM } from "@/lib/data";

export const metadata = { title: "Pricing | Fabrico" };

export default function Pricing() {
  return (
    <main>
      <section className="ph"><div className="wrap"><span className="eyebrow">Pricing</span><h1>Honest prices, free pickup above ₹349</h1><p>Prices vary by city. These are indicative starting rates; your nearest store confirms the final amount.</p></div></section>
      <section className="sec" style={{ paddingTop: 30 }}>
        <div className="wrap">
          <div className="pgrid">{FROM.map((p) => <Reveal key={p.n}><div className="pcard"><span>{p.n}</span><b>₹{p.p}</b><em>{p.u}</em></div></Reveal>)}</div>
        </div>
      </section>
      <section className="sec cream"><div className="wrap"><Reveal><div className="head"><span className="eyebrow">Estimator</span><h2>Build your order</h2><p>Add items and see when you unlock free pickup and delivery.</p></div></Reveal><Calculator /></div></section>
      <section className="sec dark"><div className="wrap narrow"><Reveal><div className="head"><span className="eyebrow">Delivery</span><h2>Regular or Express</h2></div><DeliveryToggle /></Reveal></div></section>
    </main>
  );
}
