import Icon from "@/components/Icon";
import { ContactForm } from "@/components/Interactive";
import { EMAIL, PHONE, PHONE_FMT, SCHEDULE, WA } from "@/lib/data";

export const metadata = { title: "Contact | Fabrico" };

export default function Contact() {
  return (
    <main>
      <section className="ph"><div className="wrap"><span className="eyebrow">Contact</span><h1>We are one message away</h1><p>Questions, pickups or feedback. Reach us the way that suits you.</p></div></section>
      <section className="sec" style={{ paddingTop: 30 }}>
        <div className="wrap cgrid">
          <ContactForm />
          <div className="cinfo">
            <a className="ci" href={`tel:${PHONE}`}><Icon name="phone" /><span><b>{PHONE_FMT}</b><small>Call us</small></span></a>
            <a className="ci" href={WA("Hi Fabrico, I need some help.")} target="_blank" rel="noreferrer"><Icon name="arrow" /><span><b>WhatsApp</b><small>+91 81890 38398</small></span></a>
            <a className="ci" href={`mailto:${EMAIL}`}><Icon name="copy" /><span><b>{EMAIL}</b><small>Email</small></span></a>
            <a className="ci" href={SCHEDULE} target="_blank" rel="noreferrer"><Icon name="clock" /><span><b>Schedule a pickup</b><small>Takes under a minute</small></span></a>
            <div className="ci"><Icon name="pin" /><span><b>Registered office</b><small>Plot No 2A, Shyam Vihar, Karaula Road, Kakrola, New Delhi 110078</small></span></div>
          </div>
        </div>
      </section>
    </main>
  );
}
