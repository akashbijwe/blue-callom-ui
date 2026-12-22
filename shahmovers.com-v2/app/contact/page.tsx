import type { Metadata } from "next";
import Planner from "@/components/Planner";
import { ContactForm } from "@/components/Forms";
import { PageHead } from "@/components/Sections";
import { SITE } from "@/lib/data";

export const metadata: Metadata = { title: "Contact | Shah Movers", description: "Get in touch with Shah Movers in Jebel Ali, Dubai. We work 24 hours a day, 7 days a week." };

export default function Contact() {
  return (
    <main id="main">
      <PageHead title="Get in touch with us." lead="We work 24 hours a day, 7 days a week." />
      <section className="section">
        <div className="container contact">
          <ul className="rows">
            <li><h3>Office</h3><a href={`tel:${SITE.telOffice}`}>{SITE.office}</a></li>
            <li><h3>Mobile</h3><a href={`tel:${SITE.tel1}`}>{SITE.mob1}</a></li>
            <li><h3>Mobile</h3><a href={`tel:${SITE.tel2}`}>{SITE.mob2}</a></li>
            <li><h3>WhatsApp</h3><a href={SITE.wa} target="_blank" rel="noopener">Chat with us</a></li>
            <li><h3>Email</h3><a href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
            <li><h3>Warehouse</h3><span><address>{SITE.address}</address><a className="link" href={SITE.map} target="_blank" rel="noopener">Directions</a></span></li>
          </ul>
          <div className="plate"><h3>Send an enquiry</h3><ContactForm /></div>
        </div>
      </section>
      <section className="section band-cast" id="plan">
        <div className="container">
          <div className="sec-head"><h2>Build your move, get your quote.</h2></div>
          <Planner idp="contact" />
        </div>
      </section>
    </main>
  );
}
