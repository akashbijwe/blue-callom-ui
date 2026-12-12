import type { Metadata } from "next";
import { LeadForm } from "@/components/Forms";
import { STATS } from "@/lib/data";

export const metadata: Metadata = { title: "Franchise | UClean" };

const model: [string, string][] = [
  ["Typical store area", "250–300 sq. ft."], ["Set-up cost (incl. franchise fee)", "≈ ₹20 Lacs"], ["Franchise fee", "₹6 Lacs (+ taxes)"],
  ["Royalty", "7% of gross sales"], ["Average revenue per month", "₹3.5 to 4 Lacs"], ["Average profitability per month", "₹1.5 to 2 Lacs"], ["Gross profit", "70%"],
];

export default function Franchise() {
  return (
    <>
      <section className="phero"><div className="wrap split">
        <div className="fade"><span className="eyebrow">Franchise</span><h1 style={{ fontSize: "clamp(2.2rem,4.4vw,3.6rem)" }}>Own a UClean laundromat</h1>
          <p className="lead" style={{ marginTop: 18 }}>Join India&apos;s largest laundry and dry-cleaning chain — a high-ROI, low-risk, small-format business in a category that is still 96% unorganised.</p>
          <div className="trust">{STATS.slice(0, 3).map((s) => <div key={s.l}><b>{s.v}</b><span>{s.l}</span></div>)}</div></div>
        <LeadForm kind="franchise" />
      </div></section>

      <section className="sec"><div className="wrap">
        <div className="head"><span className="eyebrow">Laundry business potential</span><h2>A huge, under-served market</h2><p className="lead">India&apos;s laundry market is estimated at $35.83 Bn, with only 4.23% share of organised players.</p></div>
        <div className="grid g3">
          {[["Basic human need", "Everyone is a potential customer — even a day-old baby."], ["High purchase frequency", "A subscription-style model with very high repeat usage."], ["Saves money & time", "Outsourcing laundry is cheaper and faster than doing it at home."]].map(([t, d]) => <div className="fact" key={t}><b style={{ fontSize: "1.2rem" }}>{t}</b><span>{d}</span></div>)}
        </div>
      </div></section>

      <section className="sec soft"><div className="wrap split">
        <div><span className="eyebrow">Why invest with us</span><h2>Low-investment, small-format model</h2>
          <p className="lead" style={{ marginTop: 14 }}>The laundry industry is bigger than beauty &amp; wellness, fast food and diagnostic labs — and is now expected to explode like food delivery, UPI payments and online cabs. Our 24×7 support system helps you at every step.</p></div>
        <div className="tbl">{model.map(([k, v]) => <div key={k}><span>{k}</span><b>{v}</b></div>)}</div>
      </div></section>
    </>
  );
}
