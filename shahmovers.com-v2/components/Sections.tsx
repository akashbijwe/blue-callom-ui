import Link from "next/link";
import { SITE } from "@/lib/data";

export function PageHead({ title, lead }: { title: string; lead?: string }) {
  return (
    <section className="phead">
      <div className="container phead__in">
        <h1>{title}</h1>
        {lead && <p className="lead">{lead}</p>}
      </div>
    </section>
  );
}

export function Close({ id }: { id?: string }) {
  return (
    <section className="section band-cast" id={id}>
      <div className="container close">
        <div className="close__head">
          <h2>Open 24 hours, 7 days a week.</h2>
          <Link className="btn btn--primary" href="/contact#plan">Get a free quote</Link>
        </div>
        <ul className="rows">
          <li><h3>WhatsApp</h3><a href={SITE.wa} target="_blank" rel="noopener">Chat with us</a></li>
          <li><h3>Warehouse</h3><span><address>{SITE.address}</address><a className="link" href={SITE.map} target="_blank" rel="noopener">Directions</a></span></li>
        </ul>
      </div>
    </section>
  );
}

export function Faq({ items }: { items: [string, string][] }) {
  return (
    <div className="faq">
      {items.map(([q, a]) => (
        <details key={q}>
          <summary>{q}</summary>
          <p className="ans">{a}</p>
        </details>
      ))}
    </div>
  );
}
