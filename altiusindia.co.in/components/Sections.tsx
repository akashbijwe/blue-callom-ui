import Link from "next/link";
import Ico from "./Ico";
import { Kinetic } from "./Modern";

export function Peak({ className = "" }: { className?: string }) {
  return (
    <svg className={`peak ${className}`} viewBox="0 0 400 300" fill="none" aria-hidden="true" preserveAspectRatio="xMidYMid meet">
      <path d="M200 10L370 290H30z" stroke="currentColor" strokeWidth="1" />
      <path d="M200 70L330 290H70z" stroke="currentColor" strokeWidth="1" />
      <path d="M200 130L290 290H110z" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}

export function PageHead({ eyebrow, title, lead, img }: { eyebrow: string; title: string; lead?: string; img?: string }) {
  return (
    <section className="ph" style={img ? { ["--ph-img" as string]: `url(${img})` } : undefined}>
      <Peak />
      <div className="wrap">
        <span className="eyebrow">{eyebrow}</span>
        <h1><Kinetic text={title} /></h1>
        {lead && <p className="lead">{lead}</p>}
      </div>
    </section>
  );
}

export function CtaBand() {
  return (
    <section className="cta-b">
      <div className="wrap">
        <h2>Let us take the <em>gifting and the stays</em> off your plate.</h2>
        <Link className="btn btn-l" href="/contact#brief">Share your requirement <Ico name="arrow" size={18} /></Link>
      </div>
    </section>
  );
}
