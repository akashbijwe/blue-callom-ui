import type { Metadata } from "next";
import { BIZ, waLink } from "@/lib/data";
import { PageHero } from "@/components/Sections";
import { QuoteForm } from "@/components/Interactive";
import Ico from "@/components/Ico";

export const metadata: Metadata = { title: "Contact | Movers in Dubai", description: "Call, WhatsApp or email Movers in Dubai. Open 24 hours, 7 days a week." };

export default function Contact() {
  return (
    <>
      <PageHero kicker="Contact" title="Real people, real address, no games." sub="No call centres. You speak to someone who understands parking rules, building management, elevators and permits." img="crew-loading" />
      <section className="sec">
        <div className="wrap ct">
          <div className="ct-l">
            <a className="ct-c big" href={waLink()} target="_blank" rel="noopener"><Ico name="chat" size={26} /><div><small>Fastest way</small><b>WhatsApp {BIZ.phone}</b></div></a>
            <a className="ct-c" href={`tel:${BIZ.tel}`}><Ico name="phone" size={24} /><div><small>Call</small><b>{BIZ.phone}</b></div></a>
            <a className="ct-c" href={`tel:${BIZ.tel2}`}><Ico name="phone" size={24} /><div><small>Call</small><b>{BIZ.phone2}</b></div></a>
            <a className="ct-c" href={`mailto:${BIZ.email}`}><Ico name="mail" size={24} /><div><small>Email</small><b>{BIZ.email}</b></div></a>
            <div className="ct-c"><Ico name="pin" size={24} /><div><small>Address</small><b>{BIZ.address}</b></div></div>
            <div className="ct-c"><Ico name="clock" size={24} /><div><small>Working hours</small><b>{BIZ.hours}</b></div></div>
          </div>
          <QuoteForm />
        </div>
      </section>
    </>
  );
}
