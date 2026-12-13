import Icon from "@/components/Icon";
import { EnquiryForm } from "@/components/Interactive";
import { Reveal } from "@/components/Motion";

export const metadata = { title: "Distributors | Cremmjoy" };

export default function Dist() {
  return (
    <main>
      <section className="ph"><div className="wrap"><span className="eyebrow">Distributors &amp; agents</span><h1>Sell the machine operators have been waiting for</h1><p>Interested in selling or distributing Cremmjoy? Tell us about your organisation.</p></div></section>
      <section className="sec" style={{ paddingTop: 30 }}>
        <div className="wrap cgrid">
          <Reveal><ul className="feat dk">
            <li><Icon name="globe" /><div><b>A differentiated product</b><span>The only soft-serve approach that removes disassembly and cleaning.</span></div></li>
            <li><Icon name="award" /><div><b>Patent-protected</b><span>Backed by US and international patents.</span></div></li>
            <li><Icon name="users" /><div><b>Industry-connected</b><span>Members of MAFSI, FEDA and the North American Ice Cream Association.</span></div></li>
          </ul></Reveal>
          <Reveal delay={100}><EnquiryForm distributor /></Reveal>
        </div>
      </section>
    </main>
  );
}
