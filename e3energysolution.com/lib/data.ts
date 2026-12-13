export const EMAIL = "info@e3energysolution.com";
export const SOCIAL = {
  LinkedIn: "https://www.linkedin.com/company/e3energy-solution",
  Facebook: "https://www.facebook.com/e3Energysolution",
};
export const MAIL = (subject: string, body = "") =>
  `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

export const SLIDES = [
  { img: "/img/hero.jpg", eyebrow: "Your trusted remediation partner", title: "Rust never *sleeps and neither do we.", text: "Corrosion is the common enemy of steel pipelines. E3 rehabilitates and repurposes them, from small gathering lines to interstate transmission.", stat: "3″–20″", statL: "composite pipe sizes", cta: ["See the technology", "/technology"] },
  { img: "/img/pull.jpg", eyebrow: "Pipe in Pipe Replacement", title: "Pull new pipe through the *old.", text: "Spoolable composite pipe is pulled through your existing steel line. No digging up corroded pipe, no looping with new construction.", stat: "~2 mi", statL: "of pipe pulled at a time", cta: ["How the pull works", "/technology"] },
  { img: "/img/whatwedo.jpg", eyebrow: "Pig tethering", title: "Un-piggable? *Tether it.", text: "Pulling units tether cleaning pigs and smart tools through lines that otherwise can't be cleaned or inspected.", stat: "ILI", statL: "cleaner inspection data", cta: ["Our services", "/technology#services"] },
  { img: "/img/field.jpg", eyebrow: "Turnkey, one stop", title: "More than a contractor. A *partner.", text: "From pure wireline service to full turnkey solutions: budget numbers, scoping, material selection, permitting and execution.", stat: "1 team", statL: "scope to return to service", cta: ["Why E3", "/why-e3"] },
];

export const SERVICES = [
  { k: "pip", t: "Pipe in Pipe Replacement", d: "Modern spoolable composite pipe is pulled through the existing steel line. The old pipe becomes the carrier.", img: "/img/pull.jpg", big: true },
  { k: "pig", t: "Pig tethering", d: "Tether cleaning pigs and smart tools in otherwise un-piggable lines to clean and inspect for compliance and integrity.", img: "/img/pig.jpg" },
  { k: "ili", t: "Enhanced data quality", d: "A steadier tool speed means the most accurate in-line inspection (ILI) data, where tools in gas service often surge.", img: "/img/ili.jpg" },
  { k: "fit", t: "Composite pipe services", d: "Fitting installation by technicians certified by all major manufacturers, for pipe-in-pipe rehab or new-lay construction.", img: "/img/fittings.jpg" },
  { k: "turn", t: "Turnkey solutions", d: "Budgetary pricing, material selection, flow characteristics, scoping, estimates, timing, permitting and approvals.", img: "/img/apart1.jpg" },
];

export const STEPS = [
  { t: "Expose the existing pipe", d: "Bell holes are dug where the existing pipe is exposed and prepped." },
  { t: "Blow a cable through", d: "An air compressor and a pig blow a cable through the carrier pipe, ready to attach to the new pipe." },
  { t: "Wireline pulls the new pipe", d: "Wireline rigs pull about 2 miles of composite pipe at a time through the carrier." },
];

export const COMPARE = [
  { k: "Digging", a: "Dig up and replace the corroded line", b: "Existing steel stays in the ground as the carrier" },
  { k: "Land & easements", a: "New construction and new easements", b: "No new construction or easements needed" },
  { k: "Corrosion", a: "Steel stays exposed to the same enemy", b: "Composite pipe is impervious to corrosion" },
  { k: "Pressure rating", a: "Steel rated to the design", b: "Fully rated on its own, as high as steel" },
  { k: "Time & cost", a: "Full replacement cost and schedule", b: "Back online faster, at a fraction of replacement cost" },
  { k: "Disturbance", a: "Long right-of-way disturbance", b: "Negligible surface and community disturbance" },
];

export const WHY = [
  { i: "shield", t: "Approved", d: "Says the technique is approved by all regulatory bodies in the US and Canada, and proven repeatedly onshore and offshore." },
  { i: "gear", t: "Unaffiliated", d: "Not tied to any pipe manufacturer, so E3 can recommend the product that fits each application." },
  { i: "bolt", t: "Fast numbers", d: "Operators often can't get budget numbers for pipe-in-pipe. E3 gives budgetary pricing quickly, then goes as deep as you need." },
  { i: "users", t: "Veteran team", d: "A purpose-built team that has deployed billions of infrastructure dollars and constructed thousands of miles of pipeline." },
  { i: "globe", t: "Any environment", d: "Frozen tundra to extreme heat, onshore and offshore, for small independents and major integrated operators." },
  { i: "award", t: "The authority in composite", d: "Technicians certified by all major manufacturers install fittings for rehab and new-lay construction." },
];

export const TURNKEY = ["Budgetary pricing", "Material selection", "Flow characteristics", "Scoping & process", "Detailed cost estimates", "Timing", "Permitting & approvals"];
export const LOCATIONS = ["Canada Office", "Canada Operations", "US Office", "US Operations"];
export const REPURPOSE = ["Carbon capture", "Hydrogen transport", "Abandoned lines given a second life"];

export const TICK: [string, string][] = [
  ["3″–20″", "composite pipe sizes"], ["~2 mi", "pulled per pass"], ["US + Canada", "regulatory approval, per E3"], ["On & offshore", "proven repeatedly"],
  ["As high as steel", "pressure ratings"], ["Corrosion-proof", "impervious composite pipe"], ["No new easements", "existing pipe is the carrier"], ["Un-piggable lines", "tethered, cleaned, inspected"],
  ["75% lower", "carbon vs. replacement (BC, per E3)"], ["Fully rated", "on its own, host-independent"], ["Certified", "fitting installers, all major makers"], ["One stop", "budget price to return to service"],
];
