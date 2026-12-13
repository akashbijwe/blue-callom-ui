import Image from "next/image";
import Link from "next/link";
import Icon from "@/components/Icon";
import { CompareToggle, Faq, ProductTabs, RoiCalc, StatBlock } from "@/components/Interactive";
import { Kinetic, ScrollSteps, Spot } from "@/components/Modern";
import { Reveal } from "@/components/Motion";
import { STEPS, TEAM } from "@/lib/data";

export default function Home() {
  return (
    <main>
      <section className="hero">
        <div className="wrap hgrid">
          <div>
            <span className="pill"><i /> Patented soft serve technology</span>
            <h1><Kinetic text="Perfect soft serve. No *hassles." /></h1>
            <p className="lead">Soft-serve and frozen-drink machines that need no disassembly and no cleaning. Safer product, more uptime, more revenue.</p>
            <div className="cta"><Link className="btn btn-primary" href="/contact?i=machine">I want Cremmjoy <Icon name="arrow" size={18} /></Link><Link className="btn btn-line" href="/technology">See how it works</Link></div>
            <ul className="trustline"><li><Icon name="shield" size={17} />US &amp; international patents</li><li><Icon name="check" size={17} />Member: MAFSI · FEDA · NAICA</li></ul>
          </div>
          <div className="hero-vis">
            <div className="orb" />
            <div className="mach"><Image src="/img/machine.webp" alt="Cremmjoy Gen 3 soft serve machine" fill sizes="(max-width:900px) 70vw,380px" priority style={{ objectFit: "cover" }} /></div>
            <div className="conec"><Image src="/img/cone.webp" alt="Cremmjoy vanilla soft serve cone" fill sizes="200px" style={{ objectFit: "cover" }} /></div>
            <div className="fc f1"><Icon name="shield" /><span><small>Disassembly</small><b>None required</b></span></div>
            <div className="fc f2"><Icon name="bolt" /><span><small>Flavour change</small><b>In minutes</b></span></div>
            <svg className="ring" viewBox="0 0 140 140" aria-hidden="true"><defs><path id="c" d="M70 70m-52 0a52 52 0 1 1 104 0a52 52 0 1 1-104 0" /></defs><text><textPath href="#c">PATENTED · NO CLEANING · NO TEARDOWN ·</textPath></text></svg>
            <span className="ring-dot"><Icon name="swirl" size={34} /></span>
          </div>
        </div>
      </section>

      <section className="assoc">
        <div className="wrap"><span>Proud member of</span><div className="alogos"><Image src="/img/mafsi.png" alt="MAFSI" width={180} height={63} /><Image src="/img/feda.png" alt="FEDA" width={180} height={74} /><Image src="/img/naica.png" alt="North American Ice Cream Association" width={180} height={60} /></div></div>
      </section>

      <section className="sec">
        <div className="wrap split">
          <Reveal>
            <span className="eyebrow">The problem</span><h2>Conventional machines are a daily chore</h2>
            <p className="muted-l">Traditional soft-serve machines use a 180-year-old freezing process. They must be disassembled, cleaned and sanitised regularly to prevent microbial and allergen contamination, costing time, product and sales.</p>
            <ul className="feat">
              <li><Icon name="clock" /><div><b>Less downtime</b><span>No teardown means more hours serving customers.</span></div></li>
              <li><Icon name="dollar" /><div><b>Lower cost</b><span>Cut cleaning labour, supplies and wasted product.</span></div></li>
              <li><Icon name="shield" /><div><b>Safer to eat</b><span>The mix never touches the machine&apos;s mechanical parts.</span></div></li>
            </ul>
          </Reveal>
          <Reveal delay={120}><CompareToggle /></Reveal>
        </div>
      </section>

      <section className="sec dark">
        <div className="wrap"><Reveal><div className="head"><span className="eyebrow">By the numbers</span><h2>A smarter way to make soft serve</h2></div></Reveal><StatBlock /></div>
      </section>

      <section className="sec">
        <div className="wrap proc">
          <div className="stick">
            <Reveal><span className="eyebrow">How it works</span><h2>Sealed. Frozen. Served.</h2><p className="muted-l">Specially designed disposable packaging keeps the liquid mix away from the machine&apos;s mechanical parts, from the first reservoir to the final dispense.</p><Link className="btn btn-line" href="/technology">Explore the technology</Link></Reveal>
          </div>
          <ScrollSteps steps={STEPS} />
        </div>
      </section>

      <section className="sec ice">
        <div className="wrap"><Reveal><div className="head"><span className="eyebrow">One machine, endless menus</span><h2>Soft serve, yogurt, frozen drinks</h2><p>Switch mix types in minutes and serve more of what your customers want.</p></div></Reveal><Reveal><ProductTabs /></Reveal></div>
      </section>

      <section className="sec">
        <div className="wrap"><Reveal><div className="roi-wrap"><RoiCalc /></div></Reveal></div>
      </section>

      <section className="sec ice">
        <div className="wrap mach-sec">
          <Reveal><div className="bigm"><Image src="/img/machine.webp" alt="Cremmjoy Gen 3" fill sizes="(max-width:900px) 80vw,420px" style={{ objectFit: "cover" }} /></div></Reveal>
          <Reveal delay={100}>
            <span className="eyebrow">Meet the machine</span><h2>Cremmjoy Gen 3</h2>
            <p className="muted-l">Our third-generation machine delivers premium ice cream, frozen yogurt and frozen beverages with virtually none of the downtime of conventional soft serve.</p>
            <ul className="ticks"><li><Icon name="check" size={18} />Patented freezing process</li><li><Icon name="check" size={18} />Disposable packaging keeps mix and machine apart</li><li><Icon name="check" size={18} />No disassembly, cleaning or sanitising</li><li><Icon name="check" size={18} />Change flavours and mix types in minutes</li></ul>
            <div className="cta" style={{ marginTop: 24 }}><Link className="btn btn-primary" href="/contact?i=machine">Request specs &amp; pricing</Link><Link className="btn btn-line" href="/distributors">Become a distributor</Link></div>
          </Reveal>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <Reveal><div className="head"><span className="eyebrow">The team</span><h2>Engineers who reinvented soft serve</h2><p>Born in Baton Rouge from an applied R&amp;D firm and around 60 patents.</p></div></Reveal>
          <div className="team">{TEAM.slice(0, 4).map((t) => (
            <Spot key={t.n} className="tm"><div className="tm-i"><Image src={`/img/${t.img}.webp`} alt={t.n} fill sizes="260px" style={{ objectFit: "cover" }} /></div><h4>{t.n}</h4><p>{t.r}</p></Spot>
          ))}</div>
          <div style={{ textAlign: "center", marginTop: 30 }}><Link className="btn btn-line" href="/about">Meet the whole team</Link></div>
        </div>
      </section>

      <section className="sec ice"><div className="wrap narrow"><Reveal><div className="head"><span className="eyebrow">FAQ</span><h2>Common questions</h2></div></Reveal><Faq /></div></section>

      <section className="sec">
        <div className="wrap"><Reveal><div className="ctab"><h2>Ready to retire the teardown?</h2><p>Tell us about your operation and a Cremmjoy representative will reach out as soon as possible.</p><div className="cta"><Link className="btn btn-white" href="/contact?i=machine">I want Cremmjoy</Link><Link className="btn btn-ghost" href="/distributors">Sell Cremmjoy</Link></div></div></Reveal></div>
      </section>
    </main>
  );
}
