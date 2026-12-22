"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { SITE } from "@/lib/data";

/* Sticky booking bar: appears once the first screen is behind you. Hidden without script, where the nav carries the same action. */
export default function BookBar() {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const f = () => setOn(window.scrollY > window.innerHeight * 0.8);
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  return (
    <aside className={`bookbar ${on ? "bookbar--on" : ""}`} aria-label="Book a move">
      <div className="container bookbar__in">
        <span>Open 24 hours, 7 days a week</span>
        <div className="bookbar__acts">
          <a className="btn btn--secondary btn--sm" href={`tel:${SITE.telOffice}`}>Call {SITE.office}</a>
          <Link className="btn btn--primary btn--sm" href="/contact#plan">Get a free quote</Link>
        </div>
      </div>
    </aside>
  );
}
