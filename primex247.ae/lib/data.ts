export const SITE = {
  name: "Primex Technical Services LLC",
  phone: "+971 52 850 7092", tel: "+971528507092", wa: "https://wa.me/971528507092",
  email: "info@primex247.ae",
  address: "Al Guoz Building, Office no. 14, Al Quoz 1, Dubai",
  map: "https://www.google.com/maps/search/?api=1&query=Al+Guoz+Building+Al+Quoz+1+Dubai",
  hours: "8am – 6pm, Saturday – Thursday",
};
export const NAV: [string, string][] = [["Services", "/services"], ["About", "/about"], ["Contact", "/contact"]];

export type Service = { id: string; name: string; ic: string; img: string; lead: string; items: string[] };
export const SERVICES: Service[] = [
  { id: "renovation", name: "Renovation", ic: "home", img: "/img/h1.jpg", lead: "Full and phase-by-phase renovations and extensions, from the foundations to the plastering, for homes and businesses across Dubai, Sharjah and Abu Dhabi.",
    items: ["Villa", "Apartment", "Bungalow", "Maisonette", "Bedroom", "Living room", "Stairs", "Garage", "Driveway", "Office", "Retail store", "Schools", "Gym", "Cafe", "Restaurant", "Hotel", "Bar", "Night club", "Museum"] },
  { id: "kitchen-bath", name: "Kitchen & Bathroom", ic: "wrench", img: "/img/kitchen.jpg", lead: "Cabinetry, counter-tops, sinks, taps and flooring for kitchens, and plumbing, luxury fittings and full project management for bathrooms.",
    items: ["Kitchen renovation", "Kitchen cabinets", "Kitchen painting", "Bathroom renovation", "Plumbing", "Luxury fittings"] },
  { id: "flooring", name: "Flooring", ic: "layers", img: "/img/floor.jpg", lead: "Floors that look good and last, installed on properly levelled and prepared surfaces.",
    items: ["Parquet", "Wooden", "LVT", "PVC", "Laminate", "SPC", "Bamboo", "Vinyl", "Terrazzo", "Linoleum", "Cork", "Underlay", "Repair", "Leveling"] },
  { id: "painting", name: "Painting & Wallpaper", ic: "tape", img: "/img/paint.jpg", lead: "Interior and exterior painting and decorating with a guaranteed price and quality, from apartments and villas to whole buildings.",
    items: ["Building", "Wall", "Door", "Apartment", "Villa", "Office", "Kitchen", "Wallpaper hanging", "Decorative finishes"] },
  { id: "carpets-carpentry", name: "Carpets & Carpentry", ic: "sofa", img: "/img/office3.jpg", lead: "Carpet solutions for every room plus custom joinery, wall panels, TV units and glass partitions.",
    items: ["Wall-to-wall carpets", "Hotel carpets", "Office carpets", "Persian carpets", "Stair runners", "Artificial grass", "Doors", "Wall panels", "TV units", "Custom furniture", "Kitchen cabinets", "Glass partitions"] },
  { id: "epoxy-skirting", name: "Epoxy & Skirting", ic: "shield", img: "/img/office2.jpg", lead: "Industrial-grade epoxy and concrete floors, plus skirting in the material that suits your space.",
    items: ["Self-leveling epoxy", "Metallic epoxy", "Garage epoxy", "Warehouse epoxy", "Concrete flooring", "Sports flooring", "EPDM", "Epoxy tables", "Aluminum skirting", "Wooden skirting", "Stainless steel skirting", "MDF skirting", "PVC skirting"] },
  { id: "pools-landscaping", name: "Pools & Landscaping", ic: "leaf", img: "/img/pool.jpg", lead: "Primex Landscaping & Pools offers design and build, authority approvals, maintenance and renovation of swimming pools and gardens, with 25+ years in pools and 30+ years of British landscaping heritage.",
    items: ["Pool design & build", "Pool maintenance", "Pool repair", "Garden design", "Irrigation", "Garden maintenance", "Gazebo design", "Lighting & planting"] },
  { id: "infrastructure", name: "Ceilings & Infrastructure", ic: "crane", img: "/img/office.jpg", lead: "The behind-the-walls work that keeps a project on schedule: from gypsum ceilings to AC and plumbing.",
    items: ["False ceiling", "Gypsum work", "Architectural design", "Aluminium & glass", "Civil works", "AC maintenance", "Plumbing", "Electrical"] },
];
export const STEPS = [
  { t: "Free consultation", d: "Tell us what you want. We listen, discuss design ideas and talk through schedule and budget." },
  { t: "Design & plan", d: "Space planning and design, refined to fit your vision, expectations and personal needs." },
  { t: "Build", d: "Skilled joiners, plumbers, electricians and craftsmen, led by a dedicated project manager." },
  { t: "Finish", d: "Flooring, painting, carpentry and interior finishes, polished by the team that built it." },
  { t: "Handover", d: "A final walkthrough with you, so the result matches the plan." },
];
export const WHY = [
  ["tape", "One team, every trade", "Civil, joinery, plumbing, electrical, AC, flooring and painting under one roof."],
  ["award", "Decades of experience", "25+ years in pools and 30+ years of British landscaping heritage in the region."],
  ["chat", "Transparent communication", "A project manager who keeps you informed at each stage, from first idea to handover."],
  ["shield", "Guaranteed price & quality", "Free quotation, clear scope and quality you can inspect before you sign off."],
];
export const TICK = ["Villa renovation", "Kitchen & bathroom", "Office fit-out", "Flooring", "Painting", "Swimming pools", "Landscaping", "Carpentry", "Epoxy floors", "False ceilings", "AC & plumbing"];
