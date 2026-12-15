import type { Metadata } from "next";
import Image from "next/image";
import { Reveal } from "@/components/Motion";
import { CtaBand, Offices, PageHead, Stats } from "@/components/Sections";
import { SITE } from "@/lib/data";

export const metadata: Metadata = { title: "About | RedRock Real Estate", description: "Established in 2004, RedRock Real Estate offers a 360-degree commercial real estate solution in Dubai: leasing, sales, property management and maintenance." };

export default function About() {
  return (
    <>
      <PageHead kicker="About us" title="20+ years in Dubai's commercial real estate market.">
        <p>A 360-degree solution for commercial real estate needs: leasing, selling, property management and maintenance.</p>
      </PageHead>
      <section className="sec">
        <div className="wrap ab-g">
          <Reveal>
            <p className="lead dk big">We cater to businesses seeking high-quality commercial space, including plots, industrial warehouses, offices and showrooms. Our experience spans over two decades, making us one of the most reliable and trusted names in the commercial real estate sector.</p>
            <ul className="ab-l">
              <li>RedRock was established in {SITE.since}, with verticals in real estate and technical services.</li>
              <li>Served 20,000+ clients, with 2,500+ landlords and 800+ active properties.</li>
              <li>Specialising in commercial properties, particularly warehouses, offices, showrooms, industrial lands, commercial floors and labour camps.</li>
            </ul>
          </Reveal>
          <Reveal delay={120}>
            <div className="ab-img"><Image src="/img/i/quoz.jpg" alt="Aerial view of Dubai" fill sizes="(max-width:900px) 92vw, 520px" /></div>
          </Reveal>
        </div>
      </section>
      <section className="sec ink">
        <div className="wrap ab-m">
          <Reveal><p className="mono eyebrow lt">Our mission</p><h2 className="h2 lt">Maximise client returns through exceptional service and strategic guidance in Dubai&apos;s commercial real estate market.</h2></Reveal>
        </div>
      </section>
      <section className="sec">
        <div className="wrap ab-md">
          <Reveal><p className="mono eyebrow">Managing Director</p><h2 className="h2">Jatiinder Juss</h2></Reveal>
          <Reveal delay={100}>
            <p>A passionate and dynamic professional with over 20 years of experience across a wide spectrum of industries ranging from automotive, distribution, real estate and retail. He holds an engineering degree (mechanical) and has excellent business acumen, and his attention to detail has helped him succeed in a very competitive marketplace.</p>
            <p>His day-to-day role involves providing professional advice on investment, industrial warehouses, plots, office and industrial markets to a broad range of local and international clients. He believes in empowerment, which has enabled his team to deliver on his vision.</p>
          </Reveal>
        </div>
      </section>
      <Stats />
      <section className="sec"><div className="wrap"><Reveal><div className="shead"><div><p className="mono eyebrow">Visit us</p><h2 className="h2">Two offices.</h2></div></div></Reveal><Offices /></div></section>
      <CtaBand />
    </>
  );
}
