import Link from "next/link";
import { TIERS } from "@/lib/data";

export default function Tiers({ compact = false }: { compact?: boolean }) {
  return (
    <div className="tiers">
      {TIERS.map((t) => (
        <div key={t.name} className={`tier ${t.hot ? "hot" : ""}`}>
          <span className="tag">{t.tag}</span>
          <h3>{t.name}</h3>
          <div className="pay"><small>Recharge with</small><b>₹{t.pay.toLocaleString("en-IN")}</b></div>
          <div className="off"><span>and get</span><b>{t.off}% off</b></div>
          {!compact && <ul><li>{t.off}% off on dry cleaning &amp; steam ironing</li><li>Free pickup &amp; delivery</li><li>Flat 20% off on your 1st order</li></ul>}
          <p className="note">Not applicable on laundry services</p>
          <Link href="/contact" className={t.hot ? "btn btn-orange" : "btn btn-ghost"}>Subscribe now</Link>
        </div>
      ))}
    </div>
  );
}
