import type { Metadata } from "next";
import Ico from "@/components/Ico";
import { ContactForm, MovePlanner } from "@/components/Interactive";
import { Reveal } from "@/components/Motion";
import { PageHero } from "@/components/Sections";
import { SITE } from "@/lib/data";

export const metadata: Metadata = { title: "Contact | Shah Movers", description: "Get in touch with Shah Movers in Jebel Ali, Dubai. We work 24 hours a day, 7 days a week." };

export default function Contact() {
  return (
    <main>
      <PageHero eyebrow="Contact" title="Get in touch *with us.*" lead="We work 24 hours a day, 7 days a week." />
      <section className="sec">
        <div className="wrap cgrid">
          <Reveal><div className="cinfo"><h3>Contact details</h3>
            <a href={`tel:${SITE.telOffice}`}><span><Ico name="phone" size={20} /></span><div><small>Office</small><b>{SITE.office}</b></div></a>
            <a href={`tel:${SITE.tel1}`}><span><Ico name="phone" size={20} /></span><div><small>Mobile</small><b>{SITE.mob1}</b></div></a>
            <a href={`tel:${SITE.tel2}`}><span><Ico name="phone" size={20} /></span><div><small>Mobile</small><b>{SITE.mob2}</b></div></a>
            <a href={SITE.wa} target="_blank" rel="noopener"><span><Ico name="chat" size={20} /></span><div><small>WhatsApp</small><b>Chat with us</b></div></a>
            <a href={`mailto:${SITE.email}`}><span><Ico name="mail" size={20} /></span><div><small>Email</small><b>{SITE.email}</b></div></a>
            <a href={SITE.map} target="_blank" rel="noopener"><span><Ico name="pin" size={20} /></span><div><small>Warehouse</small><b>{SITE.address}</b></div></a>
          </div></Reveal>
          <Reveal delay={100}><div className="cbox"><h3>Send an enquiry</h3><ContactForm /></div></Reveal>
        </div>
      </section>
      <section className="sec tint" id="plan"><div className="wrap"><Reveal className="head"><span className="eyebrow">Plan your move</span><h2 className="h2">Build your move, get your quote.</h2></Reveal><Reveal><MovePlanner /></Reveal></div></section>
    </main>
  );
}
