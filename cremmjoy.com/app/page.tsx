import Image from "next/image";
import Link from "next/link";
import Icon from "@/components/Icon";
import HeroSlider from "@/components/HeroSlider";
import { DragCompare, Faq, ProductTabs, RoiCalc, StatBlock } from "@/components/Interactive";
import { Kinetic, ScrollSteps, Spot } from "@/components/Modern";
import { Reveal } from "@/components/Motion";
import { STEPS, TEAM } from "@/lib/data";

const MQ = ["No disassembly", "No cleaning", "Safer soft serve", "Switch flavours in minutes", "Patented", "More uptime"];

export default function Home() {
  return (
    <main>
      <section className="hero2"><HeroSlider /></section>

      <div className="marq" aria-hidden="true"><div className="marq-t">{[...MQ, ...MQ, ...MQ].map((t, i) => <span key={i}>{t}<i /></span>)}</div></div>

      <section className="assoc">
        <div className="wrap"><span>Proud member of</span><div className="alogos"><Image src="/img/mafsi.png" alt="MAFSI" width={180} height={63} /><Image src="/img/feda.png" alt="FEDA" width={180} height={74} /><Image src="/img/naica.png" alt="North American Ice Cream Association" width={180} height={60} /></div></div>
      </section>

      <section className="sec">
        <div className="wrap">
          <Reveal><div className="head"><span className="eyebrow">Why Cremmjoy</span><h2>Conventional machines are a daily chore. Not anymore.</h2><p>Traditional soft serve uses a 180-year-old freezing process that must be disassembled, cleaned and sanitised regularly. Cremmjoy ends the routine.</p></div></Reveal>
          <div className="bento">
            <Spot className="bx b1"><span className="bx-k">Yearly cleaning cost</span><b className="bx-big">$10,000<i>+</i></b><p>per conventional machine, in labour, supplies, wasted product and lost sales. Cremmjoy eliminates it.</p></Spot>
            <Spot className="bx b2"><svg className="gear" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="10" /><path d="M32 6v8M32 50v8M6 32h8M50 32h8M13.600 13.600l5.600 5.600M44.800 44.800l5.600 5.600M13.600 50.400l5.600-5.600M44.800 19.200l5.600-5.600" /><path className="slash" d="M8 56L56 8" /></svg><h4>No disassembly</h4><p>No teardown. Ever.</p></Spot>
            <Spot className="bx b3"><Icon name="shield" size={34} /><h4>Safer to eat</h4><p>Mix never touches mechanical parts.</p></Spot>
            <Spot className="bx b4"><div className="chips">{["Vanilla", "Strawberry", "Frozen yogurt", "Slush", "Daiquiri", "Blue raspberry"].map((c, i) => <em key={c} style={{ animationDelay: `${i * 0.5}s` }}>{c}</em>)}</div><h4>Switch in minutes</h4><p>Ice cream, frozen yogurt and frozen beverages from one machine.</p></Spot>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap narrow"><Reveal><div className="head"><span className="eyebrow">See the difference</span><h2>Drag to compare</h2></div></Reveal><Reveal><DragCompare /></Reveal></div>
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

      <section className="sec ice" id="menu">
        <div className="wrap"><Reveal><div className="head"><span className="eyebrow">One machine, endless menus</span><h2>Soft serve, yogurt, frozen drinks</h2><p>Switch mix types in minutes and serve more of what your customers want.</p></div></Reveal><Reveal><ProductTabs /></Reveal></div>
      </section>

      <section className="sec" id="savings">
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
