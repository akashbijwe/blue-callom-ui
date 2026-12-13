import Image from "next/image";
import Icon from "@/components/Icon";
import { Reveal } from "@/components/Motion";
import { Coupon, Faq } from "@/components/Interactive";
import { APP_ANDROID, APP_IOS, OFFERS, OFFER_TERMS } from "@/lib/data";

export const metadata = { title: "Offers & Deals | Clezo Express Laundry" };

export default function Offers() {
  return (
    <main>
      <section className="page-h"><div className="wrap hgrid">
        <div><span className="eyebrow">Welcome offer</span><h1>Your first clean deserves 20% more care.</h1>
          <p className="lead">New to Clezo? Enjoy 20% off your first eligible order across participating laundry, dry cleaning and other eligible services.</p>
          <Coupon /><p className="muted">Evergreen welcome deal, no expiry. Redeem inside the Clezo app.</p>
          <div className="cta"><a className="btn btn-primary" href={APP_ANDROID} target="_blank" rel="noreferrer">Google Play</a><a className="btn btn-line" href={APP_IOS} target="_blank" rel="noreferrer">App Store</a></div></div>
        <div className="svc-vis plain"><Image src="/img/offer3d.webp" alt="Laundry illustration" fill sizes="(max-width:900px) 90vw, 480px" style={{ objectFit: "cover" }} /></div>
      </div></section>
      <section className="sec"><div className="wrap">
        <div className="head"><span className="eyebrow">Member rewards</span><h2>Four ways to save</h2></div>
        <div className="og4">{OFFERS.map((o, i) => <Reveal key={o.t} delay={i * 70}><div className="ocard"><span className="tagx">{o.tag}</span><h4>{o.t}</h4><p>{o.d}</p></div></Reveal>)}</div>
      </div></section>
      <section className="sec mist"><div className="wrap">
        <div className="head"><span className="eyebrow">General promotion policy</span><h2>Offer terms &amp; conditions</h2></div>
        <div className="terms">{OFFER_TERMS.map(([t, d]) => <div key={t}><Icon name="check" /><div><b>{t}</b><p>{d}</p></div></div>)}</div>
      </div></section>
      <section className="sec"><div className="wrap narrow"><div className="head"><span className="eyebrow">FAQs</span><h2>Questions about offers</h2></div><Faq limit={5} /></div></section>
    </main>
  );
}
