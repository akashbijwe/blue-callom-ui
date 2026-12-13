import Icon from "@/components/Icon";
import { EnquiryForm } from "@/components/Interactive";
import { ADDRESS, EMAIL, PHONE, TEL } from "@/lib/data";

export const metadata = { title: "Contact | Cremmjoy" };

export default function Contact() {
  return (
    <main>
      <section className="ph"><div className="wrap"><span className="eyebrow">Contact</span><h1>I want Cremmjoy</h1><p>Tell us about your operation. A representative will reach out as soon as possible.</p></div></section>
      <section className="sec" style={{ paddingTop: 30 }}>
        <div className="wrap cgrid">
          <EnquiryForm />
          <div className="cinfo">
            <a className="ci" href={`tel:${TEL}`}><Icon name="phone" /><span><b>{PHONE}</b><small>Call us</small></span></a>
            <a className="ci" href={`mailto:${EMAIL}`}><Icon name="mail" /><span><b>{EMAIL}</b><small>Email</small></span></a>
            <div className="ci"><Icon name="pin" /><span><b>Cremmjoy Inc.</b><small>{ADDRESS}</small></span></div>
          </div>
        </div>
      </section>
    </main>
  );
}
