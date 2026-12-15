import type { Metadata } from "next";
import Image from "next/image";
import Ico from "@/components/Ico";
import { ContactForm } from "@/components/Interactive";
import { PageHero, VisitCard } from "@/components/Sections";
import { SITE } from "@/lib/data";

export const metadata: Metadata = { title: "Contact | Fitout Bureau Interiors", description: "Call, WhatsApp or email Fitout Bureau Interiors in Al Quoz 3, Dubai for a free fit-out consultation." };

export default function Contact() {
  return (
    <main>
      <PageHero eyebrow="Contact" title={<>Let&rsquo;s talk <em>turnkey fit-out.</em></>} lead="We're here to answer your questions, discuss your project ideas and provide personalised solutions." />
      <section className="sec tight">
        <div className="wrap ct">
          <div>
            <span className="eyebrow mono">Get a free consultation</span>
            <h2 className="h2">Tell us about <em>the space.</em></h2>
            <ContactForm />
          </div>
          <aside>
            <div className="ct-i"><Image src="/img/c13.jpg" alt="Long corridor with timber floor and glass offices" fill sizes="(max-width:900px) 92vw, 460px" style={{ objectFit: "cover" }} /></div>
            <a className="ct-r" href={`tel:${SITE.tel}`}><Ico name="phone" size={20} /><span>{SITE.phone}<small className="mono">Call</small></span></a>
            <a className="ct-r" href={SITE.wa} target="_blank" rel="noopener"><Ico name="chat" size={20} /><span>{SITE.phone2}<small className="mono">WhatsApp</small></span></a>
            <a className="ct-r" href={`mailto:${SITE.email}`}><Ico name="mail" size={20} /><span>{SITE.email}<small className="mono">Email</small></span></a>
          </aside>
        </div>
      </section>
      <section className="sec paper2"><div className="wrap"><VisitCard /></div></section>
    </main>
  );
}
