import type { Metadata } from "next";
import Ico from "@/components/Ico";
import { ContactForm, ServiceExplorer } from "@/components/Interactive";
import { Reveal } from "@/components/Motion";
import { PageHero } from "@/components/Sections";
import { SITE } from "@/lib/data";

export const metadata: Metadata = { title: "Contact | Primex Technical Services", description: "Contact Primex Technical Services LLC in Al Quoz, Dubai for a free quotation." };

export default function Contact() {
  return (
    <main>
      <PageHero eyebrow="Contact us" title="Let’s plan your *project.*" lead="Tell us what you have in mind and get a free quotation." />
      <section className="sec" id="quote"><div className="wrap cgrid">
        <Reveal><div className="cinfo"><h3>Get in touch</h3>
          <a href={`tel:${SITE.tel}`}><span><Ico name="phone" size={20} /></span><div><small>Call us / WhatsApp</small><b>{SITE.phone}</b></div></a>
          <a href={`mailto:${SITE.email}`}><span><Ico name="mail" size={20} /></span><div><small>E-mail</small><b>{SITE.email}</b></div></a>
          <a href={SITE.map} target="_blank" rel="noopener"><span><Ico name="pin" size={20} /></span><div><small>Our location</small><b>{SITE.address}</b></div></a>
          <div className="cinfo-h"><span><Ico name="clock" size={20} /></span><div><small>Office hours</small><b>{SITE.hours}</b></div></div>
        </div></Reveal>
        <Reveal delay={100}><div className="cbox"><h3>Request a free quote</h3><ContactForm /></div></Reveal>
      </div></section>
      <section className="sec cream"><div className="wrap"><Reveal className="head"><span className="eyebrow dk">Or build your request</span><h2 className="h2">Pick the services you need</h2></Reveal><Reveal><ServiceExplorer /></Reveal></div></section>
    </main>
  );
}
