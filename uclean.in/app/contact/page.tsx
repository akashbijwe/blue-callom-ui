import type { Metadata } from "next";
import { LeadForm } from "@/components/Forms";
import { CONTACT } from "@/lib/data";

export const metadata: Metadata = { title: "Contact | UClean" };

export default function Contact() {
  return (
    <>
      <section className="phero"><div className="wrap"><span className="eyebrow">Contact us</span><h1 style={{ fontSize: "clamp(2.2rem,4.4vw,3.6rem)" }}>We&apos;d love to hear from you</h1></div></section>
      <section className="sec"><div className="wrap split" style={{ alignItems: "start" }}>
        <div className="cinfo">
          <a href={CONTACT.tel}><span className="ic">📞</span><div><small>Call us</small><b>{CONTACT.phone}</b></div></a>
          <a href={`mailto:${CONTACT.email}`}><span className="ic">✉️</span><div><small>Email</small><b>{CONTACT.email}</b></div></a>
          <a href={CONTACT.whatsapp} target="_blank" rel="noopener"><span className="ic">💬</span><div><small>WhatsApp</small><b>Place your order now</b></div></a>
          <div className="it"><span className="ic">📍</span><div><small>Head office</small><b style={{ fontWeight: 600, fontSize: ".95rem" }}>{CONTACT.address}</b></div></div>
        </div>
        <LeadForm kind="contact" />
      </div></section>
    </>
  );
}
