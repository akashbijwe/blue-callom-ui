export const SITE = {
  name: "MD Aishwaryam", group: "MD Group, Creators of Aishwaryam",
  phone: "99704 94141", tel: "+919970494141", email: "sales.mdaishwaryam@gmail.com", email2: "contact@mdaishwaryam.com",
  address: ["MD Aishwaryam Group", "3rd floor, Aishwaryam One Mall", "Kalbhor Nagar, Akurdi", "Pimpri Chinchwad, Maharashtra 411019"],
  map: "https://www.google.com/maps/search/?api=1&query=Aishwaryam+One+Mall+Kalbhor+Nagar+Akurdi+Pimpri+Chinchwad",
  hours: "10:00 AM to 7:00 PM",
  since: 1991,
  social: { Instagram: "https://www.instagram.com/mdaishwaryam/", YouTube: "https://www.youtube.com/@MDAishwaryam1" } as Record<string, string>,
};
export const NAV: [string, string][] = [["Projects", "/projects"], ["About", "/about"], ["Contact", "/contact"]];

export const SLIDES = [
  { img: "/img/r6.jpg", cap: "Infinity-edge pool at dusk" },
  { img: "/img/r1.jpg", cap: "Signature retail frontage" },
  { img: "/img/r2.jpg", cap: "Towers in a green setting" },
  { img: "/img/r5.jpg", cap: "Landscaped podium gardens" },
  { img: "/img/r3.jpg", cap: "Vibrant commercial promenade" },
  { img: "/img/r4.jpg", cap: "Architecture with warmth" },
  { img: "/img/r7.jpg", cap: "Play areas for every age" },
];

export type Project = { slug: string; name: string; area: string; status: "Ongoing" | "Completed"; type: string; tag: string; fact: string; img: string; gallery: string[]; rera?: string; beds: string };
export const PROJECTS: Project[] = [
  { slug: "aishwaryam-future", name: "Aishwaryam Future", area: "Punawale, Pimpri-Chinchwad", status: "Ongoing", type: "Residential", beds: "2 & 3 BHK", tag: "2 & 3 BHK homes in Pune with modern amenities and green spaces", fact: "RERA registered", rera: "P52100048742", img: "/img/future-a.jpg", gallery: ["/img/future-a.jpg", "/img/future-b.jpg", "/img/future-c.jpg", "/img/r6.jpg", "/img/r1.jpg", "/img/r2.jpg", "/img/r5.jpg", "/img/r3.jpg", "/img/r4.jpg", "/img/r7.jpg"] },
  { slug: "aishwaryam-courtyard-gold", name: "Aishwaryam Courtyard Gold", area: "Chikhali Akurdi Rd, Pimpri-Chinchwad", status: "Completed", type: "Residential", beds: "2 & 3 BHK", tag: "Premium 2 & 3 BHK homes in a luxury gated community with clubhouse", fact: "5 towers with 15 floors each", img: "/img/cg.jpg", gallery: ["/img/cg.jpg"] },
  { slug: "aishwaryam-courtyard-1", name: "Aishwaryam Courtyard 1", area: "Chikhali, Pune", status: "Completed", type: "Residential", beds: "2 BHK", tag: "Elegant 2 BHK homes with lifestyle amenities in a well-connected community", fact: "Spread over 6.19 acres", img: "/img/c1.jpg", gallery: ["/img/c1.jpg"] },
  { slug: "aishwaryam-courtyard-2", name: "Aishwaryam Courtyard 2", area: "Chikhali, Pune", status: "Completed", type: "Residential", beds: "2 BHK", tag: "Spacious 2 BHK residences with modern comforts and vibrant surroundings", fact: "Near Moshi-Chikhali Road", img: "/img/c2.jpg", gallery: ["/img/c2.jpg"] },
  { slug: "aishwaryam-hamara", name: "Aishwaryam Hamara", area: "Moshi, Pune", status: "Completed", type: "Residential", beds: "1 & 2 BHK", tag: "Affordable 1 and 2 BHK homes designed for first-time homebuyers", fact: "Near SNBP School, Moshi", img: "/img/hamara.jpg", gallery: ["/img/hamara.jpg"] },
];

export const VERTICALS = [
  { t: "Luxury Residences", img: "/img/r2.jpg", d: "Timeless living: spacious floor plans, premium finishes, world-class amenities and secure gated communities designed for discerning families." },
  { t: "Commercial Spaces", img: "/img/r1.jpg", d: "Prime locations and professional elegance: flexible commercial properties that blend aesthetic design with functional brilliance." },
  { t: "Lifestyle Amenities", img: "/img/r6.jpg", d: "Rooftop infinity pools, wellness spas, co-working lounges and concierge services that elevate everyday living." },
];
export const PILLARS = [
  ["Superior quality, timeless design", "Superior quality and timeless design in every project, for long-term value for homeowners and investors."],
  ["A personal journey", "Every client journey personalised, from booking to possession, for a seamless, delightful experience."],
  ["More than buildings", "Inspiring spaces that reflect elegance, purpose and pride."],
];
export const AWARDS = [["2025", "Top 10 Real Estate Brands in West India"], ["2025", "Customer Satisfaction Excellence"], ["2024", "Best Emerging Luxury Developer"]];
export const LEADERS = [
  { n: "Mr. Ashok Mane", r: "Founder & Chairman", t: "With over two decades of experience in real estate and business development, Mr. Mane is the driving force behind the foundation and strategic vision of MD Aishwaryam. His belief in quality over quantity and commitment to ethical practices have shaped the brand into a symbol of trust." },
  { n: "Mr. Deepak Mane", r: "Co-Founder & Managing Director", t: "A dynamic leader with a strong focus on innovation, design and customer experience, Mr. Mane brings fresh energy to every project, crafting modern, value-driven homes that meet the evolving aspirations of urban buyers." },
];
export const POSTS = [
  { d: "28 May 2025", t: "Why Punawale is the Next Big Thing in Pune's Real Estate Market" },
  { d: "01 May 2025", t: "Commercial Spaces in Pune: Why Location Matters for Your Business" },
];
export const BHK = ["2 BHK", "2.5 BHK", "3 BHK"];
