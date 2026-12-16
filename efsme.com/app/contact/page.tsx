import type { Metadata } from "next";
import Ico from "@/components/Ico";
import { EnquiryForm, Faq } from "@/components/Interactive";
import { Reveal } from "@/components/Motion";
import { PageHero } from "@/components/Sections";
import { REGIONS, SITE } from "@/lib/data";

export const metadata: Metadata = { title: "Contact | EFS Facilities Services Group", description: "Contact EFS Facilities Services Group: head office in Dubai, +971 4 457 7500, efs.group@efsme.com, and country offices across MEASA." };

export default function Contact() {
  return (
    <main>
      <PageHero eyebrow="Contact us" title="Let’s *talk* facilities." lead="General enquiries, business opportunities and tendering, or your nearest EFS country office." img="/img/hq.jpg" />
      <section className="sec" id="enquire">
        <div className="wrap det">
          <Reveal>
            <span className="eyebrow dk">General enquiries</span>
            <h2 className="h2">Head office, <em>Dubai.</em></h2>
            <ul className="cl">
              <li><Ico name="pin" size={20} /><div><b>Address</b><a href={SITE.map} target="_blank" rel="noopener">{SITE.address}</a></div></li>
              <li><Ico name="phone" size={20} /><div><b>Phone</b><a href={`tel:${SITE.tel}`}>{SITE.phone}</a></div></li>
              <li><Ico name="mail" size={20} /><div><b>Email</b><a href={`mailto:${SITE.email}`}>{SITE.email}</a></div></li>
              <li><Ico name="doc" size={20} /><div><b>Business opportunities &amp; tendering</b><a href={`mailto:${SITE.bd}`}>{SITE.bd}</a></div></li>
              <li><Ico name="clock" size={20} /><div><b>Hours</b><span>{SITE.hours}</span></div></li>
            </ul>
          </Reveal>
          <Reveal delay={100}><div className="cbox"><h3>Send us a message</h3><EnquiryForm /></div></Reveal>
        </div>
      </section>

      <section className="sec paper">
        <div className="wrap">
          <Reveal className="head"><span className="eyebrow dk">Country offices</span><h2 className="h2">Find your <em>local team.</em></h2></Reveal>
          <div className="reg">
            {REGIONS.map((r) => (
              <Reveal key={r.r}>
                <div className="reg-c"><h3>{r.r}</h3><ul>{r.offices.map((o) => <li key={o.n}><span>{o.n}</span><a href={`mailto:${o.e}`}>{o.e}</a></li>)}</ul></div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap faqw">
          <Reveal><span className="eyebrow dk">FAQs</span><h2 className="h2">Quick <em>answers.</em></h2></Reveal>
          <Reveal delay={100}><Faq /></Reveal>
        </div>
      </section>
    </main>
  );
}
