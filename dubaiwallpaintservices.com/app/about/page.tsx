import Image from "next/image";
import Link from "next/link";
import Ico from "@/components/Ico";
import { Kinetic } from "@/components/Modern";
import { Reveal } from "@/components/Motion";
import { PageHero } from "@/components/Sections";
import { BENEFITS, PERKS, wa } from "@/lib/data";

export const metadata = { title: "About | Dubai Wall Paint Services", description: "A professional painting company in Dubai with over 10 years of experience in residential and commercial painting." };

const W = [{ t: "Wide selection", d: "A wide variety of paint colours, shades and finishes to match every interior style." }, { t: "Expert advice", d: "Our team guides you to the most suitable paint for your home or commercial space." }, { t: "Custom colour", d: "Advanced colour matching to find the perfect shade for your space." }, { t: "Competitive prices", d: "Fair pricing and excellent value, without compromising on quality." }];

export default function About() {
  return (
    <main>
      <PageHero eyebrow="About us" title="Painters who treat your home like *their own.*" lead="Dubai Wall Paint Services is a professional painting company providing high-quality residential, commercial, villa and apartment painting across Dubai." img="/img/villa.webp" />
      <section className="sec">
        <div className="wrap split">
          <Reveal>
            <span className="eyebrow dk">Who we are</span>
            <h2 className="h2"><Kinetic text="Over *10 years* of experience." /></h2>
            <p className="lead dk">Our skilled team is committed to delivering the perfect wall painting solution for every space. From helping you choose the right colours to expert workmanship, we make your painting project simple and stress-free.</p>
            <p className="lead dk">We combine quality materials, modern techniques and attention to detail to give your home or office a clean, stylish and long-lasting finish, and we focus on customer satisfaction, professional workmanship and dependable results.</p>
            <div className="cta"><Link className="btn btn-g" href="/contact#quote">Book a free appointment <Ico name="arrow" size={18} /></Link><a className="btn btn-ln" href={wa("Hello, I'd like to book a free appointment.")} target="_blank" rel="noopener"><Ico name="chat" size={18} /> WhatsApp</a></div>
          </Reveal>
          <Reveal delay={100}><div className="big-img"><Image src="/img/house.webp" alt="Painter at work on a wall" fill sizes="(max-width:900px) 92vw, 560px" style={{ objectFit: "cover" }} /></div></Reveal>
        </div>
      </section>
      <section className="sec tint">
        <div className="wrap">
          <Reveal className="head center"><span className="eyebrow dk">Why choose our painting company</span><h2 className="h2"><Kinetic text="Easy to find the *right paint.*" /></h2></Reveal>
          <div className="why four">{W.map((b, n) => <Reveal key={b.t} delay={n * 80}><div className="wy"><span className="wy-n">0{n + 1}</span><h3>{b.t}</h3><p>{b.d}</p></div></Reveal>)}</div>
        </div>
      </section>
      <section className="sec">
        <div className="wrap">
          <Reveal className="head center"><span className="eyebrow dk">Benefits of professional painting</span><h2 className="h2"><Kinetic text="Built to *last.*" /></h2></Reveal>
          <div className="why">{BENEFITS.map((b, n) => <Reveal key={b.t} delay={n * 100}><div className="wy"><span className="wy-i"><Ico name={b.i} size={26} /></span><h3>{b.t}</h3><p>{b.d}</p></div></Reveal>)}</div>
          <ul className="perks center">{PERKS.map((p) => <li key={p}><Ico name="check" size={16} stroke={2.4} />{p}</li>)}</ul>
        </div>
      </section>
    </main>
  );
}
