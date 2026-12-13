import Image from "next/image";
import Link from "next/link";
import { ContactForm } from "@/components/Interactive";
import { Spot } from "@/components/Modern";
import { Reveal } from "@/components/Motion";
import { FRANCHISE } from "@/lib/data";

export const metadata = { title: "Franchise | Fabrico" };

const BLOGS = [["b1", "10 unique business ideas for small cities in India"], ["b2", "Why choose Fabrico as your franchise partner"], ["b3", "Why steam press is the best choice for clothes"]];

export default function Franchise() {
  return (
    <main>
      <section className="ph"><div className="wrap"><span className="eyebrow">Franchise</span><h1>Open a Fabrico store</h1><p>Join India&apos;s largest laundry and dry cleaning chain as it grows from 350+ towards 1,000 stores.</p></div></section>
      <section className="sec" style={{ paddingTop: 30 }}>
        <div className="wrap">
          <div className="bento" style={{ gridTemplateColumns: "repeat(4,1fr)" }}>{FRANCHISE.map((f, i) => <Spot key={f.t} className={`bt ${i === 0 ? "" : ""}`}><h4>{f.t}</h4><p>{f.d}</p></Spot>)}</div>
        </div>
      </section>
      <section className="sec cream"><div className="wrap narrow"><Reveal><div className="head"><h2>Tell us about your interest</h2><p>Share your details and city. We will reach out on WhatsApp.</p></div><ContactForm topic="I am interested in a Fabrico franchise." /></Reveal></div></section>
      <section className="sec"><div className="wrap"><Reveal><div className="head"><span className="eyebrow">From the blog</span><h2>Learn more</h2></div></Reveal>
        <div className="fgrid3" style={{ gridTemplateColumns: "repeat(3,1fr)" }}>{BLOGS.map(([i, t]) => <Link key={i} href="https://fabrico.in/blog" target="_blank" className="blog"><div className="bi"><Image src={`/img/${i}.webp`} alt="" fill sizes="400px" style={{ objectFit: "cover" }} /></div><h4>{t}</h4></Link>)}</div></div></section>
    </main>
  );
}
