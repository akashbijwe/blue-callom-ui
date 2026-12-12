import Image from "next/image";
import Tiers from "@/components/Tiers";
import { Reveal } from "@/components/Motion";
import { CityPrice, Savings } from "@/components/Forms";
import { WHATSAPP } from "@/lib/data";

export const metadata = { title: "Pricing & Offers | Tumbledry" };

const STEPS = [
  { t: "Recharge", d: "Pick a plan and recharge your account: ₹2,000, ₹5,000 or ₹10,000." },
  { t: "Order", d: "Book a free pickup by app, website or WhatsApp." },
  { t: "Save", d: "Enjoy 10%, 15% or 20% off on dry cleaning and steam ironing." },
];
const PERKS = [
  ["20%", "Flat off on your 1st order"], ["Free", "Pickup & delivery"], ["Free", "Softener, cuff & collar cleaning with laundry"], ["Free", "Moth proofing, minor repairs & button stitching with dry clean"],
];

export default function Pricing() {
  return (
    <main>
      <section className="hero2 ph">
        <div className="wrap hgrid">
          <div>
            <span className="pill">Flat 20% off on 1st order · Free pickup &amp; delivery</span>
            <h1>Pay less. <em>Get more.</em></h1>
            <p className="lead">Transparent laundry &amp; dry clean pricing, with membership plans that pay you back on every order.</p>
          </div>
          <div className="hero-art sm"><span className="blob b-g" /><span className="blob b-o" /><Image src="/img/Drycleaning-laundry-steam-ironing-Price-and-cost-list.webp" alt="Happy customer" width={500} height={500} className="hero-img" priority /></div>
        </div>
      </section>

      <section className="sec soft">
        <div className="wrap">
          <Reveal><div className="head center"><span className="eyebrow dark">Membership plans</span><h2>Recharge once. Save on every order.</h2></div></Reveal>
          <Reveal delay={100}><Tiers /></Reveal>
          <div className="steps3">{STEPS.map((s, i) => <Reveal key={s.t} delay={i * 80}><div className="s3"><span>{i + 1}</span><h4>{s.t}</h4><p>{s.d}</p></div></Reveal>)}</div>
        </div>
      </section>

      <section className="sec dark">
        <div className="wrap">
          <Reveal><div className="head"><span className="eyebrow">Savings calculator</span><h2>See what you could save</h2></div></Reveal>
          <Reveal delay={100}><Savings /></Reveal>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <Reveal><div className="head center"><span className="eyebrow dark">Included in every order</span><h2>The good stuff is free</h2></div></Reveal>
          <div className="perks">{PERKS.map(([a, b], i) => <Reveal key={b} delay={i * 70}><div className="perk"><b>{a}</b><span>{b}</span></div></Reveal>)}</div>
        </div>
      </section>

      <section className="sec green">
        <div className="wrap hgrid">
          <Reveal>
            <span className="eyebrow ink">Delivery</span><h2>Regular is free. Express is fast.</h2>
            <div className="dgrid">
              <div className="dcard2"><small>Regular delivery</small><b>Free</b><ul><li>Laundry · 48 hours</li><li>Dry clean · 72 hours</li><li>Shoe cleaning · 3–5 days</li></ul></div>
              <div className="dcard2 inv"><small>Express delivery</small><b>1.5× charges</b><ul><li>Same-day or next-day</li><li>Selected services</li></ul></div>
            </div>
          </Reveal>
          <Reveal delay={100}><CityPrice /></Reveal>
        </div>
      </section>

      <section className="sec dark">
        <div className="wrap center"><Reveal><h2>Need today&apos;s exact rates?</h2><p className="lead" style={{ margin: "0 auto 26px" }}>Message us and we will share the rate card for your city.</p><a className="btn btn-orange" href={WHATSAPP} target="_blank" rel="noreferrer">Chat on WhatsApp</a></Reveal></div>
      </section>
    </main>
  );
}
