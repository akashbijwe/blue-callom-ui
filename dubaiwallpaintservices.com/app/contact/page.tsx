import Ico from "@/components/Ico";
import { QuoteForm } from "@/components/Interactive";
import { Kinetic } from "@/components/Modern";
import { Reveal } from "@/components/Motion";
import { PageHero } from "@/components/Sections";
import { SITE, wa } from "@/lib/data";

export const metadata = { title: "Contact | Dubai Wall Paint Services", description: "Call, WhatsApp or email Dubai Wall Paint Services for a free painting quote anywhere in Dubai." };

export default function Contact() {
  return (
    <main>
      <PageHero eyebrow="Contact" title="Let’s get your walls *looking great.*" lead="Share your location, what you need painted and your preferred date. We will arrange an appointment and a free quote." />
      <section className="sec" id="quote" style={{ paddingTop: 60 }}>
        <div className="wrap split cgrid">
          <Reveal>
            <h2 className="h2"><Kinetic text="Talk to *our team.*" /></h2>
            <div className="cc">
              <a href={`tel:${SITE.tel}`}><span><Ico name="phone" size={22} /></span><div><small>Call</small><b>{SITE.phone}</b></div></a>
              <a href={wa("Hello, I'd like a free painting quote.")} target="_blank" rel="noopener"><span><Ico name="chat" size={22} /></span><div><small>WhatsApp</small><b>{SITE.phone}</b></div></a>
              <a href={`mailto:${SITE.email}`}><span><Ico name="mail" size={22} /></span><div><small>Email</small><b>{SITE.email}</b></div></a>
              <a href={SITE.facebook} target="_blank" rel="noopener"><span><Ico name="globe" size={22} /></span><div><small>Facebook</small><b>Dubai Wall Paint Services</b></div></a>
              <div className="cc-n"><span><Ico name="pin" size={22} /></span><div><small>Where</small><b>Serving all of Dubai</b></div></div>
            </div>
          </Reveal>
          <Reveal delay={100}><div className="cbox"><h3>Request a free quote</h3><QuoteForm idPrefix="c" /></div></Reveal>
        </div>
      </section>
    </main>
  );
}
