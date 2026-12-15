"use client";
import { useEffect, useRef, useState } from "react";

/* Kinetic headline: words rise in. Prefix a word with * to highlight it. */
export function Kinetic({ text, className = "" }: { text: string; className?: string }) {
  let on = false;
  return (
    <span className={className} aria-label={text.replace(/\*/g, "")}>
      {text.split(" ").map((w, i) => {
        if (w.startsWith("*")) on = true;
        const hl = on;
        if (w.endsWith("*")) on = false;
        return (
          <span key={i}><span className="kw" aria-hidden="true"><span className={hl ? "hl" : ""} style={{ animationDelay: `${120 + i * 90}ms` }}>{w.replace(/\*/g, "")}</span></span>{" "}</span>
        );
      })}
    </span>
  );
}

/* Cursor spotlight (+ optional 3D tilt) */
export function Spot({ children, className = "", tilt = false }: { children: React.ReactNode; className?: string; tilt?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const move = (e: React.MouseEvent) => {
    const el = ref.current; if (!el) return;
    const r = el.getBoundingClientRect(); const x = e.clientX - r.left; const y = e.clientY - r.top;
    el.style.setProperty("--mx", `${x}px`); el.style.setProperty("--my", `${y}px`);
    if (tilt) el.style.transform = `perspective(900px) rotateX(${(0.5 - y / r.height) * 8}deg) rotateY(${(x / r.width - 0.5) * 10}deg) translateY(-4px)`;
  };
  const leave = () => { if (tilt && ref.current) ref.current.style.transform = ""; };
  return <div ref={ref} className={`spot ${className}`} onMouseMove={move} onMouseLeave={leave}>{children}</div>;
}

/* Scroll-driven progress line for the process steps */
export function ScrollSteps({ steps }: { steps: { t: string; d: string }[] }) {
  const ref = useRef<HTMLOListElement>(null);
  const [p, setP] = useState(0);
  useEffect(() => {
    let raf = 0;
    const f = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const el = ref.current; if (!el) return;
        const r = el.getBoundingClientRect(); const vh = window.innerHeight;
        setP(Math.max(0, Math.min(1, (vh * 0.6 - r.top) / r.height)));
      });
    };
    f(); window.addEventListener("scroll", f, { passive: true }); window.addEventListener("resize", f);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("scroll", f); window.removeEventListener("resize", f); };
  }, []);
  return (
    <ol ref={ref} className="ss">
      <span className="ss-line"><i style={{ height: `${p * 100}%` }} /></span>
      {steps.map((s, i) => (
        <li key={s.t} className={p >= (i + 0.2) / steps.length ? "on" : ""}>
          <span className="ss-n">0{i + 1}</span><div><h4>{s.t}</h4><p>{s.d}</p></div>
        </li>
      ))}
    </ol>
  );
}
