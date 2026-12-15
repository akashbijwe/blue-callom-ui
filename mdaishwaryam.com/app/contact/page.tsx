import type { Metadata } from "next";
import Ico from "@/components/Ico";
import { Emi, EnquiryForm } from "@/components/Interactive";
import { Kinetic } from "@/components/Modern";
import { Reveal } from "@/components/Motion";
import { PageHero } from "@/components/Sections";
import { SITE } from "@/lib/data";

export const metadata: Metadata = { title: "Contact | MD Aishwaryam", description: "Visit MD Aishwaryam at Aishwaryam One Mall, Akurdi, Pimpri-Chinchwad, or call 99704 94141." };

export default function Contact() {
  return (
    <main>
      <PageHero img="/img/r4.jpg" eyebrow="Contact us" title="Let’s start a conversation that leads to *your next landmark.*" lead="Personalised consultations, site-visit bookings and project enquiries." />
      <section className="sec">
        <div className="wrap cgrid">
          <Reveal><div className="cinfo"><h3>Corporate head office</h3>
            <a href={SITE.map} target="_blank" rel="noopener"><span><Ico name="pin" size={20} /></span><div><small>Visit us · view map</small><b>{SITE.address.join(", ")}</b></div></a>
            <a href={`tel:${SITE.tel}`}><span><Ico name="phone" size={20} /></span><div><small>Customer support</small><b>{SITE.phone}</b></div></a>
            <a href={`mailto:${SITE.email}`}><span><Ico name="mail" size={20} /></span><div><small>Sales</small><b>{SITE.email}</b></div></a>
            <a href={`mailto:${SITE.email2}`}><span><Ico name="mail" size={20} /></span><div><small>General</small><b>{SITE.email2}</b></div></a>
            <div className="cinfo-h"><span><Ico name="clock" size={20} /></span><div><small>Hours</small><b>{SITE.hours}</b></div></div>
          </div></Reveal>
          <Reveal delay={100}><div className="cbox"><h3>Help us reach you</h3><EnquiryForm /></div></Reveal>
        </div>
      </section>
      <section className="sec ivory"><div className="wrap split"><Reveal><span className="eyebrow dk">Plan your purchase</span><h2 className="h2"><Kinetic text="Estimate your *monthly EMI.*" /></h2></Reveal><Reveal delay={100}><Emi /></Reveal></div></section>
    </main>
  );
}
