export const SITE = {
  name: "Fitout Bureau Interiors",
  short: "Fit Out Bureau",
  since: 2013,
  phone: "+971 55 439 3355",
  tel: "+971554393355",
  phone2: "+971 4 288 8999",
  tel2: "+97142888999",
  wa: "https://wa.me/97142888999",
  email: "info@fitoutbureau.com",
  address: ["B-05, Behind Gold and Diamond Park", "Fitout Bureau Interiors, 28898", "Dubai Al Quoz 3"],
  map: "https://www.google.com/maps/search/?api=1&query=Fitout+Bureau+Interiors+Behind+Gold+and+Diamond+Park+Al+Quoz+3+Dubai",
  hours: [["Monday to Friday", "8:30 – 6:00"], ["Saturday", "8:30 – 2:00"], ["Sunday", "Off"]] as [string, string][],
  social: {
    Instagram: "https://www.instagram.com/fitoutbureauinteriors/?hl=en",
    LinkedIn: "https://www.linkedin.com/company/fitout-bureau-interiors/",
    Facebook: "https://www.facebook.com/fitoutbureauinteriors",
    YouTube: "https://www.youtube.com/@fitoutbureauinteriors8681",
    X: "https://twitter.com/fitoutbureau/",
  } as Record<string, string>,
};

export const NAV: [string, string][] = [["Projects", "/projects"], ["Services", "/services"], ["About", "/about"], ["Contact", "/contact"]];

export type Cat = "Residential and Villas" | "Commercial" | "Retail" | "Hospitality";
export const CATS: Cat[] = ["Residential and Villas", "Commercial", "Retail", "Hospitality"];

export type Shot = { src: string; cat: Cat; title?: string; place?: string; alt: string };

const g = (src: string, cat: Cat, alt: string, title?: string, place?: string): Shot => ({ src: `/img/${src}.jpg`, cat, alt, title, place });

/* Named projects come straight from the "Featured Projects" list on the original homepage. */
export const FEATURED: Shot[] = [
  g("elite-residence", "Residential and Villas", "Open-plan living and dining room with a feature ceiling", "Elite Residence", "Dubai Marina"),
  g("costa-coffee", "Retail", "Costa Coffee outlet with timber ceiling and planter seating", "Costa Coffee", "Marina Mall, Abu Dhabi"),
  g("masaar-loop", "Hospitality", "Masaar Track bike hub with outdoor seating around a tree", "Masaar-Loop Bike Hub by Arada", "Sharjah"),
  g("kado", "Retail", "Kado fine sweets boutique with sculptural light feature", "Kado Fine Sweets", "Mirdif, Dubai"),
  g("heart-of-europe", "Commercial", "Sales gallery with illuminated round model table and aquarium wall", "The Heart of Europe", "Dubai"),
  g("artal", "Retail", "Fashion store with a tree set into a lit planter and wall displays", "Artal by Arada", "Sharjah"),
  g("carlton", "Hospitality", "Hotel restaurant with a timber lattice booth and dining tables", "Carlton Dubai Creek Hotel", "Dubai"),
  g("idp", "Commercial", "Education and IELTS testing reception with marble desk", "IDP Education and IELTS Testing", "Dubai"),
];

const C = (n: string, a: string) => g(n, "Commercial", a);
const R = (n: string, a: string) => g(n, "Retail", a);
const H = (n: string, a: string) => g(n, "Hospitality", a);
const V = (n: string, a: string) => g(n, "Residential and Villas", a);

export const GALLERY: Shot[] = [
  ...FEATURED,
  C("c01", "White marble reception with curved lounge seating"),
  C("c02", "Executive office with timber ceiling and dark joinery"),
  C("c03", "Director's office with patterned floor and feature door"),
  C("c04", "Reception with vertical timber slats and marble desk"),
  C("c05", "Corner office with skyline views"),
  C("c06", "Open-plan studio with exposed services and breakout area"),
  C("c07", "Curved reception desk with arched glass partition"),
  C("c09", "Large executive lounge with sculpted seating"),
  C("c10", "Sales office with a floating ceiling and branded model desk"),
  C("c11", "Glazed atrium lounge with yellow seating"),
  C("c12", "Workspace corridor with red ceiling baffles"),
  C("c13", "Long corridor with timber floor and glass offices"),
  C("c14", "Reception with a patterned timber screen"),
  C("c15", "Sculptural timber feature wall with freestanding bath"),
  C("c16", "Open-plan office with colourful workstations"),
  C("c17", "Boardroom with a world-map wall and long timber table"),
  C("c18", "Clinic consultation room"),
  C("c08", "Lounge with a feature staircase"),
  R("r01", "Shoe boutique with backlit shelving"),
  R("r02", "Boutique entrance with sculptural tree and warm timber"),
  R("r03", "Dark luxury reception with a patterned feature wall"),
  R("r04", "Retail masterplan with shaded parking"),
  R("r05", "Grill restaurant with brick wall and graphics"),
  R("r06", "Glazed boutique with brass framing"),
  R("r07", "Boutique with trailing planting and timber counter"),
  R("r08", "Container-built beach cafe, The Dock"),
  R("r09", "Retail kiosk with illuminated display panels"),
  R("r10", "Jewellery boutique with illuminated display niches"),
  H("h01", "Rooftop lounge with curved seating at dusk"),
  H("h02", "Spacious hotel lounge with timber detailing"),
  H("h03", "Garden terrace with outdoor dining"),
  H("h04", "Reception lounge with gold-framed wall panels"),
  H("h05", "Lobby with a screen wall and circular ceiling lights"),
  V("v01", "Formal majlis with carved timber screens"),
  V("v02", "Private cinema room with a star ceiling"),
  V("v03", "Terrace with plunge pool and planted wall"),
  V("v04", "Outdoor kitchen and pool terrace"),
  V("v05", "Living lounge with vertical timber and stone panelling"),
  V("v06", "Master bedroom with panelled wall"),
  V("v07", "Glass pavilion set in landscaped grounds"),
  V("v08", "Double-height villa hall with a timber-screen entrance"),
  V("v09", "Kitchen with green marble island"),
  V("v10", "Dining room with a statement red rug"),
  V("v11", "Bedroom with a panelled headboard wall"),
];

export const SECTORS: { t: string; n: number; img: string; d: string; cat: Cat | "Furniture" }[] = [
  { t: "Residential and Villas", n: 200, img: "/img/v02.jpg", d: "Private villas and apartments, fitted out from layout to final finish.", cat: "Residential and Villas" },
  { t: "Commercial", n: 500, img: "/img/c01.jpg", d: "Offices, reception areas and corporate floors built to work.", cat: "Commercial" },
  { t: "Retail", n: 300, img: "/img/r02.jpg", d: "Stores, boutiques and food outlets that turn heads.", cat: "Retail" },
  { t: "Hospitality", n: 70, img: "/img/h05.jpg", d: "Restaurants, hotels and lounges designed around the guest.", cat: "Hospitality" },
  { t: "Furniture", n: 1000, img: "/img/c15.jpg", d: "Bespoke furniture and joinery, made to suit each interior.", cat: "Furniture" },
];

export const CLIENT_LOGOS = [
  ...Array.from({ length: 21 }, (_, i) => `/clients/logo${i + 1}.png`),
  "/clients/adib.jpg", "/clients/aldar.jpg", "/clients/casagrand.jpg",
];

export type Service = { slug: string; t: string; d: string; img: string; pts: string[]; img2: string };
export const SERVICES: Service[] = [
  { slug: "architectural-interior-design", t: "Architectural and Interior Design", img: "/img/c14.jpg", img2: "/img/c01.jpg", d: "Our team of skilled architects and designers are dedicated to creating spaces that inspire. We offer a full spectrum of architectural and interior design services, ensuring that every detail is meticulously planned and executed.", pts: ["Concept design", "Detailed architectural drawings", "Materials and finishes", "FF&E specification and procurement", "3D visualisation before construction begins"] },
  { slug: "fit-out-solutions", t: "Fit Out Solutions", img: "/img/c09.jpg", img2: "/img/r06.jpg", d: "From concept to completion, we specialise in delivering turnkey fit-out solutions. Whether it's an office, retail store or hospitality establishment, our experienced team ensures that your space is not only aesthetically pleasing but also functional and efficient.", pts: ["Offices and corporate floors", "Retail stores and boutiques", "Restaurants, hotels and lounges", "Residential interiors and villas", "Renovation of existing spaces"] },
  { slug: "joinery", t: "Joinery", img: "/img/c15.jpg", img2: "/img/v01.jpg", d: "Craftsmanship is at the heart of our joinery services. We create bespoke joinery pieces that add a touch of elegance and uniqueness to your interiors. From custom cabinetry to intricate woodwork, we bring your vision to life.", pts: ["Custom cabinetry", "Intricate woodwork", "Feature walls and screens", "Reception desks and counters", "Made to the approved design"] },
  { slug: "mep", t: "MEP", img: "/img/c06.jpg", img2: "/img/c12.jpg", d: "Mechanical, electrical and plumbing works delivered as part of the same turnkey package, coordinated with the design and joinery so the space works as well as it looks.", pts: ["Mechanical", "Electrical", "Plumbing", "Coordinated with design and approvals"] },
  { slug: "space-planning", t: "Space Planning", img: "/img/c13.jpg", img2: "/img/c05.jpg", d: "Layouts that make the most of every square metre, planned with your team's workflow, your customers' journey or your family's routine in mind, before any design detail is fixed.", pts: ["Layout options", "Circulation and flow", "Zoning of functions", "Prepared for authority submission"] },
  { slug: "project-management", t: "Project Management", img: "/img/c07.jpg", img2: "/img/c03.jpg", d: "FBI caters to customised whole life-cycle holistic project management solutions for Real Estate, Construction, Oil & Gas, Ship Building and Manufacturing industries.", pts: ["Whole life-cycle management", "Dedicated project managers", "Clear timeline from day one", "On-time delivery"] },
  { slug: "materials", t: "Materials", img: "/img/c04.jpg", img2: "/img/c02.jpg", d: "Selecting the correct material with proper specifications.", pts: ["Material and finish selection", "Proper specification", "Procurement alongside FF&E"] },
  { slug: "bespoke-furniture", t: "Bespoke Furniture", img: "/img/c17.jpg", img2: "/img/v11.jpg", d: "Be inspired by our bespoke styles and discover which one suits you best. Custom furniture production is part of our turnkey offer, so pieces are designed together with the interior they live in.", pts: ["Custom furniture production", "Designed with the interior", "Residential, office and hospitality pieces"] },
  { slug: "authority-approvals", t: "Authority Approvals", img: "/img/c10.jpg", img2: "/img/c11.jpg", d: "We provide complete approval services including drawing submission, space planning, interior designing, documentation, receiving NOC from authorities, approvals, inspection and completion certificate. We are specialised in providing your engineering requirements for authorities.", pts: ["Drawing submission", "Documentation", "NOC from authorities", "Dubai Municipality, Trakhees and developer NOCs", "Inspection and completion certificate"] },
  { slug: "customer-support", t: "Customer Support", img: "/img/h04.jpg", img2: "/img/h02.jpg", d: "We always consider our customers as our partners, and we believe the real foundation of success is understanding customer requirements, executing the same and the satisfaction of the customer.", pts: ["Free consultation, over coffee if you like", "Transparent communication", "One team from concept to handover"] },
  { slug: "acoustic", t: "Acoustic", img: "/img/c17.jpg", img2: "/img/c12.jpg", d: "We are specialised in running acoustical simulations that help us design the most complex and ambitious acoustic projects, delivering a very high level of sonic precision and clarity for both performers and audience, whether in a philharmonic hall intended for classical music or an underground techno nightclub.", pts: ["Acoustical simulations", "Performance and listening spaces", "Offices and meeting rooms"] },
  { slug: "ergonomics", t: "Ergonomics", img: "/img/c05.jpg", img2: "/img/c06.jpg", d: "We offer the latest trending chairs to all our clients, selected so the people who use a space every day are comfortable in it.", pts: ["Task and executive chairs", "Selected with the furniture package"] },
  { slug: "landscape", t: "Landscape", img: "/img/v04.jpg", img2: "/img/v03.jpg", d: "Professional custom design plans for both commercial and residential properties. We create one-of-a-kind landscape designs that balance the beauty and complexity of spaces.", pts: ["Residential terraces and gardens", "Commercial outdoor areas", "Custom design plans"] },
  { slug: "kitchen-wardrobe", t: "Kitchen and Wardrobe", img: "/img/v09.jpg", img2: "/img/v06.jpg", d: "We follow an effective kitchen design process to form a cooking space that is easy to use and fun to cook in, combining layout, surfaces, appliances and design details. Wardrobes are designed with the same care.", pts: ["Layout and surfaces", "Appliances and details", "Fitted wardrobes"] },
];

export const STEPS = [
  { t: "Free consultation", d: "Reach out and we sit down with you, over coffee if you like, to understand your vision, requirements and budget." },
  { t: "Design and 3D visualisation", d: "Concept, space planning and detailed drawings, with 3D renders so you see the space before a single nail is hammered." },
  { t: "Authority approvals", d: "We handle drawing submission and NOCs, including Dubai Municipality, Trakhees and developer approvals." },
  { t: "Build and fit out", d: "Joinery, MEP and finishes delivered by a dedicated project manager against a clear timeline from day one." },
  { t: "Handover", d: "Inspection, completion certificate and a space that matches the render." },
];

export const FAQ: [string, string][] = [
  ["What fit-out services does Fitout Bureau Interiors offer in Dubai?", "We offer a full range of fit-out services including interior design, residential and villa fit-outs, commercial and office fit-outs, retail fit-outs, hospitality fit-outs, bespoke joinery, MEP (Mechanical, Electrical & Plumbing) works, space planning, custom furniture production, and authority approvals. We are a true one-stop-shop for all your interior needs across the UAE."],
  ["How long does a typical fit-out project take?", "Project timelines vary depending on the scope and size of the job. A small retail or office fit-out can take 4–8 weeks, while larger residential villas or hospitality projects may take 3–6 months. From day one, our dedicated project managers provide a clear timeline and ensure on-time delivery without compromising quality."],
  ["Do you handle authority approvals and permits in Dubai?", "Yes, absolutely. Navigating Dubai's regulatory landscape can be complex, but we handle all government and authority approvals on your behalf, including Dubai Municipality, Trakhees, and developer NOCs. Our experienced team ensures full compliance so your project moves forward without delays or complications."],
  ["Can I see a 3D visualization of my space before construction begins?", "Absolutely. We use cutting-edge 3D visualization and rendering tools so you can see exactly how your space will look before a single nail is hammered. This ensures full alignment with your vision and gives you the opportunity to make adjustments before construction starts, saving time and cost."],
  ["Do you work on both residential and commercial projects?", "Yes. We have extensive experience across all project types, from luxurious private villas and apartments to high-end retail stores, restaurants, hotels, and corporate offices. With over 10 years of experience and 1,000+ projects delivered across the UAE, we bring the same level of passion and precision to every project regardless of size."],
  ["How do I get started with Fitout Bureau Interiors?", "Getting started is simple. Reach out to us via our website or call us at +971 554393355 to schedule a free consultation. We'll sit down with you, over coffee if you like, to understand your vision, requirements, and budget, and then walk you through our process from design concept to handover."],
  ["What makes Fitout Bureau Interiors different from other fit-out companies in Dubai?", "We combine award-winning design expertise with over a decade of on-the-ground experience in Dubai's competitive fit-out market. Our clients, including global brands like Atlantis, DAMAC, Emaar, Majid Al Futtaim, and Burj Al Arab, trust us for our attention to detail, transparent communication, on-time delivery, and ability to handle every aspect of a project under one roof. We don't just build spaces, we craft experiences."],
];

/* Video testimonials listed on the original homepage (name, role, YouTube id). */
export const VOICES = [
  { n: "Ms. Taneem Shaikh", r: "Lead Architect, Casagrand", d: "On how the Fitout Bureau team designed and built their office.", v: "G5A_pbMN13c" },
  { n: "Mr. Saif Musthafa", r: "Co-founder, Loop Dxb", d: "On how Fitout Bureau Interiors brought the Masaar - Loop Bike Hub to life.", v: "tichoKIMKhg" },
  { n: "Mr. Aniketh Shankar", r: "Project Manager, Arada", d: "On the journey together and the trust placed in the team.", v: "Bcidn2K_Go0" },
  { n: "Ms. Zainab Salem", r: "Founding Manager, Artal Fashions", d: "On collaborating with Fitout Bureau Interiors.", v: "31n1tgM7pOg" },
  { n: "Mr. Ashley Cadzow", r: "Founder and MD, Sunday Media", d: "On how the team executed their office fit-out project.", v: "ydeRNTgx8qk" },
  { n: "Mr. Rafeeq Quraishi", r: "COO, Taj Al Muluk", d: "On how the team handled a challenging job and delivered on time.", v: "c0lhwpHzmuE" },
];

export const TEAM: { g: string; p: [string, string][] }[] = [
  { g: "Leadership", p: [["Abdul Jaleel", "Founder and Chairman"], ["Haneef Kummalil", "Executive Director"], ["Mazhar Burhan", "Head of Operations"], ["Gabriela Negurita", "Sales Director"]] },
  { g: "Design", p: [["Reshma George", "Architect, Interior Designer"], ["Sreedevi", "Architect, Interior Designer"], ["Ashly Rehim", "Architect, Interior Designer"], ["Zahra Shaikh", "Architect, Interior Designer"], ["Nishana Nasrin", "Architect, Interior Designer"], ["Fathima Hiba", "Interior Designer"], ["Riyaz Ali", "Interior Designer"], ["Shaiju Mathew", "Interior Designer"], ["Aysha Shana", "Interior Designer"], ["Pranavi Bharadwaj", "Jr. Interior Designer"], ["Shamiyana Basheer", "Jr. Interior Designer"]] },
  { g: "Delivery", p: [["Abdul Gafur", "Project Manager"], ["Jaissal Abdul Rehman", "Project Engineer"], ["Shanoob Zubair", "Mechanical Engineer"], ["Saheed Shola", "Project Coordinator"], ["Albert Enow", "Site Supervisor"], ["Sandhu Suresh", "Procurement Officer"], ["Sahana Binshad", "Estimator"], ["Noora Ishaq", "Estimator"]] },
  { g: "Client and business", p: [["Navitha", "Commercial Manager"], ["Ellaine Ducot", "Key Accounts Manager"], ["Lady Marie J. Jaralve", "Business Development Manager"], ["Ajmal Basheer", "Business Development Manager"], ["Anaz Ameer", "Marketing Specialist"], ["Vasim Ahmed", "Accounts Manager"], ["Anas Roshan Salim", "Jr. Accountant"], ["Rahima I.", "Human Resource"]] },
];

export const SERVICE_OPTS = ["Interior Design", "Interior Fitout", "Interior Design & Fitout"];
export const PROJECT_TYPES = ["Commercial", "Residential", "Retail", "Hospitality", "Other"];
