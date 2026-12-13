export const EMAIL = "info@cremmjoy.com";
export const PHONE = "225 247-3555";
export const TEL = "+12252473555";
export const ADDRESS = "2187 Beaumont Dr, Baton Rouge, Louisiana 70806";
export const SOCIAL: Record<string, string> = { LinkedIn: "https://www.linkedin.com/company/cremmjoy/", YouTube: "https://www.youtube.com/channel/UCsH_UUSH-JIHLhXw3Vp_aIg", Instagram: "https://www.instagram.com/cremmjoy", Facebook: "https://www.facebook.com/Cremmjoy" };
export const MAIL = (subject: string, body: string) => `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

export const COMPARE = {
  old: ["Regular disassembly of the machine", "Cleaning and sanitising labour every cycle", "Downtime and lost sales while it is cleaned", "Wasted product and cleaning supplies", "Microbial and allergen contamination risk", "A 180-year-old freezing process"],
  neu: ["No disassembly", "No cleaning or sanitising of the product path", "More uptime and more revenue opportunity", "Less product waste", "Liquid mix never touches the mechanical parts", "Patented freezing process"],
};
export const STEPS = [
  { t: "Load the sealed package", d: "Specially designed disposable packaging holds the liquid mix, from the initial reservoir through dispensing." },
  { t: "Patented freezing", d: "Cremmjoy's patented freezing process makes the product without the liquid ever touching the machine's mechanical parts." },
  { t: "Dispense", d: "Serve premium soft serve, frozen yogurt or frozen beverages with virtually none of the usual downtime." },
  { t: "Switch in minutes", d: "Change flavours and mix types, from ice cream to frozen yogurt to frozen beverages, in minutes." },
];
export const PRODUCTS = [
  { k: "Soft serve", c: "#f5e3b3", c2: "#e9c97a", d: "Premium ice cream, served fresh and consistent, without the daily teardown." },
  { k: "Frozen yogurt", c: "#ffd1dc", c2: "#ff9fb8", d: "Frozen yogurt with the same sealed, no-disassembly process." },
  { k: "Frozen beverages", c: "#bfe9ff", c2: "#6cc3f5", d: "Frozen drinks and slush, ready when your customers are." },
  { k: "Daiquiris & slush", c: "#d8f3c9", c2: "#8fd66b", d: "Swap from dessert to drinks in minutes and open up new revenue." },
];
export const PATENTS = [
  { r: "US", reg: "United States", t: "Frozen Confection Machine", num: "12,336,550", k: "Patent No." },
  { r: "US", reg: "United States", t: "Frozen Confection Machines and Apparatus for Mixing with Heat Transfer", num: "12,745,783", k: "Patent No." },
  { r: "CN", reg: "China", t: "Frozen Confection Machine", num: "ZL202080026942.0", k: "Patent" },
  { r: "JP", reg: "Japan", t: "Frozen Confection Machine", num: "7920323", k: "Patent No." },
  { r: "EU", reg: "Europe (EU & UK)", t: "Frozen Confection Machines and Apparatus for Mixing with Heat Transfer", num: "EP4171254", k: "Validated in the EU and UK" },
  { r: "EU", reg: "Europe", t: "Frozen Fluid Mixing and Dispensing Apparatus and Process", num: "EP4631360", k: "European patent" },
];
export const TEAM = [
  { n: "Dr. Jason Hugenroth", r: "Founder & CEO", img: "hugenroth", b: "PhD in Mechanical Engineering with around 60 US and international patents. Founded Cremmjoy in 2019." },
  { n: "Danny Fields", r: "Chief Development Officer, Board", img: "fields", b: "" },
  { n: "Rusty Welch", r: "Chief Financial Officer", img: "welch", b: "Joined in 2023." },
  { n: "Dr. Kevin Kelly", r: "Board Member", img: "kelly", b: "Investor since 2025, elected to the board in 2026. Co-founder of Mezzo Technologies." },
  { n: "Dr. James Shaffer", r: "Senior R&D Engineer", img: "shaffer", b: "" },
  { n: "Colby Pickett", r: "Mechanical Engineering Technician", img: "pickett", b: "" },
  { n: "Samuel Bel, MBA, EI", r: "Product Development Engineer", img: "bel", b: "" },
];
export const TIMELINE = [
  { y: "2006", t: "Inventherm founded", d: "Dr. Hugenroth founds Inventherm, an applied R&D firm in Baton Rouge." },
  { y: "2019", t: "Cremmjoy launches", d: "Soft serve technology developed at Inventherm is commercialised as Cremmjoy." },
  { y: "2023", t: "Leadership grows", d: "Rusty Welch joins as Chief Financial Officer." },
  { y: "2025", t: "New investment", d: "Dr. Kevin Kelly invests in Cremmjoy." },
  { y: "2026", t: "Board expands", d: "Dr. Kelly is elected to the board." },
];
export const FAQS = [
  { q: "Do Cremmjoy machines need to be disassembled?", a: "No. The liquid mix stays inside specially designed disposable packaging, so it never touches the machine's mechanical parts. There is no disassembly, cleaning or sanitising of the product path." },
  { q: "What can a Cremmjoy machine make?", a: "Soft-serve ice cream, frozen yogurt, frozen beverages and slush, including daiquiris. Operators can change flavours and mix types in minutes." },
  { q: "How much can operators save?", a: "Cremmjoy states that conventional cleaning can cost operators $10,000 or more per machine each year in labour, supplies, wasted product and lost sales. Eliminating it saves operators thousands of dollars annually." },
  { q: "Is the technology protected?", a: "Yes. It is protected by US and international patents, with more patents pending, and by a registered trademark." },
  { q: "How do I get a Cremmjoy machine?", a: "Send us an enquiry and a Cremmjoy representative will reach out as soon as possible. Distributors and manufacturer's agents can apply through the distributor form." },
];
