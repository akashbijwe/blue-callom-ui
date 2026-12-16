import type { Metadata } from "next";
import { MOVE_TYPES } from "@/lib/data";
import { CTA, PageHero, Tips } from "@/components/Sections";
import { DayPicker, Planner } from "@/components/Interactive";

export const metadata: Metadata = { title: "Plan and price your move | Movers in Dubai", description: "Typical Dubai moving ranges, durations and timing guidance. Fixed quotes on WhatsApp." };

export default function Pricing() {
  return (
    <>
      <PageHero kicker="Plan and price" title="Transparent moving prices in Dubai." sub="Prices vary with the size of your home, the number of large pieces, whether packing is included, the distance, and access at both ends. These are market ranges, not guaranteed quotes. WhatsApp us the details for a fixed number." img="wrapped" />
      <section className="sec"><div className="wrap"><Planner /></div></section>
      <section className="sec paper">
        <div className="wrap">
          <div className="eyebrow">Published ranges</div><h2 className="h2">Move type at a glance.</h2>
          <div className="tbl-w"><table className="tbl">
            <thead><tr><th>Move type</th><th>Range (indicative)</th><th>Includes</th><th>Typical time</th></tr></thead>
            <tbody>{MOVE_TYPES.map((m) => <tr key={m.id}><td data-l="Move type"><b>{m.label}</b></td><td data-l="Range">{m.range}</td><td data-l="Includes">{m.incl}</td><td data-l="Time">{m.time}</td></tr>)}</tbody>
          </table></div>
          <p className="src">Illustrative only. Ranges as published by Movers in Dubai as real market ranges. Your actual quote depends on your specific situation.</p>
        </div>
      </section>
      <section className="sec"><div className="wrap split"><div><div className="eyebrow">Timing</div><h2 className="h2">Best days to move.</h2></div><DayPicker /></div></section>
      <Tips />
      <CTA />
    </>
  );
}
