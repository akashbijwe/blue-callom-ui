import Link from "next/link";
import { CompareToggle, Faq, ProductTabs, RoiCalc } from "@/components/Interactive";
import { ScrollSteps } from "@/components/Modern";
import { Reveal } from "@/components/Motion";
import { STEPS } from "@/lib/data";

export const metadata = { title: "Technology | Cremmjoy" };

export default function Tech() {
  return (
    <main>
      <section className="ph"><div className="wrap"><span className="eyebrow">Technology</span><h1>A patented process that keeps the machine clean</h1><p>A patented freezing process and specially designed disposable packaging keep the liquid mix separate from the machine&apos;s mechanical parts.</p></div></section>
      <section className="sec" style={{ paddingTop: 30 }}>
        <div className="wrap proc"><div className="stick"><Reveal><span className="eyebrow">How it works</span><h2>Four steps, zero teardown</h2><p className="muted-l">No disassembly. No cleaning. No sanitising of the product path.</p></Reveal></div><ScrollSteps steps={STEPS} /></div>
      </section>
      <section className="sec ice"><div className="wrap split"><Reveal><span className="eyebrow">Compare</span><h2>Cremmjoy vs. conventional</h2><p className="muted-l">Conventional cleaning costs operators $10,000 or more per machine each year. See what changes.</p></Reveal><Reveal delay={100}><CompareToggle /></Reveal></div></section>
      <section className="sec"><div className="wrap"><Reveal><div className="roi-wrap"><RoiCalc /></div></Reveal></div></section>
      <section className="sec ice"><div className="wrap"><Reveal><div className="head"><span className="eyebrow">Menu flexibility</span><h2>Change what you serve in minutes</h2></div></Reveal><ProductTabs /></div></section>
      <section className="sec"><div className="wrap narrow"><Reveal><div className="head"><h2>Questions about the technology</h2></div></Reveal><Faq /><div style={{ textAlign: "center", marginTop: 30 }}><Link className="btn btn-primary" href="/contact?i=machine">Talk to a representative</Link></div></div></section>
    </main>
  );
}
