import Image from "next/image";
import Link from "next/link";
import Ico from "@/components/Ico";
import { Kinetic, Spot } from "@/components/Modern";
import { Reveal } from "@/components/Motion";
import { COMMITMENTS, NSF_URL, SAFEGUARDS } from "@/lib/data";

export const metadata = { title: "Security & compliance | SMARTCharts", description: "HIPAA, SOC 2, encryption, role-based access and Business Associate Agreements." };

export default function Page() {
  return (
    <>
      <section className="phero"><div className="wrap"><span className="eyebrow">Customer commitment</span><h1><Kinetic text="Healthcare data, *handled with care.*" /></h1>
        <p>Our commitments to every customer on security, privacy, availability, transparency and responsible AI.</p></div></section>
      <section className="sec">
        <div className="wrap">
          <div className="feats five">{COMMITMENTS.map((c, n) => <Reveal key={c.t} delay={n * 60}><Spot className="fcard"><span className="fi"><Ico name={c.i} size={24} /></span><h3>{c.t}</h3><p>{c.d}</p></Spot></Reveal>)}</div>
        </div>
      </section>
      <section className="sec tint">
        <div className="wrap split">
          <Reveal><span className="eyebrow">Safeguards</span><h2 className="h2"><Kinetic text="How we *protect* PHI." /></h2>
            <ul className="ticks">{SAFEGUARDS.map((s) => <li key={s}>{s}</li>)}</ul></Reveal>
          <Reveal delay={100}><div className="badges3"><Image src="/img/soc.png" alt="AICPA SOC" width={359} height={357} /><a href={NSF_URL} target="_blank" rel="noreferrer"><Image src="/img/nsf.png" alt="National Science Foundation" width={928} height={522} /></a></div>
            <p className="fine">Policies last updated October 20, 2025. Read the full Privacy Policy, Terms of Service and Customer Commitment on mysmartcharts.com.</p></Reveal>
        </div>
      </section>
      <section className="cta"><div className="wrap cta-in"><div><h2><Kinetic text="Questions about *security?*" /></h2><p>Ask us during your discovery call.</p></div><Link className="btn btn-w" href="/contact">Contact us <Ico name="arrow" size={18} /></Link></div></section>
    </>
  );
}
