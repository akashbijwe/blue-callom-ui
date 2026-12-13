import Icon from "@/components/Icon";
import { EnquiryForm } from "@/components/Interactive";
import Link from "next/link";
import { ADDRESS, EMAIL, PHONE, SOCIAL, TEL } from "@/lib/data";

export const metadata = { title: "Contact | Cremmjoy" };

export default function Contact() {
  return (
    <main>
      <section className="ph"><div className="wrap"><span className="eyebrow">Contact</span><h1>I want Cremmjoy</h1><p>Tell us about your operation. A representative will reach out as soon as possible.</p></div></section>
      <section className="sec" style={{ paddingTop: 30 }}>
        <div className="wrap cgrid">
          <EnquiryForm />
          <div className="cinfo">
            <a className="ci" href={`tel:${TEL}`}><Icon name="phone" /><span><b>{PHONE}</b><small>Speak with a Cremmjoy representative</small></span><em>Call now →</em></a>
            <a className="ci" href={`mailto:${EMAIL}`}><Icon name="mail" /><span><b>{EMAIL}</b><small>We reply as soon as possible</small></span><em>Write to us →</em></a>
            <a className="ci" href={`https://www.google.com/maps/search/${encodeURIComponent(ADDRESS)}`} target="_blank" rel="noreferrer"><Icon name="pin" /><span><b>Cremmjoy Inc.</b><small>{ADDRESS}</small></span><em>Directions →</em></a>
            <Link className="ci" href="/distributors"><Icon name="globe" /><span><b>Sell or distribute Cremmjoy</b><small>For distributors and manufacturer&apos;s agents</small></span><em>Apply →</em></Link>
            <div className="ci"><Icon name="users" /><span><b>Follow Cremmjoy</b><small className="socl">{Object.entries(SOCIAL).map(([k, v]) => <a key={k} href={v} target="_blank" rel="noreferrer">{k}</a>)}</small></span></div>
          </div>
        </div>
      </section>
    </main>
  );
}
