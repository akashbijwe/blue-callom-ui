import Image from "next/image";
import Ico from "@/components/Ico";
import { QuoteForm } from "@/components/Interactive";
import { Kinetic } from "@/components/Modern";
import { EMAIL, SITE } from "@/lib/data";

export const metadata = { title: "Get a quote | Vroom Power", description: "Request a quote for the VS3000 and related products from your closest Authorized Dealer." };

export default function Page() {
  return (
    <>
      <section className="phero"><div className="wrap"><span className="eyebrow light">Dealers &amp; quotes</span><h1><Kinetic text="Get a Vroom Power *quote.*" /></h1>
        <p>Whether you want a VS3000 personal power plant only, or the works including solar panels, racking and installation, our Authorized Dealers can help.</p></div></section>
      <section className="sec">
        <div className="wrap cgrid">
          <QuoteForm />
          <aside className="cside">
            <div className="ccard"><span className="hi"><Image src="/img/robin.jpg" alt="Robin Loyed" width={56} height={56} style={{ borderRadius: 14, objectFit: "cover", width: 56, height: 56 }} /></span><div><b>Robin Loyed</b><span>Sales &amp; Marketing Director</span></div></div>
            <a className="ccard" href={`mailto:${EMAIL}`}><span className="hi"><Ico name="mail" /></span><div><b>Email</b><span>{EMAIL}</span></div></a>
            <a className="ccard" href={`${SITE}/new-page-1`} target="_blank" rel="noreferrer"><span className="hi"><Ico name="pin" /></span><div><b>Find an authorized dealer</b><span>Opens vroom-power.com</span></div></a>
            <a className="ccard" href={`${SITE}/new-dealer-application`} target="_blank" rel="noreferrer"><span className="hi"><Ico name="users" /></span><div><b>Become a dealer</b><span>Dealer application on vroom-power.com</span></div></a>
          </aside>
        </div>
      </section>
    </>
  );
}
