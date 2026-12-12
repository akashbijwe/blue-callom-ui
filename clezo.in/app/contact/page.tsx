import Icon from "@/components/Icon";
import { Centres, ContactForm } from "@/components/Interactive";
import { EMAIL, PHONE, PHONE_FMT, WA } from "@/lib/data";

export const metadata = { title: "Contact | Clezo Express Laundry" };

export default function Contact() {
  return (
    <main>
      <section className="page-h"><div className="wrap"><span className="eyebrow">Customer support &amp; convenience</span><h1>We&apos;re here to make garment care easier</h1><p className="lead">Skip the traffic and queues. Connect with our pickup desk or your nearest neighbourhood centre.</p></div></section>
      <section className="sec"><div className="wrap hgrid">
        <div className="cways">
          <a className="cway" href={WA("Hi Clezo, I would like to book a doorstep pickup.")} target="_blank" rel="noreferrer"><span><Icon name="phone" /></span><div><small>Instant WhatsApp booking</small><b>+91 {PHONE_FMT}</b></div></a>
          <a className="cway" href={`tel:${PHONE}`}><span><Icon name="phone" /></span><div><small>Customer care</small><b>{PHONE}</b></div></a>
          <a className="cway" href={`mailto:${EMAIL}`}><span><Icon name="gift" /></span><div><small>Official email desk</small><b>{EMAIL}</b></div></a>
          <div className="cway"><span><Icon name="clock" /></span><div><small>Open 7 days</small><b>8 AM – 10 PM</b></div></div>
        </div>
        <ContactForm />
      </div></section>
      <section className="sec mist"><div className="wrap"><div className="head"><span className="eyebrow">Find nearest store</span><h2>5 store centres</h2></div><Centres light /></div></section>
    </main>
  );
}
