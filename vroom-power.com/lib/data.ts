export const EMAIL = "robin@vroom-power.com";
export const SITE = "https://www.vroom-power.com";
export const MAIL = (subject: string, body = "") => `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

export const STATS = [
  { v: 98, s: "%", l: "System efficiency, up to" },
  { v: 0, s: "", l: "Batteries required" },
  { v: 0, s: "", p: "$", l: "Permitting cost" },
  { t: "ITC", l: "Tax credit eligible" },
  { t: "AFWERX", l: "DoD certified" },
  { t: "USA", l: "Manufactured" },
];

export const HOW = [
  { i: "sun", t: "Sunlight in", d: "Solar panels feed DC power straight to the control center. No battery bank to charge first." },
  { i: "gear", t: "Intelligence decides", d: "Direct Solar Intelligence and the Vroom Forecaster measure what's available and route it, before anything is stored." },
  { i: "plug", t: "Power out", d: "Four standard AC outlets deliver up to 3,000 W. Add battery, generator or grid backup through the built-in transfer switch." },
];

export const COMPARE = [
  { k: "Storage", a: "Battery bank to buy, charge and replace", b: "None required. Battery is optional backup" },
  { k: "Efficiency", a: "80–85% for battery-dependent systems", b: "Up to 98%" },
  { k: "Permitting", a: "Net metering and utility interconnection", b: "No permitting, no net metering, no grid connection" },
  { k: "Install", a: "Electrician, hardwiring, programming", b: "Plug-and-play. 2 friends, 2 tools, 2 hours" },
  { k: "Backup", a: "Add-on hardware", b: "Built-in Automatic Transfer Switch for battery, generator or grid" },
];

export const SPECS = [
  ["AC output", "Up to 3,000 W"],
  ["DC input", "Handles 5,000–6,000 W"],
  ["Efficiency", "Up to 98%"],
  ["Outlets", "4 standard AC outlets"],
  ["Backup", "Integrated Automatic Transfer Switch (ATS)"],
  ["Status", "Color-coded lights and a solar fuel gauge light bar"],
  ["Cables", "51 in (1.3 m) plug-and-play, 1500 V-rated and UV-protected"],
  ["4-panel kit peak", "1,680–1,740 W of solar"],
  ["8-panel kit", "Up to 3,000 W AC"],
  ["Cloud cover", "About 20% of rated output in heavy cloud, 40–50% in light cloud"],
];

export const KIT = [
  { t: "4 solar panels", d: "395–550 W each" },
  { t: "Racking", d: "Roof racking, Vroom Rack for trailers, or PowerRack ground mount" },
  { t: "VS3000 control center", d: "The brain. Four outlets, ATS, solar fuel gauge" },
  { t: "Plug-and-play cables", d: "51 in, 1500 V-rated, UV-protected" },
];

export const MARKETS = [
  { k: "Agriculture", v: 187, i: "leaf", d: "3.2M+ U.S. structures without reliable off-grid power: barns, outbuildings, water wells." },
  { k: "Mobile fleets", v: 94, i: "truck", d: "Contractors, landscapers and food trucks powering tools from a trailer." },
  { k: "Disaster relief", v: 63, i: "shield", d: "FEMA, NGOs and state emergency agencies needing fast, fuel-free power." },
  { k: "DoD / Government", v: 51, i: "flag", d: "AFWERX certification opens a fast-track to government procurement." },
  { k: "RV, cabin & tiny home", v: 29, i: "home", d: "Cabins, sheds, container homes and the off-grid lifestyle." },
  { k: "EV charging", v: 28, i: "bolt", d: "Rural and remote EV infrastructure." },
];

export const FAQ = [
  { q: "When is the VS3000 available?", a: "Now. The first production run is complete and units are in stock. The VS3000 is sold through Vroom Power Authorized Dealers." },
  { q: "How do I add a battery, generator or grid backup?", a: "Through the fully integrated Automatic Transfer Switch. A color-coded light system shows whether you are running on solar or backup." },
  { q: "What do I need for a full setup?", a: "Four panels, a racking system, the VS3000 control center and cables. Installation is plug-and-play: 2 friends, 2 tools, 2 hours." },
  { q: "What peak output can I expect with four panels?", a: "About 1,680–1,740 W of solar. Eight-panel kits reach up to 3,000 W AC." },
  { q: "What happens on cloudy days?", a: "Expect about 20% of rated output under heavy cloud and 40–50% in light cloud. Smart load management prioritizes what runs." },
  { q: "Does it store energy?", a: "No. It works like on-demand power: it figures out what's available first, then delivers it. Storage is optional." },
];

export const TEAM = [
  { n: "Luke Phelps", r: "Founder & CEO", img: "/img/luke.png", b: "Founded Phelps Homes (2004), Phelps Farm Service (2009), Red Barn Solar (2016) and Vroom Power (2021)." },
  { n: "James Bartley", r: "Chief Technology Officer", img: "/img/james.jpg", b: "Master electrician who leads inverter development." },
  { n: "Robin Loyed", r: "Sales & Marketing Director", img: "/img/robin.jpg", b: "Former IBM, Sprint and IGT executive." },
];

export const RECOGNITION = [
  "TOWA Industries signs first distribution agreement with Vroom Power (Mar 2026)",
  "Springfield Business Journal names Vroom Power the Coolest Thing Made in MO (2025)",
  "Named in the Rice University Clean Energy Accelerator Class 4 cohort",
  "Receives an AFWERX award, covered by PV Magazine and Brite Energy Innovators",
];

export const WHY = [
  { i: "shield", t: "Patent-pending", d: "Smart Solar Management, the Vroom Forecaster and the Vroom Rack." },
  { i: "flag", t: "Made in USA", d: "Manufactured in the U.S., with Made-in-USA and solar ITC credits for customers." },
  { i: "award", t: "AFWERX certified", d: "Validated through the U.S. Air Force's innovation program." },
  { i: "users", t: "Authorized dealers", d: "Sold, quoted and installed through a growing dealer network." },
];
