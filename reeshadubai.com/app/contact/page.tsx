import type { Metadata } from "next";
import Ico from "@/components/Ico";
import { ContactForm, TradeDesk } from "@/components/Interactive";
import { Reveal } from "@/components/Motion";
import { PageHero } from "@/components/Sections";
import { SITE } from "@/lib/data";

export const metadata: Metadata = { title: "Contact | Reesha General Trading", description: "Contact Reesha General Trading LLC in Oud Metha, Dubai. Monday to Saturday, 9 AM to 6 PM." };

export default function Contact() {
  return (
    <main>
      <PageHero eyebrow="Contact us" title="Let’s talk *trade.*" lead={`We have ${SITE.partners}+ global partners. Tell us what you need.`} />
      <section className="sec"><div className="wrap cgrid">
        <Reveal><div className="cinfo"><h3>Contact details</h3>
          <a href={`mailto:${SITE.email}`}><span><Ico name="mail" size={20} /></span><div><small>E-mail</small><b>{SITE.email}</b></div></a>
          <a href={`tel:${SITE.tel}`}><span><Ico name="phone" size={20} /></span><div><small>Contact number</small><b>{SITE.phone}</b></div></a>
          <a href={SITE.map} target="_blank" rel="noopener"><span><Ico name="pin" size={20} /></span><div><small>Address</small><b>{SITE.address}</b></div></a>
          <div className="cinfo-h"><span><Ico name="clock" size={20} /></span><div><small>Opening hours</small><b>{SITE.hours}</b></div></div>
        </div></Reveal>
        <Reveal delay={100}><div className="cbox"><h3>Write us a message</h3><ContactForm /></div></Reveal>
      </div></section>
      <section className="sec cream"><div className="wrap"><Reveal className="head"><span className="eyebrow dk">Trade enquiry</span><h2 className="h2">Build a product enquiry</h2></Reveal><Reveal><TradeDesk /></Reveal></div></section>
    </main>
  );
}
