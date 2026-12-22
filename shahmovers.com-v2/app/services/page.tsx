import type { Metadata } from "next";
import Link from "next/link";
import { Close, PageHead } from "@/components/Sections";
import { SERVICES } from "@/lib/data";

export const metadata: Metadata = { title: "Services | Shah Movers", description: "Residential and commercial movers, packing, storage, packing materials supply and handyman services in the UAE." };

export default function Services() {
  return (
    <main id="main">
      <PageHead title="Every kind of move, covered." lead="Flexible services for homes, offices and everything in between." />
      <section className="section">
        <div className="container">
          <ul className="cat">
            {SERVICES.map((s, i) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`}>
                  <span className="fig">0{i + 1}</span>
                  <h3>{s.name}</h3>
                  <p>{s.tag}</p>
                  <span className="go">See the service</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <Close />
    </main>
  );
}
