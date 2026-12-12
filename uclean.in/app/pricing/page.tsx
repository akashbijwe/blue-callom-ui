import Image from "next/image";
import type { Metadata } from "next";
import { CityPicker } from "@/components/Forms";
import { CONTACT } from "@/lib/data";

export const metadata: Metadata = { title: "Pricing | UClean" };

export default function Pricing() {
  return (
    <>
      <section className="phero"><div className="wrap">
        <span className="eyebrow">Pricing list</span><h1 style={{ fontSize: "clamp(2.2rem,4.4vw,3.6rem)", maxWidth: 760 }}>Hassle-free laundry at affordable pricing</h1>
        <p className="lead" style={{ margin: "18px 0 32px" }}>We make laundry affordable by charging you per kilo and not per piece. Our monthly package pricing keeps your budget in check and saves you more money than doing it at home. Along with saving your money, we save your time!</p>
        <div className="rimg"><Image src="/img/pricing.webp" alt="Hassle-free laundry at affordable pricing" width={1349} height={390} priority /></div>
      </div></section>
      <section className="sec"><div className="wrap split">
        <div><span className="eyebrow">Find your rates</span><h2>Select your city</h2><p className="lead" style={{ margin: "14px 0 24px" }}>Pricing varies by city. Pick yours to see how to get today&apos;s list.</p><CityPicker /></div>
        <div className="grid" style={{ gap: 16 }}>
          {[["Pay per kilo", "Not per piece — outsourcing your laundry is cheaper than washing at home."], ["Save up to 20%", "With our laundry subscription packages on your monthly spend."], ["Transparent, upfront", "Dry-cleaning prices are declared up front — no surprises."]].map(([t, d]) => <div className="fact" key={t}><b style={{ fontSize: "1.2rem" }}>{t}</b><span>{d}</span></div>)}
          <a className="btn btn-primary" href={CONTACT.whatsapp} target="_blank" rel="noopener">Ask for today&apos;s price list on WhatsApp</a>
        </div>
      </div></section>
    </>
  );
}
