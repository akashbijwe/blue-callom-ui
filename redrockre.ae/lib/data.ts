import type { Listing } from "./listings";

export const SITE = {
  name: "RedRock Real Estate",
  since: 2004,
  phone: "+971 4 589 8159",
  tel: "+97145898159",
  email: "info@redrockre.ae",
  mdEmail: "jj@redrockre.ae",
  wa: "971501413813",
  waDisplay: "+971 50 141 3813",
  rera: "15759",
  dubai: { name: "Dubai office", lines: ["1807, The Exchange Tower", "Business Bay, Dubai, UAE"], map: "https://maps.app.goo.gl/NMuT9n1Zn8S7W5yS6" },
  sharjah: { name: "Sharjah office", lines: ["324 Block B, Al Fardan Center", "Al Majaz 3, Buhierah Corniche, Sharjah, UAE"], map: "https://maps.app.goo.gl/VAvS1dZcgpvExCHx7" },
  social: { Facebook: "https://www.facebook.com/redrockuae", Instagram: "https://www.instagram.com/redrockuae/", LinkedIn: "https://www.linkedin.com/company/redrockuae/", YouTube: "https://www.youtube.com/@redrockuae", X: "https://x.com/redrockuae" },
  old: "https://redrockre.ae/",
};

export const NAV: [string, string][] = [["Properties", "/properties"], ["Services", "/services"], ["Insights", "/insights"], ["About", "/about"], ["Contact", "/contact"]];

export const STATS = [
  { n: 1500, s: "+", l: "Warehouse units managed" },
  { n: 2500, s: "+", l: "Landlords" },
  { n: 800, s: "+", l: "Active properties" },
  { n: 20000, s: "+", l: "Clients served" },
];

export const AREAS = ["Al Quoz", "Dubai Investment Park", "Ras Al Khor", "Jebel Ali", "JAFZA", "Umm Ramool", "Warsan", "Nad Al Hammar", "Al Qusais", "National Industrial Park", "Dubai Internet City", "Business Bay", "Sheikh Zayed Road", "Jumeirah Lake Towers", "Ajman", "Al Khawaneej", "Sharjah Industrial"];

export const SPACES = ["Warehouses", "Self Storage", "Offices", "Showrooms", "Shops", "Labour Camps", "Commercial Plots"];

export type Service = {
  slug: string; group: "property" | "project" | "head"; name: string; icon: string; short: string;
  intro?: string; points: string[]; pointsTitle: string;
  extra?: { title: string; body?: string; items: string[] }[];
};

export const SERVICES: Service[] = [
  {
    slug: "property-management", group: "property", name: "Property Management", icon: "building",
    short: "Marketing, tenant due diligence, Ejari, rent collection and day-to-day care of your commercial property.",
    pointsTitle: "What we handle",
    points: ["Marketing of property on various portals", "Tenants' due diligence", "Monthly financial tenant report", "Tenancy contract preparation", "Registration and cancellation of Ejari", "Renewal notices to tenants", "Check-in and check-out services", "Rental collection, PDCs and deposit to landlord's account", "DEWA connection, move-in and move-out", "Handling waste management company", "Handling firefighting company", "Handling pest control company", "Handling common area cleaning company", "Representing landlord for any legal cases", "Reporting any maintenance issues to landlord", "Providing watchman at site"],
  },
  {
    slug: "maintenance-of-property", group: "property", name: "Maintenance of Property", icon: "wrench",
    short: "Approvals, fit-outs, MEP, epoxy flooring, insulation, painting, glass, cladding and partitions.",
    intro: "A skilled team providing professional property maintenance and technical services: high quality, cost-effective and reliable solutions tailored to your business needs.",
    pointsTitle: "Technical services",
    points: ["DM and DCD approvals", "Interior fit-outs", "MEP services (mechanical, electrical, plumbing)", "Epoxy flooring solutions", "Ceiling insulation", "Painting solutions", "Glass and aluminium works", "Wall cladding", "Gypsum partitions and false ceilings"],
    extra: [
      { title: "DM and DCD approvals", body: "Compliance with Dubai Municipality building codes and Dubai Civil Defense fire-safety approvals. RedRock handles all documentation and coordination with the authorities.", items: [] },
      { title: "Interior fit-outs", items: ["Space planning and design", "Partitioning and false ceilings", "Flooring solutions", "Electrical and lighting installations", "Custom-built furniture and storage solutions"] },
      { title: "MEP services", items: ["HVAC", "Electrical works: wiring, panels, lighting", "Plumbing: piping, drainage, water supply", "Firefighting systems: sprinklers and safety compliance"] },
      { title: "Epoxy flooring", items: ["Seamless finish, easy to clean and maintain", "Slip-resistant, enhances workplace safety", "Heavy-duty performance under footfall and machinery loads"] },
      { title: "Ceiling insulation", items: ["Thermal insulation to reduce heat transfer and energy costs", "Soundproofing solutions", "Moisture-resistant materials"] },
    ],
  },
  {
    slug: "research-and-consultancy", group: "property", name: "Research and Consultancy", icon: "chart",
    short: "Market research, pricing studies, highest and best use, portfolio advisory and strategy.",
    intro: "Our market research reports and white papers capture the key fundamentals and trends shaping real estate decisions in the UAE, backed by data from our brokerage network.",
    pointsTitle: "Our services include",
    points: ["Market research and benchmarking studies", "Project positioning and pricing studies", "Highest and best use studies", "Portfolio advisory and optimisation", "Real estate market strategy", "Feasibility studies", "Master planning, redevelopment and phasing advisory"],
  },
  {
    slug: "capital-markets", group: "property", name: "Capital Markets", icon: "bolt",
    short: "Investment advisory, acquisition strategy and disposition guidance across commercial sectors.",
    intro: "Investment advisory, asset acquisition and portfolio management, supported by a global network of investment professionals and a UAE-based team.",
    pointsTitle: "Sectors we cover",
    points: ["Industrial", "Lands", "Offices", "Retail", "Labour camps", "Warehouses", "Hospitality"],
    extra: [
      { title: "Investment expertise", body: "From rigorous due diligence to real-time market intelligence, every opportunity is aligned with the client's long-term financial goals.", items: [] },
      { title: "Tailored acquisition strategies", body: "Acquisition plans built around your financial objectives and risk appetite, across office, retail, warehouse and industrial property.", items: [] },
      { title: "Expert disposition guidance", body: "Valuation models and market trend analysis to help you decide whether to sell, hold or reposition an asset.", items: [] },
    ],
  },
  {
    slug: "tenant-representation", group: "property", name: "Tenant Representation", icon: "key",
    short: "Lease negotiation, acquisitions, portfolio strategy and lease management for occupiers.",
    intro: "Expert property advisory for commercial occupiers in the UAE, whether negotiating leases, purchasing or disposing of commercial space.",
    pointsTitle: "Our services include",
    points: ["Acquisitions, dispositions and build-to-suits", "Single location assignments", "Strategic consulting", "Multi-site portfolio strategy", "Lease management"],
  },
  {
    slug: "landlord-agency-leasing", group: "property", name: "Landlord Agency Leasing", icon: "layers",
    short: "Pricing, marketing, photography and reporting to lift visibility, rates and occupancy.",
    intro: "Strategic advisory for commercial property owners, focused on asset visibility, leasing activity, rental rates and occupancy.",
    pointsTitle: "Our services include",
    points: ["Comprehensive pricing analysis and marketing strategy advisory", "Management and appointment of retail consultants for strategy and tenant mix", "Target audience and competitor analysis", "Professional photography and property presentation", "Execution of marketing channels and activities", "Regular landlord status updates and reporting", "Appointment and management of third-party brokers"],
  },
  {
    slug: "head-lease", group: "head", name: "Head Lease", icon: "shield",
    short: "One tenant, one agreement, fixed income: RedRock leases your entire warehouse compound.",
    intro: "Also known as Lease Underwriting: RedRock becomes the single tenant of your entire warehouse compound under one lease, and pays a fixed rent for the agreed term.",
    pointsTitle: "What this means for the owner",
    points: ["Fixed and predictable rental income throughout the agreed lease term", "One tenant and one lease agreement instead of multiple occupiers", "No vacancy risk for the property owner", "No tenant collection and follow-up: RedRock manages the sub-tenants", "Reduced operational involvement", "Professional leasing and property management handled by RedRock", "Reduced exposure to tenant defaults and evictions", "Greater certainty of cash flow"],
    extra: [
      { title: "From assessment to fixed income", items: ["Property assessment: location, condition, market positioning and rental potential, then a proposed fixed rental value and lease tenure", "Agreement and advance payment security: a single Head Lease Agreement, with post-dated cheques provided in advance", "Complete leasing and management takeover: sub-leasing, tenant management and facilities coordination", "Fixed and predictable income: you receive the agreed rent for the full lease tenure"] },
    ],
  },
  { slug: "feasibility-study", group: "project", name: "Feasibility Study", icon: "eye", short: "Technical, market, site and investment feasibility and risk assessment.", pointsTitle: "Scope", points: ["Project feasibility study", "Technical feasibility study", "Market feasibility study", "Site feasibility assessment", "Development feasibility study", "Investment feasibility analysis", "Cost-benefit analysis", "Risk and viability assessment", "Pre-development feasibility study"] },
  { slug: "project-management", group: "project", name: "Project Management", icon: "crane", short: "Risk, design coordination, tendering support, cost management and contract administration.", pointsTitle: "Scope", points: ["Feasibility studies and risk management", "Design management and coordination", "Tendering support", "Cost management and quantity surveying", "Contract administration"] },
  { slug: "architectural-and-interior-design", group: "project", name: "Architectural and Interior Design", icon: "layers", short: "Concept to construction documents, 3D visualisation, interiors and MEP design.", pointsTitle: "Scope", points: ["Conceptual design aligned with client vision and project goals", "3D visualisation and rendering services", "Interior design", "Structural and MEP design", "Design development and detailed drawings", "Construction documentation: comprehensive plans and specifications for contractors", "Authority approvals and coordination with municipal authorities"] },
  { slug: "engineering-consultancy", group: "project", name: "Engineering Consultancy", icon: "tape", short: "Civil, structural, MEP, geotechnical, fire and life safety and more.", pointsTitle: "Scope", points: ["Civil engineering consultancy", "Structural engineering consultancy", "Mechanical engineering consultancy", "Electrical engineering consultancy", "MEP engineering consultancy", "Geotechnical engineering consultancy", "Infrastructure engineering consultancy", "Road and highway engineering", "Water and wastewater engineering", "Fire and life safety engineering", "HVAC engineering consultancy", "Building services engineering", "Environmental engineering consultancy", "Construction engineering consultancy", "Value engineering services", "Engineering design and documentation", "Technical due diligence", "Engineering inspection and assessment", "Project management consultancy", "Engineering supervision and site support"] },
  { slug: "authority-approvals", group: "project", name: "Authority Approvals", icon: "doc", short: "Building permits, municipality, civil defense, utilities and completion approvals.", pointsTitle: "Scope", points: ["Building permit approval", "Planning approval", "Municipality approval", "Civil Defense approval", "MEP authority approval", "Electrical approval", "Water and drainage approval", "Utility connection approval", "Environmental approval", "Fire and life safety approval", "Master plan approval", "Land use approval", "Change of use approval", "Development permit approval", "Signage permit approval", "Shop drawing approval", "Completion certificate approval", "Final inspection and occupancy approval"] },
  { slug: "project-control", group: "project", name: "Project Control", icon: "activity", short: "Planning, scheduling, cost control, earned value, delay analysis and KPI reporting.", pointsTitle: "Scope", points: ["Project planning and scheduling", "Baseline schedule development", "Progress monitoring and reporting", "Cost control and monitoring", "Budget management", "Earned value management (EVM)", "Schedule delay analysis", "Time impact analysis", "Cost forecasting", "Cash flow management", "Resource planning and monitoring", "Manpower and equipment tracking", "Procurement schedule monitoring", "Change order management", "Variation management", "Risk and opportunity management", "Project performance analysis", "Dashboard and KPI reporting", "Claims and extension of time support", "Project closeout and final reporting"] },
  { slug: "tendering-and-cost-management", group: "project", name: "Tendering and Cost Management", icon: "calendar", short: "Tender strategy, BOQ, cost estimation, bid analysis and final accounts.", pointsTitle: "Scope", points: ["Tender strategy and planning", "Tender documentation", "Bill of quantities (BOQ)", "Cost estimation", "Preliminary cost planning", "Detailed cost estimation", "Tenderer prequalification", "Contractor evaluation", "Tender issuance and management", "Tender clarifications", "Tender evaluation and comparison", "Commercial bid analysis", "Value engineering", "Budget development and control", "Cash flow forecasting", "Cost monitoring and reporting", "Variation and change cost assessment", "Payment certification and valuation", "Final account preparation", "Cost audit and financial review"] },
  { slug: "construction-site-supervision", group: "project", name: "Construction Site Supervision", icon: "flag", short: "On-site supervision, quality control, progress reports and HSE compliance.", pointsTitle: "Scope", points: ["On-site supervision", "Quality assurance and control", "Progress tracking and reporting", "Health, safety and environmental compliance", "Issue resolution and technical support"] },
];

export const INSIGHTS = [
  { t: "Emerging Markets for Dubai Commercial Office Real Estate in 2025", d: "17 Mar 2025", img: "/img/i/offices.jpg", href: "https://redrockre.ae/insights/emerging-markets-for-dubai-commercial-office-real-estate-in-2025-/42" },
  { t: "Dubai Commercial Real Estate Market Trends and Insights, Early 2025 (Jan-Feb)", d: "10 Mar 2025", img: "", href: "https://redrockre.ae/insights/dubai-commercial-real-estate-market-trends-and-insights-–-early-2025-jan--feb/41" },
  { t: "Why Al Quoz Remains a Prime Location for Warehouse Rentals in Dubai", d: "28 Feb 2025", img: "/img/i/quoz.jpg", href: "https://redrockre.ae/insights/why-al-quoz-remains-a-prime-location-for-warehouse-rentals-in-dubai/40" },
  { t: "Dubai's Population Growth: Driving Commercial Real Estate Trends", d: "Mar 2025", img: "", href: "https://redrockre.ae/insights/dubai-s-population-growth-driving-commercial-real-estate-trends/35" },
];

export const FIND_OPTIONS = ["Property Management", "Property Technical Services", "Research and Consultancy", "Capital Markets", "Tenant Representation", "Landlord Agency Leasing"];

export const aed = (n: number) => n.toLocaleString("en-US", { maximumFractionDigits: 0 });
export const aedShort = (n: number) => n >= 1e6 ? `${(n / 1e6).toFixed(n % 1e6 ? 2 : 0).replace(/\.?0+$/, "")}M` : aed(n);

export const waLink = (num: string, text: string) => `https://api.whatsapp.com/send?phone=${num.replace(/\D/g, "")}&text=${encodeURIComponent(text)}`;
export const waFor = (l: Listing) => waLink(l.tel, `Hello, I am looking to speak to a property advisor regarding '${l.title}'. Kindly assist!`);
export const rateTxt = (l: Listing) => l.rate.toFixed(2);
