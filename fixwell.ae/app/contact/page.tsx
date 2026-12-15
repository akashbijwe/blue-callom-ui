import type { Metadata } from "next";
import Ico from "@/components/Ico";
import { BookCard, ContactForm } from "@/components/Interactive";
import { Reveal } from "@/components/Motion";
import { PageHero } from "@/components/Sections";
import { SITE } from "@/lib/data";

export const metadata: Metadata = { title: "Contact | Fixwell", description: "Contact Fixwell Technical Services LLC in Dubai and Ajman. Monday to Saturday, 8:00 to 18:30." };

export default function Contact() {
  return (
    <main>
      <PageHero eyebrow="Contact us" title="Feel free to *contact us.*" lead="How can we help you? Your first consultation is free." />
      <section className="sec"><div className="wrap cgrid">
        <Reveal><div className="cinfo"><h3>Get in touch</h3>
          <a href={`tel:${SITE.tel}`}><span><Ico name="phone" size={20} /></span><div><small>Call now</small><b>{SITE.phone}</b></div></a>
          <a href={`mailto:${SITE.email}`}><span><Ico name="mail" size={20} /></span><div><small>E-mail</small><b>{SITE.email}</b></div></a>
          <a href={SITE.map} target="_blank" rel="noopener"><span><Ico name="pin" size={20} /></span><div><small>Dubai office</small><b>{SITE.address}</b></div></a>
          <div className="cinfo-h"><span><Ico name="pin" size={20} /></span><div><small>Ajman office</small><b>{SITE.address2}</b></div></div>
          <div className="cinfo-h"><span><Ico name="clock" size={20} /></span><div><small>Opening hours</small><b>{SITE.hours}</b></div></div>
        </div></Reveal>
        <Reveal delay={100}><div className="cbox"><h3>Send an enquiry</h3><ContactForm /></div></Reveal>
      </div></section>
      <section className="sec dk" id="book"><div className="wrap" style={{ maxWidth: 720 }}><Reveal><BookCard /></Reveal></div></section>
    </main>
  );
}
