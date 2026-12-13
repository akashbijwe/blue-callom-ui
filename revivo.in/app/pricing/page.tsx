import { Calculator, PriceTabs } from "@/components/Interactive";
import { Reveal } from "@/components/Motion";

export const metadata = { title: "Pricing | Revivo" };

export default function Pricing() {
  return (
    <main>
      <section className="ph"><div className="wrap"><span className="eyebrow">Pricing</span><h1>The most affordable way to look your best</h1><p>Indicative dry cleaning rates. Free pickup and drop on every order.</p></div></section>
      <section className="sec" style={{ paddingTop: 30 }}><div className="wrap narrow"><Reveal><PriceTabs /></Reveal></div></section>
      <section className="sec cream"><div className="wrap"><Reveal><div className="head"><span className="eyebrow">Estimator</span><h2>Build your order</h2></div></Reveal><Calculator /></div></section>
    </main>
  );
}
