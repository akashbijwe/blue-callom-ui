export const PHONE = "+919871775725";
export const PHONE_FMT = "+91 98717 75725";
export const EMAIL = "support@revivo.in";
export const WA = (t: string) => `https://wa.me/919871775725?text=${encodeURIComponent(t)}`;
export const ADDRESS = "Ground Floor, Shop No. 5, La-Mart, La Lagune, Golf Course Road, Sector 54, Gurugram, Haryana 122011";
export const SOCIAL: Record<string, string> = { Instagram: "https://www.instagram.com/tryrevivo/", Facebook: "https://www.facebook.com/TryRevivo/", LinkedIn: "https://www.linkedin.com/company/revivod2c/", YouTube: "https://www.youtube.com/@tryrevivo" };

export const SERVICES = [
  { slug: "dry-clean", name: "Dry Cleaning", img: "dryclean", icon: "hanger", tag: "20% off first order", blurb: "Suits, blazers, sarees, lehengas and everyday wear, cleaned with German eco-friendly solutions and steam pressed.", points: ["Spot treatment with organic chemicals", "Colour, fabric and care-label sorting", "Packed in bio-compostable packaging"], from: "₹130" },
  { slug: "laundry", name: "Laundry", img: "laundry", icon: "washer", tag: "Monthly subscription", blurb: "Wash, fold and iron for your daily wear, picked up and dropped back free.", points: ["Free pickup and drop", "Tagged to avoid mix-ups", "Monthly subscription available"], from: "" },
  { slug: "premium-laundry", name: "Premium Laundry", img: "premium", icon: "bag", tag: "Premium", blurb: "Extra care for designer labels, couture, wedding wear, leather and luxury garments.", points: ["Priced after in-store assessment", "Handled by trained experts", "Premium finishing"], from: "" },
  { slug: "steam-press", name: "Steam Press & Ironing", img: "steam", icon: "iron", tag: "Express", blurb: "Crisp, wrinkle-free clothes pressed with steam. Express service when you are in a hurry.", points: ["Steam pressing", "Express available", "Open 7 days"], from: "" },
  { slug: "carpet-upholstery", name: "Carpet & Upholstery", img: "carpet", icon: "sofa", tag: "Home care", blurb: "Carpets, sofas, curtains and blankets deep cleaned so your home feels fresh again.", points: ["Carpet cleaning from ₹42 per sq ft", "Curtains and blankets", "Pickup and drop"], from: "₹42/sq ft" },
  { slug: "shoe-care", name: "Shoe Care", img: "", icon: "shoe", tag: "25% off", blurb: "Sneakers, sports and formal shoes cleaned and refreshed. Currently 25% off.", points: ["2 shoes cleaned at ₹700 (+ GST)", "Safe for most materials", "Doorstep pickup and drop"], from: "₹700 / 2 pairs" },
];

export const OFFERS = [
  { big: "25%", t: "OFF on shoe cleaning", d: "Give your sneakers and formals a fresh start. 2 shoes cleaned at ₹700 (+ GST).", c: "Shoe Care" },
  { big: "20%", t: "OFF on dry cleaning", d: "Your first dry cleaning order, with free pickup and drop.", c: "Dry Cleaning" },
  { big: "Monthly", t: "Laundry subscription", d: "Fresh laundry on a schedule. Book once and relax every month.", c: "Subscription" },
];
export const WHY = [
  { img: "organic", t: "Organic chemicals", d: "Spot treatment with organic spotting chemicals." },
  { img: "german", t: "German machinery and detergents", d: "Premium machines and eco-friendly solutions." },
  { img: "pickup", t: "Free pickup and drop", d: "Doorstep collection and timely delivery." },
  { img: "bio", t: "Bio-compostable packaging", d: "100% bio-compostable bags for every order." },
  { img: "express", t: "Express service", d: "Need it fast? Choose our express option." },
  { img: "seven", t: "Open 7 days", d: "Monday to Sunday, 10 AM to 8 PM." },
];
export const PROCESS = [
  { t: "Tagging", d: "Every garment is tagged so nothing gets mixed up." },
  { t: "Inspection & sorting", d: "Sorted by colour, fabric and care label." },
  { t: "Spot cleaning", d: "Stains treated with organic spotting chemicals." },
  { t: "Machine processing", d: "Cleaned on premium machinery with German eco-friendly solutions." },
  { t: "Softener", d: "A final softener for a gentle feel." },
  { t: "Steam pressing", d: "Pressed to a sharp, wrinkle-free finish." },
  { t: "Quality check", d: "Every garment inspected before it leaves." },
  { t: "Packed and delivered", d: "Bio-compostable packaging, dropped at your door." },
];
export const PRICES: { g: string; items: { n: string; p: number; plus?: boolean; alt?: number }[] }[] = [
  { g: "Men", items: [{ n: "Shirt / T-shirt", p: 130 }, { n: "Pant", p: 166 }, { n: "Suit (2 pc)", p: 443 }, { n: "Blazer", p: 325 }, { n: "Jacket", p: 325, plus: true }] },
  { g: "Women", items: [{ n: "Shirt / T-shirt", p: 130 }, { n: "Pant", p: 166 }, { n: "Suit (2 pc)", p: 325, plus: true }, { n: "Lehenga", p: 560, plus: true }, { n: "Saree", p: 325, plus: true }] },
  { g: "Home", items: [{ n: "Blanket (single)", p: 413 }, { n: "Quilt (single)", p: 430 }, { n: "Curtain, no lining (per panel)", p: 282, plus: true }, { n: "Curtain, lined (per panel)", p: 400, plus: true }] },
];
export const CALC = [{ n: "Shirt", p: 130 }, { n: "Pant", p: 166 }, { n: "Suit (2 pc)", p: 443 }, { n: "Blazer", p: 325 }, { n: "Saree", p: 325 }, { n: "Blanket", p: 413 }];
export const REVIEWS = [
  { n: "Jesika Somani", q: "Professional team, quick pickup and neatly washed, folded and ironed clothes delivered back." },
  { n: "Cathlyn", q: "Got my suits and shirts dry cleaned during a business trip. Great customer care." },
  { n: "Lakshay Somani", q: "Blazer and coat cleaned beautifully, picked up right from the doorway and on time." },
  { n: "Rafal Lessimore", q: "Moved to Gurgaon on a friend's referral. Home pickup and delivery have always been on time." },
];
export const CITIES = ["Gurgaon", "Delhi", "Noida", "Hyderabad"];
export const FAQS = [
  { q: "Is pickup and drop free?", a: "Yes. Pickup and delivery are free." },
  { q: "What is the minimum order?", a: "The minimum order is ₹400 + GST." },
  { q: "Are the prices final?", a: "Prices shown are indicative and may change. Premium garments are priced after in-store inspection of fabric and embellishment." },
  { q: "When are you open?", a: "Every day, Monday to Sunday, 10 AM to 8 PM." },
  { q: "How are my clothes packed?", a: "In 100% bio-compostable packaging." },
  { q: "Can I get express service?", a: "Yes. Express service is available. Ask us when you book." },
];
