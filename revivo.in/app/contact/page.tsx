import Icon from "@/components/Icon";
import { ContactForm } from "@/components/Interactive";
import { ADDRESS, EMAIL, PHONE, PHONE_FMT, WA } from "@/lib/data";

export const metadata = { title: "Contact | Revivo" };

export default function Contact() {
  return (
    <main>
      <section className="ph"><div className="wrap"><span className="eyebrow">Contact</span><h1>We are one click away</h1><p>Open every day, 10 AM to 8 PM.</p></div></section>
      <section className="sec" style={{ paddingTop: 30 }}>
        <div className="wrap cgrid">
          <ContactForm />
          <div className="cinfo">
            <a className="ci" href={`tel:${PHONE}`}><Icon name="phone" /><span><b>{PHONE_FMT}</b><small>Call us</small></span></a>
            <a className="ci" href={WA("Hi Revivo, I need some help.")} target="_blank" rel="noreferrer"><Icon name="arrow" /><span><b>WhatsApp</b><small>{PHONE_FMT}</small></span></a>
            <a className="ci" href={`mailto:${EMAIL}`}><Icon name="copy" /><span><b>{EMAIL}</b><small>Email</small></span></a>
            <div className="ci"><Icon name="pin" /><span><b>Flagship store</b><small>{ADDRESS}</small></span></div>
          </div>
        </div>
      </section>
    </main>
  );
}
