import type { Metadata } from "next";
import Ico from "@/components/Ico";
import { BookCard } from "@/components/Interactive";
import { Reveal } from "@/components/Motion";
import { Areas, PageHead } from "@/components/Sections";
import { SITE, waLink } from "@/lib/data";

export const metadata: Metadata = { title: "Contact HMSD Handyman Services Dubai | 052 908 3474", description: "Call or WhatsApp HMSD for a handyman quote in Dubai, 24/7." };

export default function Contact() {
  return (
    <>
      <PageHead eyebrow="Contact" title={<>Call, WhatsApp, <span className="hl">or send a photo.</span></>} lead="Call us, send a WhatsApp message, and our team will get back to you. Emergency? We are reachable 24/7." />
      <section className="sec">
        <div className="wrap split top">
          <Reveal>
            <div className="ccards">
              <a className="cc" href={waLink("Hi HMSD, I need a handyman quote.")} target="_blank" rel="noopener"><Ico name="chat" size={28} /><div><span className="mono">WhatsApp, fastest</span><b>{SITE.phone}</b></div></a>
              <a className="cc" href={`tel:${SITE.tel}`}><Ico name="phone" size={28} /><div><span className="mono">Call 24/7</span><b>{SITE.phone}</b></div></a>
              <div className="cc"><Ico name="clock" size={28} /><div><span className="mono">Hours</span><b>{SITE.hours}</b></div></div>
              <div className="cc"><Ico name="pin" size={28} /><div><span className="mono">Coverage</span><b>{SITE.area}</b></div></div>
              <div className="areas-w"><Areas /></div>
            </div>
          </Reveal>
          <Reveal delay={100}><BookCard id="book" /></Reveal>
        </div>
      </section>
    </>
  );
}
