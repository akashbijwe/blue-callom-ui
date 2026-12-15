import type { Metadata } from "next";
import { Projects } from "@/components/Interactive";
import { Reveal } from "@/components/Motion";
import { ContactCTA, PageHero } from "@/components/Sections";

export const metadata: Metadata = { title: "Projects | Fixwell", description: "Fixwell maintenance and renovation projects across Dubai." };

export default function ProjectsPage() {
  return (
    <main>
      <PageHero eyebrow="Our work" title="Our maintenance *projects.*" lead="Kitchens, bathrooms, landscaping, outdoor furniture, painting and more." />
      <section className="sec"><div className="wrap"><Reveal><Projects /></Reveal></div></section>
      <ContactCTA />
    </main>
  );
}
