import { LeadForm } from "@/components/Forms";
import { PHONES, WHATSAPP } from "@/lib/data";

export const metadata = { title: "Contact | Tumbledry" };

export default function Contact() {
  return (
    <main>
      <section className="page-h"><div className="wrap"><span className="eyebrow">We&apos;d love to hear from you</span><h1>Contact us</h1></div></section>
      <section className="sec"><div className="wrap hgrid">
        <div>
          <h2>Talk to Tumbledry</h2>
          <div className="contact-list">
            {PHONES.map((p) => <a key={p} href={`tel:${p.replace(/\s/g, "")}`} className="card"><b>Call</b><span>{p}</span></a>)}
            <a href={WHATSAPP} target="_blank" rel="noreferrer" className="card"><b>WhatsApp</b><span>Chat with us</span></a>
          </div>
        </div>
        <LeadForm kind="contact" />
      </div></section>
    </main>
  );
}
