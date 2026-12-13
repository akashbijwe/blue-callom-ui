import Ico from "@/components/Ico";
import { ContactForm } from "@/components/Interactive";
import { Kinetic } from "@/components/Modern";
import { ADDRESS, EMAIL } from "@/lib/data";

export const metadata = { title: "Contact | SMARTCharts", description: "Book a discovery call." };

export default function Page() {
  return (
    <>
      <section className="phero"><div className="wrap"><span className="eyebrow">Contact</span><h1><Kinetic text="Book a *discovery call.*" /></h1><p>Tell us about your rehab workflow and we&apos;ll show you what SMARTCharts can do.</p></div></section>
      <section className="sec">
        <div className="wrap cgrid">
          <ContactForm />
          <aside className="cside">
            <a className="ccard" href={`mailto:${EMAIL}`}><span className="fi"><Ico name="mail" /></span><div><b>Email</b><span>{EMAIL}</span></div></a>
            <div className="ccard"><span className="fi"><Ico name="pin" /></span><div><b>Office</b><span>{ADDRESS.join(", ")}</span></div></div>
          </aside>
        </div>
      </section>
    </>
  );
}
