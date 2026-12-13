import Image from "next/image";
import Link from "next/link";
import Icon from "@/components/Icon";
import { Kinetic, Spot } from "@/components/Modern";
import { Reveal } from "@/components/Motion";
import { TURNKEY, WHY } from "@/lib/data";

export const metadata = { title: "Why E3 | E3 Energy Solution", description: "Turnkey, one-stop pipeline remediation from budget pricing to return to service." };

export default function Page() {
  return (
    <>
      <section className="phero"><div className="wrap"><span className="eyebrow light">What sets us apart</span><h1><Kinetic text="Turnkey. *One stop." /></h1>
        <p>Operators struggle to get budget numbers for pipe-in-pipe because the scope isn&apos;t clear: bell holes, prep, equipment, who pulls the pipe. E3 answers all of it.</p></div></section>

      <section className="sec">
        <div className="wrap split">
          <Reveal>
            <span className="eyebrow">Take as much or as little as you need</span>
            <h2 className="h2"><Kinetic text="From wireline to *full turnkey." /></h2>
            <ul className="chips col">{TURNKEY.map((t) => <li key={t}><Icon name="check" /> {t}</li>)}</ul>
          </Reveal>
          <Reveal delay={100}><div className="photo tall"><Image src="/img/apart1.jpg" alt="E3 field crew" fill sizes="(max-width:900px) 100vw, 50vw" style={{ objectFit: "cover" }} priority /></div></Reveal>
        </div>
      </section>

      <section className="sec ice">
        <div className="wrap">
          <Reveal><span className="eyebrow">The E3 difference</span><h2 className="h2"><Kinetic text="Six reasons operators *call us." /></h2></Reveal>
          <div className="grid3">{WHY.map((w, n) => <Reveal key={w.t} delay={n * 60}><Spot className="card"><span className="ic"><Icon name={w.i} /></span><h3>{w.t}</h3><p>{w.d}</p></Spot></Reveal>)}</div>
        </div>
      </section>

      <section className="cta"><div className="wrap cta-in"><h2><Kinetic text="Start with a *budget number." /></h2><p>Budgetary pricing quickly, then as much detail as you need.</p><Link className="btn btn-w" href="/contact?i=budget">Get budget pricing</Link></div></section>
    </>
  );
}
