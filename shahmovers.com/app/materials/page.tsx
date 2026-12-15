import type { Metadata } from "next";
import { MaterialsPicker } from "@/components/Interactive";
import { Reveal } from "@/components/Motion";
import { ContactCTA, PageHero } from "@/components/Sections";

export const metadata: Metadata = { title: "Buy packing materials | Shah Movers", description: "Cartons, packing tapes, stretch film, foam rolls, bubble wraps and wrapping paper from Shah Movers." };

export default function Materials() {
  return (
    <main>
      <PageHero eyebrow="Buy materials" title="Everything you need to *pack and go.*" lead="Build a list and send it to us. We will confirm and arrange delivery ahead of your move date." />
      <section className="sec"><div className="wrap"><Reveal><MaterialsPicker /></Reveal></div></section>
      <ContactCTA />
    </main>
  );
}
