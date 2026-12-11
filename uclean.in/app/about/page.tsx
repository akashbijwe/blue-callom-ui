import Image from "next/image";
import type { Metadata } from "next";
import { STATS } from "@/lib/data";

export const metadata: Metadata = { title: "About us | UClean" };

export default function About() {
  return (
    <>
      <section className="phero"><div className="wrap split">
        <div className="fade"><span className="eyebrow">About us</span><h1 style={{ fontSize: "clamp(2.2rem,4.4vw,3.6rem)" }}>Laundry belongs in a laundromat</h1>
          <p className="lead" style={{ marginTop: 18 }}>An average adult spends about 12,000 hours of their life cleaning and managing clothes. With UClean, it is easier — best-in-class laundry, dry cleaning and home cleaning at your doorstep.</p></div>
        <div className="rimg"><Image src="/img/About_us.webp" alt="UClean team inspecting a garment" width={1349} height={500} priority /></div>
      </div></section>

      <section className="sec"><div className="wrap split">
        <div><span className="eyebrow">Who we are</span><h2>India&apos;s largest laundry &amp; dry-cleaning chain</h2>
          <p className="lead" style={{ marginTop: 16 }}>UClean operates a network of over 700 mini laundromats across 200+ cities. Your nearest store offers live laundry, steam ironing and dry cleaning, with free home pick &amp; drop and a promise to deliver in under 24 hours*.</p></div>
        <div className="facts">{STATS.slice(0, 3).map((s) => <div className="fact" key={s.l}><b>{s.v}</b><span>{s.l}</span></div>)}</div>
      </div></section>

      <section className="sec soft"><div className="wrap">
        <div className="head center"><span className="eyebrow">Our promise</span><h2>Quality. Transparency. Speed.</h2></div>
        <div className="grid g3">
          {[["Quality", "Expert professionals handling your clothes with utmost care."], ["Transparency", "Neighbourhood live laundry stores offering service as you please."], ["Speed", "Shorter turnaround times, delivery within 24 hours of pick-up."]].map(([t, d]) => <div className="fact" key={t}><b style={{ fontSize: "1.3rem" }}>{t}</b><span>{d}</span></div>)}
        </div>
        <div className="grid g2" style={{ marginTop: 24 }}>
          <div className="fact"><span className="eyebrow">We aim</span><b style={{ fontSize: "1.25rem" }}>To provide all cleaning solutions on a click</b></div>
          <div className="fact"><span className="eyebrow">We aspire</span><b style={{ fontSize: "1.25rem" }}>To become India&apos;s largest and most preferred brand of cleaning services</b></div>
        </div>
      </div></section>

      <section className="sec"><div className="wrap">
        <div className="head"><span className="eyebrow">Leadership</span><h2>The team behind UClean</h2></div>
        <div className="grid" style={{ gap: 24 }}>
          <div className="person"><Image src="/img/man_img_11zon.webp" alt="Arunabh Sinha" width={220} height={220} /><div><small>Founder at UClean</small><h3 style={{ fontSize: "1.6rem" }}>Arunabh Sinha</h3>
            <p>An IIT Bombay graduate, Arunabh founded UClean in October 2016 with a single-minded vision to introduce the concept of laundromats in India and to organise the huge but highly unorganised laundry segment. He has been conferred the “Entrepreneur 35 Under 35” award by Entrepreneur Magazine, and is highly regarded as a growth specialist and an expert on franchising.</p></div></div>
          <div className="person"><Image src="/img/Gunjan_11zon.webp" alt="Gunjan Taneja" width={220} height={220} /><div><small>Director &amp; Member of Board</small><h3 style={{ fontSize: "1.6rem" }}>Gunjan Taneja</h3>
            <p>After her B.A. (Hons) Economics from Ramjas College, Delhi University, Gunjan started her career at 20 and found her calling at HCL Technologies before pivoting from market-entry strategy to marketing. At UClean she dedicates herself mostly to branding, marketing and product development.</p></div></div>
        </div>
      </div></section>
    </>
  );
}
