import type { Metadata } from "next";
import { MaterialsPicker } from "@/components/Forms";
import { Close, PageHead } from "@/components/Sections";

export const metadata: Metadata = { title: "Buy packing materials | Shah Movers", description: "Cartons, packing tapes, stretch film, foam rolls, bubble wraps and wrapping paper from Shah Movers." };

export default function Materials() {
  return (
    <main id="main">
      <PageHead title="Everything you need to pack and go." lead="Build a list and send it to us. We will confirm and arrange delivery ahead of your move date." />
      <section className="section"><div className="container"><MaterialsPicker /></div></section>
      <Close />
    </main>
  );
}
