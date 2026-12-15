import { Kinetic } from "@/components/Modern";
import { Visualiser } from "@/components/Interactive";
import { PageHero } from "@/components/Sections";
import Link from "next/link";
import Ico from "@/components/Ico";

export const metadata = { title: "Wall colours | Dubai Wall Paint Services", description: "Explore wall colours for your Dubai home: Deep Aqua, Uluwatu, Pink Sands, Terracotta and more." };

export default function Colours() {
  return (
    <main>
      <PageHero eyebrow="Colour studio" title="Choose your ideal *wall colour.*" lead="We help you select the perfect colours to match your style and space. Try our featured shades below." />
      <section className="sec dark" style={{ paddingTop: 70 }}><div className="wrap"><Visualiser /></div></section>
      <section className="sec tint"><div className="wrap center-c"><h2 className="h2"><Kinetic text="Bring your own *colour.*" /></h2><p className="lead dk">Using colour matching, we can also help you find the perfect shade that complements your space, or paint with your preferred brand.</p><Link className="btn btn-g" href="/contact#quote">Get a free estimate <Ico name="arrow" size={18} /></Link></div></section>
    </main>
  );
}
