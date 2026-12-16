import Image from "next/image";
import Link from "next/link";
import Ico from "@/components/Ico";
import { Kinetic } from "@/components/Modern";
import { Reveal } from "@/components/Motion";
import { Estimator, Finder, HeroFinder, HeroTicket } from "@/components/Interactive";
import { CtaBand, HeadLease, InsightsRow, Marquee, Offices, ServiceIndex, Stats } from "@/components/Sections";
import { SITE } from "@/lib/data";

export default function Home() {
  return (
    <>
      <section className="hero">
        <Image className="hero-bg" src="/img/hero.jpg" alt="" fill priority sizes="100vw" />
        <div className="hero-shade" />
        <div className="hero-grid" aria-hidden="true" />
        <div className="wrap hero-g">
          <div className="hero-l">
            <p className="mono eyebrow lt">Commercial real estate / Dubai + Sharjah / since {SITE.since}</p>
            <h1><Kinetic text="Premium offices and *industrial warehouses* in Dubai." /></h1>
            <p className="hero-p">Supporting MNCs and SMEs in securing the ideal space: leasing, sales, property management and project services under one roof.</p>
            <HeroFinder />
            <p className="hero-s">Also offices, showrooms, shops, labour camps and commercial plots. <Link href="/contact#enquire">Ask an advisor</Link></p>
          </div>
          <div className="hero-r"><HeroTicket /></div>
        </div>
      </section>
      <Marquee />

      <section className="sec">
        <div className="wrap">
          <Reveal>
            <div className="shead">
              <div><p className="mono eyebrow">Highlighted properties</p><h2 className="h2">Live from the<br />RedRock listings.</h2></div>
              <p className="lead dk">Real units, with the size, location and AED per sqft shown on redrockre.ae. Tap a listing for its full specification and the advisor contact.</p>
            </div>
          </Reveal>
          <Finder limit={6} />
        </div>
      </section>

      <Stats />

      <section className="sec">
        <div className="wrap two">
          <div className="sticky-l">
            <Reveal>
              <p className="mono eyebrow">Services</p>
              <h2 className="h2">End-to-end property care.</h2>
              <p className="lead dk">Maximising value, minimising hassle. From marketing and tenant due diligence to technical works and capital-markets advice.</p>
              <Link href="/services" className="btn btn-k">All services <Ico name="arrow" size={18} /></Link>
            </Reveal>
          </div>
          <Reveal><ServiceIndex group="property" /></Reveal>
        </div>
      </section>

      <HeadLease />

      <section className="sec est-sec">
        <div className="wrap">
          <Reveal>
            <div className="shead">
              <div><p className="mono eyebrow">Plan your space</p><h2 className="h2">What might it cost?</h2></div>
              <p className="lead dk">A quick back-of-envelope using the rates in the current listings. A starting point for the conversation, not a quote.</p>
            </div>
          </Reveal>
          <Reveal><Estimator /></Reveal>
        </div>
      </section>

      <section className="sec ink">
        <div className="wrap">
          <Reveal>
            <div className="shead">
              <div><p className="mono eyebrow lt">Insights</p><h2 className="h2 lt">Market notes from the team.</h2></div>
              <Link href="/insights" className="btn btn-gl">All insights <Ico name="arrow" size={18} /></Link>
            </div>
          </Reveal>
          <InsightsRow />
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <Reveal><div className="shead"><div><p className="mono eyebrow">Visit us</p><h2 className="h2">Two offices.</h2></div></div></Reveal>
          <Offices />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
