import type { Metadata } from "next";
import { ProjectGrid } from "@/components/Interactive";
import { Reveal } from "@/components/Motion";
import { PageHero } from "@/components/Sections";

export const metadata: Metadata = { title: "Projects | MD Aishwaryam", description: "Aishwaryam Future, Courtyard Gold, Courtyard 1 and 2, and Hamara: residential projects in Pimpri-Chinchwad and Moshi, Pune." };

export default function Projects() {
  return (
    <main>
      <PageHero img="/img/r1.jpg" eyebrow="Our projects" title="Building trust through *quality & transparency.*" lead="Whether you are searching for your dream home, a profitable investment or a future-ready office space, MD Aishwaryam is your gateway to luxury real estate in Pune." />
      <section className="sec"><div className="wrap"><Reveal><ProjectGrid /></Reveal></div></section>
    </main>
  );
}
