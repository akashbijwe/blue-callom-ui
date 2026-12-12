import Image from "next/image";
import Icon from "@/components/Icon";
import { CountUp, Reveal } from "@/components/Motion";
import { CompareToggle } from "@/components/Interactive";
import { STATS, WA } from "@/lib/data";

export const metadata = { title: "About | Clezo Express Laundry" };

export default function About() {
  return (
    <main>
      <section className="page-h"><div className="wrap hgrid">
        <div><span className="eyebrow">6 years of eco-safe care</span><h1>Caring for what matters most</h1>
          <p className="lead">For over six years, Clezo has combined eco-friendly hydrocarbon dry cleaning with neighbourhood trust, protecting your favourite outfits, footwear and home fabrics across five centres in Thane and Pune.</p>
          <a className="btn btn-primary" href={WA("Hi Clezo, I would like to book a free doorstep pickup.")} target="_blank" rel="noreferrer">Book free doorstep pickup</a></div>
        <div className="svc-vis"><Image src="/img/basket.webp" alt="Laundry basket" fill sizes="(max-width:900px) 90vw, 480px" style={{ objectFit: "cover" }} priority /></div>
      </div></section>
      <section className="sec"><div className="wrap narrow">
        <Reveal><span className="eyebrow">The heart behind Clezo</span><h2>Memories deserve gentler fabric care</h2>
          <p className="body">Every garment in your wardrobe carries a moment you never want to lose: the Paithani saree draped at a family wedding, the bridal lehenga stored in your trousseau, the blazer worn to your biggest presentation, or the plush teddy bear your child hugs to sleep. When we started Clezo six years ago, we saw how conventional chemical washes dulled delicate zari, weakened fine threads and left harsh odours behind. We built Clezo around a simpler, kinder promise: to treat every item with the same care you would at home, using odourless, PERC-free hydrocarbon dry cleaning, soft water and precision hand finishing.</p></Reveal>
      </div></section>
      <section className="stats"><div className="wrap sgrid">{STATS.map((x) => <div className="st" key={x.l}><b>{x.pre ? "₹" : ""}<CountUp to={x.n} suffix={x.s} /></b><span>{x.pre ? "Free pickup above" : x.l}</span></div>)}</div></section>
      <section className="sec navy"><div className="wrap hgrid">
        <Reveal><span className="eyebrow">PERC-free, eco-safe technology</span><h2>Gentler on fabrics and skin</h2><p className="sub">Ordinary dry cleaning relies on harsh petrochemical solvents that strip natural softness from silk, wool and leather. Clezo uses advanced, biodegradable hydrocarbon dry cleaning.</p>
          <ul className="feat"><li><Icon name="leaf" /><div><b>Zero harsh chemical odours</b><span>Clothes return smelling fresh and clean.</span></div></li><li><Icon name="star" /><div><b>True colour &amp; zari protection</b><span>Lifts haldi, oil and party spills; embroidery, sequins and dyes stay vibrant.</span></div></li><li><Icon name="check" /><div><b>Shrink-free, soft-touch finish</b><span>Controlled-temperature cycles and individual wash drums preserve drape and fit.</span></div></li></ul></Reveal>
        <Reveal delay={100}><CompareToggle /></Reveal>
      </div></section>
    </main>
  );
}
