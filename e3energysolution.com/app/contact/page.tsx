import Image from "next/image";
import { EnquiryForm } from "@/components/Interactive";
import Icon from "@/components/Icon";
import { Kinetic } from "@/components/Modern";
import { EMAIL, SOCIAL } from "@/lib/data";

export const metadata = { title: "Contact | E3 Energy Solution", description: "Get budgetary pricing for your pipeline rehabilitation project." };

export default async function Page({ searchParams }: { searchParams: Promise<{ i?: string }> }) {
  const { i } = await searchParams;
  return (
    <>
      <section className="phero"><div className="wrap"><span className="eyebrow light">Contact</span><h1><Kinetic text="Let&apos;s get your line *back online." /></h1>
        <p>Send the line size and length and we&apos;ll come back with budgetary pricing.</p></div></section>
      <section className="sec">
        <div className="wrap cgrid">
          <EnquiryForm initial={i} />
          <aside className="cside">
            <div className="photo"><Image src="/img/contact.jpg" alt="E3 crew at dusk" fill sizes="(max-width:900px) 100vw, 40vw" style={{ objectFit: "cover" }} /></div>
            <a className="ccard" href={`mailto:${EMAIL}`}><span className="ic"><Icon name="mail" /></span><div><b>Email</b><span>{EMAIL}</span></div></a>
            <div className="ccard"><span className="ic"><Icon name="pin" /></span><div><b>Offices &amp; operations</b><span>Canada and the US</span></div></div>
            <div className="ccard"><span className="ic"><Icon name="users" /></span><div><b>Follow</b><span>{Object.entries(SOCIAL).map(([k, v]) => <a key={k} href={v} target="_blank" rel="noreferrer">{k} </a>)}</span></div></div>
          </aside>
        </div>
      </section>
    </>
  );
}
