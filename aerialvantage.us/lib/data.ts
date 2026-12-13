export const EMAIL = "Info@aerialvantage.us";
export const ADDRESS = ["325 East Grand River Avenue, Suite 324A", "East Lansing, MI 48823"];
export const SOCIAL = {
  LinkedIn: "https://www.linkedin.com/company/aerial-vantage-us/",
  Facebook: "https://www.facebook.com/AerialVantageUS",
  X: "https://mobile.twitter.com/AerialVantageUS",
};
export const SITE = "https://aerialvantage.us";
export const MAIL = (subject: string, body = "") => `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

export const OFFERINGS = [
  { i: "layers", t: "Accelerate", tag: "Software platform", d: "A geospatial intelligence platform that processes, analyzes, stores and presents drone data with AI, in one web-based workspace.", href: "/platform" },
  { i: "route", t: "FLOE", tag: "Mission planning", d: "Fleet Logistics Optimization Engine. Plans and optimizes routes for fleets of uncrewed aircraft, built on NASA-funded research.", href: "/floe" },
  { i: "drone", t: "Drone Flights as a Service", tag: "We fly it for you", d: "We plan, fly and log your mission, collect the data to your needs and upload it to Accelerate for review.", href: "/services" },
  { i: "chart", t: "Data & Imagery Analytics", tag: "AI / ML", d: "Deep-learning models on imagery, video, weather and radar data, plus data scientists on demand.", href: "/services#analytics" },
];

export const INDUSTRIES = [
  { k: "Agriculture", i: "leaf", img: "/img/ag.jpg", d: "Crop surveys, weed detection, boundaries, crop management, irrigation planning, resource distribution and disaster response.", pts: ["Red-edge and NIR bands, NDVI and NDRE", "Thermal imaging for irrigation planning", "Centimeter-level maps"] },
  { k: "Energy", i: "bolt", img: "/img/energy.jpg", d: "Site assessments, 3D mapping and thermal imaging across distributed infrastructure.", pts: ["Power lines and pipelines", "Solar farms", "Thermal and 3D inspection"] },
  { k: "Natural resources", i: "mountain", img: "/img/nat.jpg", d: "Forestry and mining intelligence from repeatable, comparable drone runs.", pts: ["Forestry", "Mining", "Change detection over time"] },
  { k: "Municipal & public sector", i: "city", img: "/img/muni.jpg", d: "Planning and managing drone missions for cities, public safety and security.", pts: ["Smart cities", "Public safety", "Priority routing"] },
];

export const PLATFORM_TABS = [
  { k: "Areas of Interest", img: "/img/aoi.png", d: "Draw polygons on the map to group your work sites. Every project and flight hangs off an area of interest, so nothing gets lost.", pts: ["Polygon-based work sites", "Group projects by location", "Web-based interface"] },
  { k: "Projects", img: "/img/projects.png", d: "Each project inside an AOI has a name, description, status, data repository and workflow, so teams always know where things stand.", pts: ["Status and workflow per project", "Dedicated data repository", "Reporting for each stakeholder"] },
  { k: "Runs", img: "/img/gis.png", d: "A run is one data collection. Each is processed the same way every time, so you can compare results over time with confidence.", pts: ["Repeatable processing", "Compare run against run", "Customized real-time alerts"] },
  { k: "Metadata", img: "/img/meta.png", d: "Provenance and lineage for every dataset: which pilot, which sensor, which processing job. Auditable by design.", pts: ["Pilot, sensor and job lineage", "Secure storage, cloud or on-premise", "Simplified extraction from sensors"] },
];

export const FEATURES = [
  { i: "layers", t: "AOI & project model", d: "Polygons group work sites. Projects carry status, repository and workflow." },
  { i: "clock", t: "Repeatable runs", d: "Each collection is processed the same way, so change over time is comparable." },
  { i: "db", t: "Metadata & lineage", d: "Pilot, sensor and processing-job provenance for every dataset." },
  { i: "shield", t: "Secure storage", d: "Cloud or on-premise data storage, depending on how your organization works." },
  { i: "bell", t: "Real-time alerts", d: "Customized alerts so the right people hear about the right change." },
  { i: "chart", t: "Flexible reporting", d: "Reports shaped for different stakeholders, from the field to the boardroom." },
];

export const FLOE_FEATURES = [
  { i: "route", t: "Multi-objective optimization", d: "Takeoff, landing and staging points chosen against battery, comms range, timing, weather and crew cost." },
  { i: "shield", t: "Airspace and terrain aware", d: "Routes avoid restricted airspace and terrain, and re-plan dynamically when conditions change." },
  { i: "gear", t: "PX4-compatible", d: "Integrates with PX4 autopilots, with ground control, simulation and testing in one platform." },
  { i: "users", t: "Scales with your fleet", d: "Scheduling from one or two operator teams up to large fleets, with a live fleet dashboard." },
];

export const WHY = [
  { i: "plane", t: "Aviation first", d: "More than 20 years of leaders and pilots in crewed and uncrewed aviation." },
  { i: "award", t: "NASA-funded roots", d: "FLOE is built on NASA-funded UA-FFOpt research, now transitioning toward commercial readiness." },
  { i: "shield", t: "BVLOS-ready operations", d: "Says it holds best-in-class FAA waivers to fly BVLOS agricultural missions." },
  { i: "chart", t: "AI and ML in-house", d: "Data scientists who train, validate, deploy and scale deep-learning models." },
  { i: "leaf", t: "Agronomy expertise", d: "Staff agronomists and economists who speak the grower's language." },
  { i: "globe", t: "End to end", d: "We collect the data, manage the data and analyze the data. Use all of it, or only the parts you need." },
];

export const STEPS = [
  { t: "We collect the data", d: "Drone flights planned, flown and logged to the needs of your use case." },
  { t: "We manage the data", d: "Everything lands in Accelerate with metadata, lineage and secure storage." },
  { t: "We analyze the data", d: "AI and machine learning, computer vision and thermal analysis turn imagery into decisions." },
];

export const NEWS = [
  { d: "Nov 2026", t: "Aerial Vantage and Central Prairie Co-op announce a partnership on drone-based agricultural intelligence", u: "https://aerialvantage.us/2026/11/aerial-vantage-central-prairie-coop-partnership/" },
  { d: "Apr 2026", t: "FLOE: autonomous mission planning", u: "https://aerialvantage.us/2026/04/floe-autonomous-mission-planning/" },
  { d: "Mar 2026", t: "Optimizing uncrewed aircraft fleet and flight operations", u: "https://aerialvantage.us/2026/03/optimizing-uncrewed-aircraft-fleet-and-flight-operations/" },
  { d: "Jul 2023", t: "Aerial Vantage named in Gartner research publication in spectral imaging solutions", u: "https://aerialvantage.us/2023/07/aerial-vantage-named-in-gartner-research-publication-as-a-leader-in-spectral-imaging-solutions/" },
];

export const TEAM = [
  { n: "Chris Brinton", r: "Chief Executive Officer", b: "More than two decades of R&D experience in advanced analytics. Founded Mosaic Data Science in 2014 and Mosaic ATM in 2004. MS Electrical Engineering, Stanford; BSE Mechanical and Aerospace Engineering, Princeton." },
  { n: "Shawn Engelland", r: "Director of Engineering", b: "Retired NASA aerospace engineer who managed NASA's Airspace Technology Demonstrations project. Joined Aerial Vantage in June 2023, combining aviation and agriculture." },
];

export const VALUES = ["Integrity", "Accountability", "Innovation", "Safety", "Quality"];
