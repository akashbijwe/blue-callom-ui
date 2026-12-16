import type { Metadata } from "next";
import { CtaBand, InsightsRow, PageHead } from "@/components/Sections";

export const metadata: Metadata = { title: "Insights | RedRock Real Estate", description: "Dubai commercial real estate market notes, trends and warehouse guides from the RedRock research team." };

export default function Insights() {
  return (
    <>
      <PageHead kicker="Insights" title="Market notes from the RedRock team.">
        <p>Selected articles from the RedRock research team. Each opens on the original site.</p>
      </PageHead>
      <section className="sec"><div className="wrap"><InsightsRow limit={4} /></div></section>
      <CtaBand />
    </>
  );
}
