import type { Metadata } from "next";
import Ico from "@/components/Ico";
import { ContactForm } from "@/components/Interactive";
import { Offices, PageHead } from "@/components/Sections";
import { SITE } from "@/lib/data";

export const metadata: Metadata = { title: "Contact | RedRock Real Estate", description: "Contact RedRock Real Estate in Dubai and Sharjah: call +971 4 589 8159, email info@redrockre.ae or message on WhatsApp." };

export default function Contact() {
  return (
    <>
      <PageHead kicker="Contact" title="Have questions? Get in touch.">
        <p>Tell us what you are looking for, or the property you would like to lease or sell, and an advisor will come back to you.</p>
      </PageHead>
      <section className="sec" id="enquire">
        <div className="wrap ct-g">
          <div>
            <ContactForm />
          </div>
          <aside className="ct-s">
            <a href={`tel:${SITE.tel}`}><Ico name="phone" size={20} /><span><small>Customer care</small><b>{SITE.phone}</b></span></a>
            <a href={`mailto:${SITE.email}`}><Ico name="mail" size={20} /><span><small>Live support</small><b>{SITE.email}</b></span></a>
            <a href={`https://api.whatsapp.com/send?phone=${SITE.wa}`} target="_blank" rel="noopener"><Ico name="chat" size={20} /><span><small>WhatsApp</small><b>{SITE.waDisplay}</b></span></a>
            <p>RedRock Real Estate LLC · RERA ORN {SITE.rera}</p>
          </aside>
        </div>
      </section>
      <section className="sec alt"><div className="wrap"><Offices /></div></section>
    </>
  );
}
