import Icon from "@/components/Icon";
import Image from "next/image";
import Link from "next/link";
import { ContactForm } from "@/components/Interactive";
import { Spot } from "@/components/Modern";
import { Reveal } from "@/components/Motion";
import { FRANCHISE } from "@/lib/data";

export const metadata = { title: "Franchise | Fabrico" };

const BLOGS: [string, string, string, string, string][] = [["bulb", "10 unique business ideas for small cities in India", "Business ideas", "g1", "s-wf"], ["star", "Why choose Fabrico as your franchise partner", "Franchise", "g2", "s-pl"], ["iron", "Why steam press is the best choice for clothes", "Garment care", "g3", "s-sp"]];

export default function Franchise() {
  return (
    <main>
      <section className="ph"><div className="wrap"><span className="eyebrow">Franchise</span><h1>Open a Fabrico store</h1><p>Join India&apos;s largest laundry and dry cleaning chain as it grows from 350+ towards 1,000 stores.</p></div></section>
      <section className="sec" style={{ paddingTop: 30 }}>
        <div className="wrap">
          <div className="bento" style={{ gridTemplateColumns: "repeat(4,1fr)" }}>{FRANCHISE.map((f, i) => <Spot key={f.t} className={`bt ${""}`}><Icon name={f.i} /><h4>{f.t}</h4><p>{f.d}</p></Spot>)}</div>
        </div>
      </section>
      <section className="sec cream"><div className="wrap narrow"><Reveal><div className="head"><h2>Tell us about your interest</h2><p>Share your details and city. We will reach out on WhatsApp.</p></div><ContactForm topic="I am interested in a Fabrico franchise." /></Reveal></div></section>
      <section className="sec"><div className="wrap"><Reveal><div className="head"><span className="eyebrow">From the blog</span><h2>Learn more</h2></div></Reveal>
        <div className="fgrid3" style={{ gridTemplateColumns: "repeat(3,1fr)" }}>{BLOGS.map(([ic, t, tag, g, img]) => <Link key={t} href="https://fabrico.in/blog" target="_blank" className="blog"><div className={`bi ${g}`}><span className="bt-tag">{tag}</span><Icon name={ic} size={64} stroke={1.2} /><Image src={`/img/${img}.png`} alt="" width={170} height={170} className="bimg" /></div><h4>{t}</h4></Link>)}</div></div></section>
    </main>
  );
}
