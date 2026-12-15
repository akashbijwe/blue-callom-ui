export const SITE = {
  name: "EFS Facilities Services Group",
  short: "EFS",
  tagline: "Passion. Precision. People.",
  phone: "+971 4 457 7500",
  tel: "+97144577500",
  email: "efs.group@efsme.com",
  bd: "efsg.bd@efsme.com",
  address: "3rd Floor, Bldg #1, Makateb 16, DPC, Sheikh Mohammed Bin Zayed Road, Dubai, United Arab Emirates",
  hours: "Customer service: Monday to Friday, 9:00 AM to 6:00 PM (may vary by location)",
  map: "https://www.google.com/maps/search/?api=1&query=EFS+Facilities+Services+Group+Dubai",
  social: { LinkedIn: "https://www.linkedin.com/company/efsme/", Facebook: "https://www.facebook.com/efsme", Instagram: "https://www.instagram.com/peopleofefs", YouTube: "https://www.youtube.com/c/EFSFacilitiesServicesGroup" },
  old: "https://efsme.com/",
};

export const NAV: [string, string][] = [["Services", "/services"], ["Sectors", "/sectors"], ["About", "/about"], ["Contact", "/contact"]];

export const STATS = [
  { n: 75, suf: "M+", l: "sq. metres of managed space" },
  { n: 500, suf: "+", l: "government and multinational clients" },
  { n: 40, suf: "", l: "operating companies" },
  { n: 75, suf: "+", l: "service lines" },
  { n: 97, suf: "%", l: "client retention" },
];

export type Service = { slug: string; no: string; name: string; short: string; tag: string; img: string; intro: string[]; list: string[]; points: string[] };

export const SERVICES: Service[] = [
  {
    slug: "facilities-management", no: "01", name: "Facilities Management Services", short: "FM Services", img: "/img/ifm.jpg",
    tag: "One stop for integrated facilities management, with performance management at the centre.",
    intro: [
      "EFS covers a vast range of integrated facilities management services with a prime focus on performance management, across multiple service segments, sectors and verticals, so your business can sum up the contract in one place.",
      "We support the business by offering performance and project management of third-party providers, subcontractors and other resources, and we conduct quality assurance of the integrated facility management to make sure the promises made are the ones in execution.",
    ],
    list: ["Management of third-party providers", "Subcontractor specialists", "HSEQ", "Quality assurance", "Call centre management", "Help-desk management", "Contracts compliance", "CAFM system integration", "Life-cycle management"],
    points: ["Public and private sectors", "Strict measures to evaluate and monitor services", "Maintenance executed safely, with preventive measures"],
  },
  {
    slug: "technical-operations-maintenance", no: "02", name: "Technical Operations & Maintenance", short: "Technical O&M", img: "/img/generator.jpg",
    tag: "A dedicated team for technical tasks, with preventive and corrective support on a 24x7 basis.",
    intro: [
      "EFS offers engineering consultancy and a range of services to undertake the complete management of building assets. A specialised technical team is qualified to diagnose technical issues, from fleet management to quality assurance.",
      "Planned preventive and corrective maintenance support runs on a 24x7 basis, so your business has room to expand and put its people on more strategic tasks. We cater to the residential, commercial and retail industries.",
    ],
    list: ["Mechanical services", "Electrical services", "Plumbing services", "HVAC services", "Electrical systems installation", "Fire control services", "Fire fighting services", "Critical engineering services", "Access control services", "CCTV services", "Utilities and infrastructure services"],
    points: ["Preventive planned and corrective maintenance", "Engineering services for building and asset management", "24x7 support"],
  },
  {
    slug: "soft-services", no: "03", name: "Soft Services", short: "Soft Services", img: "/img/window-clean.jpg",
    tag: "Customised soft service solutions from a team trained in house to the standards of each industry.",
    intro: [
      "EFS offers the broadest range of soft services across sectors and verticals among facilities management providers, from reception and mailroom services to payroll management. Trained, reliable professionals handle each client in line with their own industry standards.",
      "We provide more than solutions: we take charge of the problem and resolve it in a timely, organised manner, for commercial, residential and corporate clients.",
    ],
    list: ["Housekeeping and janitorial", "Security and concierge", "Porter services", "Landscaping services", "Catering services", "Pool maintenance", "Lifeguard services", "Laundry management", "Fleet management", "Waste management", "Vending services", "Pest control services", "Valet services management"],
    points: ["Proper in-house training and development", "Standard and customised service scopes", "Long-term client relationships"],
  },
  {
    slug: "fm-consultancy-advisory", no: "04", name: "FM Consultancy & Advisory", short: "Consultancy", img: "/img/advisory.jpg",
    tag: "We understand business objectives, then plan, design and execute the right FM model.",
    intro: [
      "EFS consultancy and advisory experts help private and public enterprises plan, design, develop and execute business development and project management strategies. We review a construction project's layout and highlight operational strategies and specifications.",
      "Based on the analysis of the present condition of an asset, we create life cycles, cost analyses and preservation strategies, helping clients reduce significant operational and capital budget variances.",
    ],
    list: ["Operational performance assessment", "Review and compliance management", "Asset life-cycle and cost analysis", "Project layout and specification review", "Stabilisation and transformation support", "FM model planning and execution"],
    points: ["Experience across sectors and verticals", "Review and compliance focus", "Roadmaps tied to the client's own goals"],
  },
  {
    slug: "project-management-support", no: "05", name: "Project Management & Support", short: "Project Management", img: "/img/plans.jpg",
    tag: "Sustainable, effective target achievement, from initiation through closing up.",
    intro: [
      "A full spectrum of management and support services to sustain the frameworks and processes of a project, for private and public sector organisations, in compliance with local laws and regulations on building health, safety and quality.",
      "EFS assigns experts who understand your goals for initiation, planning, execution and control, and the service is regularly used by the real estate and finance industries among other verticals.",
    ],
    list: ["Condition audits", "Liability management", "3rd party testing", "Space management analysis", "Building handover process", "Build, operate and transfer (BOT) projects", "Fit-out management", "Energy and environment management", "Disaster recovery and business continuity", "Real estate management", "Property and hospitality support services"],
    points: ["Transparency and improvement of the existing situation", "Compliance with health, safety and quality regulations", "Initiation to closure"],
  },
  {
    slug: "bio-clean", no: "06", name: "Bio Clean Services", short: "Bio Clean", img: "/img/bio-2.jpg",
    tag: "Lab-tested, bio-safe sanitisation and disinfection, with a team on standby 24/7.",
    intro: [
      "EFS Bio Clean provides professional cleaning, sanitisation and disinfection for the commercial, residential and public sectors, including schools, hospitals, commercial sites and industrial factories. Work is carried out by an in-house, fully equipped and trained team.",
      "As a disinfection company EFS operates with the approval of Dubai Municipality, and its methodology is aligned with BICSc standards, including sanitising and deodorising harmful sites. Detection of microbiological residues is available on request.",
    ],
    list: ["Disinfection and sanitisation", "Façade-level cleaning", "Residential: apartments and villas", "Trauma and harmful residue clean-up", "Microbiological residue detection (on request)"],
    points: ["24/7 operation availability", "Fully equipped and trained team", "Dubai Municipality approved", "Lab-tested and bio-safe solutions", "Aligned with BICSc standards"],
  },
];

export type Sector = { id: string; name: string; img: string; blurb: string; verticals: { n: string; d: string }[] };
export const SECTORS: Sector[] = [
  {
    id: "ifm", name: "Integrated Facilities Management", img: "/img/ifm.jpg",
    blurb: "Management of multiple segments for medium to large enterprises across public and private sectors, quality-oriented, with dominant performance management and subcontractor management at every level.",
    verticals: [
      { n: "Mixed-use developments", d: "Scalable, complex developments for residential and commercial expansion." },
      { n: "Banking", d: "Computer-aided FM systems with transparency and data security." },
      { n: "Industrial", d: "Impactful industrial FM, including energy audits." },
      { n: "Education", d: "Keeping a dynamic environment that meets the needs of the people in it." },
      { n: "Retail", d: "Round-the-clock help desk, timely store management and upgrades." },
      { n: "Public sector", d: "Custom solutions and strategy for present and future functions." },
      { n: "Oil & gas", d: "Management and contract compliance with safety front of mind." },
      { n: "Hospitality", d: "Health, safety, environment and quality certification." },
      { n: "Integrated workplaces", d: "An integrated management system for seamless productivity." },
    ],
  },
  {
    id: "infrastructure", name: "Infrastructure", img: "/img/infra.jpg",
    blurb: "Asset integrity, a longer asset life cycle and growth for medium to large-scale infrastructure, through optimal planning and use of existing resources.",
    verticals: [
      { n: "Airports", d: "Reliable continuity of technical operations and protocols." },
      { n: "Ground transportation", d: "Stringent procedures and operations aligned with safety standards." },
      { n: "Telecom", d: "Infrastructure that supports high-volume communication without interruption." },
      { n: "Communities", d: "Services for large-scale residential communities and master developments." },
      { n: "Healthcare", d: "FM for hospitals aligned with standard protocols." },
    ],
  },
  {
    id: "hospitality", name: "Leisure & Hospitality", img: "/img/hospitality.jpg",
    blurb: "An adaptable approach for hotels and resorts that want to keep a positive impression on guests, while raising staff efficiency and morale.",
    verticals: [
      { n: "Hospitality", d: "Strategies to improve a hotel or resort's carbon footprint and routine costs." },
      { n: "Facility management", d: "A range of FM services to the standards of hospitality and leisure." },
      { n: "Quality assurance", d: "Close watch on efficiency and quality of overall activities." },
    ],
  },
  {
    id: "security", name: "Security Services", img: "/img/security.jpg",
    blurb: "Trained, vetted security people who know the region's culture, language and legal compliance norms, delivered under the Secure Plus brand.",
    verticals: [
      { n: "Security services", d: "Vetted personnel for events, commercial, residential and office areas." },
      { n: "Concierge services", d: "Well-trained concierges and receptionists for five-star and commercial sites." },
      { n: "Cash-in transit", d: "Background-checked staff for bank runs and ATM replenishment." },
      { n: "Cargo escort", d: "Secure transport of high-value assets and valuables." },
      { n: "Valet parking", d: "Attentive car-park attendants for parking operations." },
      { n: "Lifeguard services", d: "Certified lifeguards qualified for medical aid and rescue." },
      { n: "Security consultancy", d: "Planning, organising and execution of security measures." },
    ],
  },
  {
    id: "staffing", name: "Staffing Solutions", img: "/img/staffing.jpg",
    blurb: "A professional employment organisation within EFS Group, offering workforce solutions to businesses across 25 countries.",
    verticals: [
      { n: "Sourcing & recruitment", d: "Job-specific sourcing, country account leads and a dedicated global point of contact." },
      { n: "Payroll solution", d: "Payroll across the Middle East, North Africa, South Asia and Europe, in line with local regulations." },
      { n: "Staffing solutions", d: "Recruitment, screening, on-boarding, payroll and benefits for temporary, permanent and full-time needs." },
    ],
  },
];

/* Scope guide: indicative mapping of industry -> relevant EFS service lines. */
export const GUIDE: { sector: string; services: string[]; note: string }[] = [
  { sector: "Banking & finance", services: ["facilities-management", "technical-operations-maintenance", "project-management-support"], note: "CAFM-based facilities management with transparency and data security." },
  { sector: "Hotels & resorts", services: ["soft-services", "technical-operations-maintenance", "facilities-management"], note: "Hospitality-standard FM, quality assurance and carbon footprint strategies." },
  { sector: "Healthcare", services: ["bio-clean", "technical-operations-maintenance", "soft-services"], note: "FM aligned with hospital protocols, with Bio Clean disinfection on standby." },
  { sector: "Education", services: ["soft-services", "bio-clean", "facilities-management"], note: "Dynamic environments that meet the needs of students and staff." },
  { sector: "Airports & transport", services: ["technical-operations-maintenance", "facilities-management", "soft-services"], note: "Continuity of technical operations and protocols." },
  { sector: "Residential communities", services: ["soft-services", "technical-operations-maintenance", "bio-clean"], note: "Services for large-scale residential communities and master developments." },
  { sector: "Real estate & developers", services: ["project-management-support", "fm-consultancy-advisory", "facilities-management"], note: "From fit-out and handover through to asset life-cycle management." },
  { sector: "Oil, gas & industrial", services: ["technical-operations-maintenance", "facilities-management", "fm-consultancy-advisory"], note: "Contract compliance and safety-led operations, with energy audits." },
];

export const AWARDS: { y: string; t: string; by: string }[] = [
  { y: "2024", t: "EFSIM Facilities Management Company: Top 10 Happiest Companies for Work", by: "IT Future Summit, Saudi Arabia" },
  { y: "2023", t: "IFM Company of the Year", by: "Saudi Arabia Cleaning, Waste Management and FM Awards" },
  { y: "2023", t: "The Middle East's Sustainable 100", by: "Forbes Middle East" },
  { y: "2023", t: "People First Leader in the Private Sector", by: "GCC GOV HR Awards" },
  { y: "2023", t: "Silver Award for Business Excellence", by: "Sheikh Khalifa Excellence Awards" },
  { y: "2022", t: "Recognition for CSR practices at the workplace", by: "Dubai Chamber of Commerce" },
  { y: "2021", t: "Technology and Innovation in FM", by: "BNC Publishing, Innovation in FM Awards" },
  { y: "2020", t: "Industry best labour practices and welfare", by: "Taqdeer Awards" },
];

export const TIMELINE: { y: string; t: string }[] = [
  { y: "2011", t: "First regional contract to deliver IFM services for Citibank across the region." },
  { y: "2012", t: "Launched FM operations in Lebanon and took over Dalkia India's operations, with a presence across 65 cities in India." },
  { y: "2013", t: "Launched operations in Pakistan and Bangladesh; established FM operations in Jordan and Mauritius." },
  { y: "2015", t: "Expanded into Turkey and Sri Lanka and introduced Secure Plus security services." },
  { y: "2019", t: "Acquired the EXPO 2020 integrated facilities management contract." },
  { y: "2021", t: "Launched the region's first Centre of Excellence in cleaning services and established a worker welfare foundation." },
  { y: "2024", t: "Launched the EFSIM Skills Development Academy in Aligarh, India." },
];

export const REGIONS: { r: string; offices: { n: string; e: string }[] }[] = [
  { r: "UAE & Group", offices: [
    { n: "Group (Dubai HQ)", e: "efs.group@efsme.com" }, { n: "Dubai", e: "efs.dubai@efsme.com" }, { n: "Abu Dhabi", e: "efs.abudhabi@efsme.com" }, { n: "Al Ain", e: "efs.group@efsme.com" },
  ] },
  { r: "Middle East", offices: [
    { n: "Bahrain", e: "efs.bahrain@efsme.com" }, { n: "Saudi Arabia (Riyadh, Jeddah, Al Khobar)", e: "efs.ksa@efsme.com" }, { n: "Lebanon", e: "efs.lebanon@efsme.com" }, { n: "Qatar", e: "efs.qatar@efsme.com" }, { n: "Kuwait", e: "efs.kuwait@efsme.com" }, { n: "Oman", e: "efs.oman@efsme.com" }, { n: "Jordan", e: "efs.jordan@efsme.com" },
  ] },
  { r: "Africa", offices: [
    { n: "Mauritius", e: "efs.mauritius@efsme.com" }, { n: "Kenya", e: "efs.kenya@efsme.com" }, { n: "Tunisia", e: "efs.tunisia@efsme.com" }, { n: "Morocco", e: "efs.morocco@efsme.com" },
  ] },
];

export const COUNTRIES: Record<string, string[]> = {
  "Middle East": ["Bahrain", "Jordan", "Saudi Arabia", "Kuwait", "Lebanon", "Oman", "Qatar", "UAE"],
  Africa: ["Egypt", "Ethiopia", "Kenya", "Mauritius", "Morocco", "Nigeria", "Sudan", "Tunisia"],
  "South Asia": ["Bangladesh", "India", "Pakistan", "Sri Lanka"],
  Europe: ["Turkey"],
};

export const FAQS = [
  { q: "What are the customer service hours of EFS?", a: "EFS customer service operates during regular business hours, typically Monday to Friday, 9:00 AM to 6:00 PM. Hours may vary based on your location." },
  { q: "What is the customer service contact number?", a: "You can contact customer service on +971 4 457 7500 for enquiries and grievances." },
  { q: "Where is the EFS Dubai head office?", a: "3rd Floor, Building 1, Makateb 16, Dubai Production City (IMPZ), Sheikh Mohammed Bin Zayed Road, Dubai, United Arab Emirates." },
  { q: "Does EFS provide consulting services?", a: "Yes. EFS offers FM consulting and advisory services for growing enterprises." },
  { q: "What engineering services does EFS offer?", a: "EFS provides specialised engineering services across a selection of its operating companies, varying by region. See the services pages for the technical operations and maintenance scope." },
  { q: "How do I apply for a job at EFS?", a: "Visit the EFS careers page and click 'Work with Us', then follow the instructions. For walk-in interviews and recruitment events, follow the EFS social media pages." },
  { q: "What is the email address of EFS Facilities Services Group?", a: "You can email efs.group@efsme.com for general queries and more information." },
];

export const CERTS = ["ISO 9001:2015 Quality", "ISO 14001:2015 Environmental", "ISO 45001:2018 Occupational Health & Safety", "ISO/IEC 27001:2022 Information Security"];
