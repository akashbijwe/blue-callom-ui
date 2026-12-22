import type { Metadata } from "next";
import Ico from "@/components/Ico";
import { BriefForm } from "@/components/Interactive";
import { Reveal } from "@/components/Motion";
import { PageHead } from "@/components/Sections";
import { SITE } from "@/lib/data";

export const metadata: Metadata = { title: "Contact | Altius India", description: "Reach Altius India Marketing Solutions in Bhawani Peth, Pune." };

export default function Contact() {
  return (
    <main>
      <PageHead eyebrow="Contact" title="Let us *talk gifts and stays.*" lead="Write to us, call, or send a brief and we will come back to you." />
      <section className="sec paper" id="brief">
        <div className="wrap brief-w">
          <Reveal>
            <h2 className="h3">Altius India Marketing Solutions</h2>
            <div className="ci">
              <a href={SITE.map} target="_blank" rel="noopener"><Ico name="pin" size={20} /><span>{SITE.address.join(", ")}</span></a>
              <a href={`tel:${SITE.tel}`}><Ico name="phone" size={20} /><span>{SITE.phone}</span></a>
              <a href={`mailto:${SITE.email}`}><Ico name="mail" size={20} /><span>{SITE.email}</span></a>
            </div>
          </Reveal>
          <Reveal delay={120}><BriefForm /></Reveal>
        </div>
      </section>
    </main>
  );
}
