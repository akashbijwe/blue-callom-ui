import type { Metadata } from "next";
import Ico from "@/components/Ico";
import { ContactForm, QuoteBuilder } from "@/components/Interactive";
import { Reveal } from "@/components/Motion";
import { PageHero } from "@/components/Sections";
import { SITE } from "@/lib/data";

export const metadata: Metadata = { title: "Contact | Verden Logistics", description: "Get in touch with Verden Logistics in Karama, Dubai for top-notch logistics services." };

export default function Contact() {
  return (
    <main>
      <PageHero eyebrow="Contact" title="Get in touch for *top-notch logistics.*" lead="Call, message or send us the details. We’ll revert as soon as possible." img="/img/c-yard.jpg" />
      <section className="sec">
        <div className="wrap cgrid">
          <Reveal>
            <div className="cinfo">
              <h3>Contact details</h3>
              <a href={`tel:${SITE.tel1}`}><span><Ico name="phone" size={20} /></span><div><small>Office</small><b>{SITE.phone1}</b></div></a>
              <a href={`tel:${SITE.tel2}`}><span><Ico name="phone" size={20} /></span><div><small>Mobile</small><b>{SITE.phone2}</b></div></a>
              <a href={SITE.whatsapp} target="_blank" rel="noopener"><span><Ico name="more" size={20} /></span><div><small>WhatsApp</small><b>Message us</b></div></a>
              <a href={`mailto:${SITE.email}`}><span><Ico name="mail" size={20} /></span><div><small>Email</small><b>{SITE.email}</b></div></a>
              <a href={SITE.map} target="_blank" rel="noopener"><span><Ico name="pin" size={20} /></span><div><small>Address</small><b>{SITE.address}</b></div></a>
            </div>
          </Reveal>
          <Reveal delay={100}><div className="cbox"><h3>Send an enquiry</h3><ContactForm /></div></Reveal>
        </div>
      </section>
      <section className="sec tint" id="quote">
        <div className="wrap split q-split">
          <Reveal><span className="eyebrow dk">Instant quote request</span><h2 className="h2">Tell us what you’re shipping.</h2><p className="lead dk">Five quick steps and we open your email app with everything filled in.</p></Reveal>
          <Reveal delay={100}><QuoteBuilder /></Reveal>
        </div>
      </section>
    </main>
  );
}
