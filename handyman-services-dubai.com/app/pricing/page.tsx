import type { Metadata } from "next";
import Ico from "@/components/Ico";
import { Estimator } from "@/components/Interactive";
import { Reveal } from "@/components/Motion";
import { PageHead } from "@/components/Sections";
import { waLink } from "@/lib/data";

export const metadata: Metadata = { title: "Handyman prices in Dubai | AED 75 per hour | HMSD", description: "Hourly handyman rates from AED 75 per handyman per hour, with no call-out fee. Fixed prices for popular jobs. Estimate your labour cost." };

const FACTORS = [
  ["Job type", "Smaller tasks like fixing a leaking tap may have a flat rate, while complex repairs or custom carpentry might be priced hourly."],
  ["Wall surface and materials", "Gypsum or concrete, the fixings and the materials required all shape the quote."],
  ["Complexity and time", "Quick fixes like hanging shelves may be charged per job, larger tasks follow hourly handyman rates."],
  ["Urgency", "Urgent repairs needing immediate attention may include an emergency service fee."],
];

export default function Pricing() {
  return (
    <>
      <PageHead eyebrow="Handyman prices" title={<>Hourly or fixed. <span className="hl">Always clear.</span></>} lead="Pricing depends on the job type, wall surface, materials and how long the work takes. Prices are always clear before the visit, with no hidden fees." />
      <section className="sec navy">
        <div className="wrap split">
          <Reveal>
            <div>
              <span className="eyebrow lt">Hourly rate</span>
              <h2 className="h2">AED 75 per hour per handyman</h2>
              <ul className="ticks-l">
                <li><Ico name="check" size={18} /> Applies when booking two handymen for at least two hours (AED 300 total)</li>
                <li><Ico name="check" size={18} /> No call-out, travel or parking fees within Dubai</li>
                <li><Ico name="check" size={18} /> Pay only for actual working hours</li>
                <li><Ico name="check" size={18} /> Materials billed at market cost</li>
                <li><Ico name="check" size={18} /> Fixed prices available in advance for popular jobs such as TV mounting, curtain rods or shelves</li>
              </ul>
            </div>
          </Reveal>
          <Reveal delay={100}><Estimator /></Reveal>
        </div>
      </section>
      <section className="sec">
        <div className="wrap">
          <Reveal><div className="shead"><span className="eyebrow dk">What affects the price</span><h2 className="h2">Four things that move a quote.</h2></div></Reveal>
          <div className="why">{FACTORS.map(([t, d], i) => <Reveal key={t} delay={i * 70}><div className="wy"><span className="mono">0{i + 1}</span><h4>{t}</h4><p>{d}</p></div></Reveal>)}</div>
          <div className="cta" style={{ marginTop: 36 }}><a className="btn btn-m" href={waLink("Hi HMSD, please send me a price for my job.")} target="_blank" rel="noopener"><Ico name="chat" size={18} /> Ask for a fixed price</a></div>
        </div>
      </section>
    </>
  );
}
