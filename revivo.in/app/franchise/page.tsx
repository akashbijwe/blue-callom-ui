import Image from "next/image";
import { ContactForm } from "@/components/Interactive";
import { Reveal } from "@/components/Motion";

export const metadata = { title: "Franchise | Revivo" };

export default function Franchise() {
  return (
    <main>
      <section className="ph"><div className="wrap"><span className="eyebrow">Franchise</span><h1>Own a Revivo store</h1><p>Join a DPIIT-recognised startup backed by Inflection Point Ventures, building a 1,000+ store network across India.</p></div></section>
      <section className="sec" style={{ paddingTop: 30 }}>
        <div className="wrap founders">
          <Reveal><div className="fphoto"><Image src="/img/founders.webp" alt="Revivo founders" fill sizes="(max-width:900px) 90vw,460px" style={{ objectFit: "cover" }} /></div></Reveal>
          <Reveal delay={100} className="fright"><h2>Tell us about your interest</h2><p className="muted" style={{ fontSize: "1.05rem", marginBottom: 18 }}>Share your details and city. We will reach out on WhatsApp.</p><ContactForm topic="I am interested in a Revivo franchise." /></Reveal>
        </div>
      </section>
    </main>
  );
}
