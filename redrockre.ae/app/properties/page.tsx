import type { Metadata } from "next";
import { Finder } from "@/components/Interactive";
import { PageHead } from "@/components/Sections";
import { LISTINGS } from "@/lib/listings";

export const metadata: Metadata = { title: "Properties for rent and sale | RedRock Real Estate", description: "Commercial warehouses and plots for rent and sale in Dubai: Al Quoz, Dubai Investment Park, Ras Al Khor, Jebel Ali, Al Qusais and Dubai Industrial City." };

export default async function Properties({ searchParams }: { searchParams: Promise<{ mode?: string; area?: string }> }) {
  const q = await searchParams;
  const mode = q.mode === "sale" ? "sale" : "rent";
  return (
    <>
      <PageHead kicker="Commercial properties / Dubai" title="Warehouses and plots, for rent and sale.">
        <p>{LISTINGS.length} highlighted listings from RedRock, with real sizes, locations and rates. Not everything is listed: if you do not see what you need, ask an advisor.</p>
      </PageHead>
      <section className="sec"><div className="wrap"><Finder initialMode={mode} initialArea={q.area ?? ""} /></div></section>
    </>
  );
}
