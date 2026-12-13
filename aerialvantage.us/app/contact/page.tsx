import Ico from "@/components/Ico";
import { ContactForm } from "@/components/Interactive";
import { Kinetic } from "@/components/Modern";
import { ADDRESS, EMAIL, SOCIAL } from "@/lib/data";

export const metadata = { title: "Contact | Aerial Vantage", description: "Schedule a demo or ask about missions, Accelerate or FLOE." };

export default function Page() {
  return (
    <>
      <section className="phero"><div className="wrap"><span className="eyebrow light">Contact</span><h1><Kinetic text="Ready to take your business to *new heights?*" /></h1>
        <p>Fill in the form and we&apos;ll be in touch.</p></div></section>
      <section className="sec">
        <div className="wrap cgrid">
          <ContactForm />
          <aside className="cside">
            <a className="ccard" href={`mailto:${EMAIL}`}><span className="wi"><Ico name="mail" /></span><div><b>Email</b><span>{EMAIL}</span></div></a>
            <div className="ccard"><span className="wi"><Ico name="pin" /></span><div><b>Headquarters</b><span>{ADDRESS[0]}<br />{ADDRESS[1]}</span></div></div>
            <div className="ccard"><span className="wi"><Ico name="users" /></span><div><b>Follow</b><span>{Object.entries(SOCIAL).map(([k, v]) => <a key={k} href={v} target="_blank" rel="noreferrer">{k} </a>)}</span></div></div>
          </aside>
        </div>
      </section>
    </>
  );
}
