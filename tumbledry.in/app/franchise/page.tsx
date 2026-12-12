import Pic from "@/components/Pic";
import { LeadForm } from "@/components/Forms";
import { FRANCHISE } from "@/lib/data";

export const metadata = { title: "Get Franchise | Tumbledry" };

export default function Franchise() {
  return (
    <main>
      <section className="page-h"><div className="wrap hgrid"><div>
        <span className="eyebrow">1600+ stores · 650+ cities · 65% annual ROI</span>
        <h1>Join India&apos;s largest laundry &amp; dry clean chain</h1>
        <p className="lead">Invest in the laundry franchise business, India&apos;s 7th largest industry. 96% of it is still unorganised.</p></div>
        <Pic src="/img/store-front.png" alt="Tumbledry store" ratio="1/1" contain /></div></section>

      <section className="sec"><div className="wrap">
        <div className="head"><span className="eyebrow dark">Our franchise proposition</span><h2>Numbers that make the case</h2></div>
        <div className="fgrid2">{FRANCHISE.stats.map((s) => <div key={s.l} className="fstat"><b>{s.n}</b><span>{s.l}</span></div>)}</div>
        <p className="muted center">*Figures as published by Tumbledry; confirm with the franchise team.</p>
      </div></section>

      <section className="sec alt"><div className="wrap hgrid">
        <div><span className="eyebrow dark">Unmatched profitability</span><h2>Why laundry is a profitable franchise</h2>
          <div className="proof">{FRANCHISE.proof.map((p) => <div key={p.l}><b>{p.n}</b><span>{p.l}</span></div>)}</div></div>
        <div className="card extras"><h3>Unparalleled support to franchise</h3><ul className="checks">{FRANCHISE.support.map((s) => <li key={s}>{s}</li>)}</ul></div>
      </div></section>

      <section className="sec"><div className="wrap hgrid">
        <div><span className="eyebrow dark">Awards &amp; recognition</span><h2>Awarded as Best Laundry Franchise by CINET</h2>
          <ul className="checks">{FRANCHISE.awards.map((a) => <li key={a}>{a}</li>)}</ul></div>
        <LeadForm kind="franchise" />
      </div></section>
    </main>
  );
}
