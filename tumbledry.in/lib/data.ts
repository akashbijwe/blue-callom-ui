import cities from "./cities.json";

export const CITIES: string[] = cities;
export const TOP_CITIES = ["Delhi", "Mumbai", "Bangalore", "Hyderabad", "Chennai", "Ahmedabad", "Pune", "Kolkata", "Lucknow", "Jaipur", "Chandigarh", "Kochi"];

export const PHONES = ["+91 76772 50250", "+91 99205 06305"];
export const WHATSAPP = "https://api.whatsapp.com/send/?phone=%2B918750224996";
export const APP_LINK = "https://onelink.to/e8cde6";

export const STATS = [
  { n: "1600+", l: "Stores" },
  { n: "650+", l: "Cities" },
  { n: "80 Lac+", l: "Customers" },
  { n: "10 Cr+", l: "Garments cleaned" },
];

export type Service = {
  slug: string; name: string; short: string; img: string; icon: string; headline: string; blurb: string;
  features: string[]; extras: { title: string; items: string[] }; more: { title: string; text: string }[];
};

export const SERVICES: Service[] = [
  {
    slug: "laundry", name: "Laundry", short: "Wash & Fold | Wash & Steam Iron", img: "/img/Colorful-Laundry-Clothes.webp", icon: "/img/Laundry.svg",
    headline: "Laundry service with impeccable quality, every time",
    blurb: "A full portfolio of laundry services for daily home wear, office clothes and washable woollens. Imported American machines wash and dry, and Italian equipment steam-irons for a crisp, wrinkle-free finish.",
    features: ["Separate wash for each customer", "100% garment care-label adherence", "Colour-bleeding proof process", "Zero shrinkage guaranteed", "Crisp, wrinkle-free steam iron", "100% fabric life & colour preserved", "Whitex technology for 3 shades brighter whites"],
    extras: { title: "Free with every laundry order", items: ["Softener", "Cuff & collar cleaning", "Disinfectant", "Lint removal", "Minor stain removal", "Free pickup & drop in 48 hours"] },
    more: [
      { title: "Wash & Fold / Wash & Iron", text: "Wash, dry, fold or steam iron, then multi-packing, delivered in 48 hours. Flat 20% off on your first order." },
      { title: "Woollen laundry", text: "Washable woollens are processed with mild detergents and handled to keep shape and softness. Dry-clean-only clothes go through our dry cleaning service instead." },
      { title: "Express laundry", text: "Same-day delivery with unit packing, available for all laundry services at double charges." },
    ],
  },
  {
    slug: "dry-cleaning", name: "Dry Cleaning", short: "Designer wear, heavy ethnic wear & woollens", img: "/img/Impeccable-Dry-Cleaning.webp", icon: "/img/dry-cleanning.svg",
    headline: "Impeccable dry cleaning quality, every time",
    blurb: "Our Lagoon technology is an eco-friendly, Woolmark certified dry cleaning process. It keeps zero shrinkage, preserves the shine and texture of your cloth, and does no harm to the environment.",
    features: ["100% garment care-label adherence", "Colour-bleeding proof process", "Zero shrinkage guaranteed", "99% stain removal promise", "Colour restoration for old dark garments", "Whitex technology for 3 shades brighter whites"],
    extras: { title: "Free with every dry cleaning order", items: ["Moth proofing", "Minor repairs", "Button stitching", "Collar bone replacement", "Curtain ring replacement", "Carpet border pasting"] },
    more: [
      { title: "Haute couture dry cleaning", text: "Hohenstein certified process to restore the lustre of silk sarees and designer wear." },
      { title: "Woollens dry cleaning", text: "Woolmark approved Lagoon technology keeps your woollens in shape, size and fluffiness." },
      { title: "Stains, solved for India", text: "Chemicals developed for India-specific stains like mehendi, turmeric, spices and ball-pen ink: up to 99% stain removal." },
    ],
  },
  {
    slug: "shoe-cleaning", name: "Shoe Cleaning", short: "Cleaning, restoration & protection", img: "/img/Shoe_cleaning_feature-img.webp", icon: "/img/Shoe-Cleaning.svg",
    headline: "Premium shoe cleaning, repair & protection",
    blurb: "Whether you need shoe cleaning, repair or aftercare, you get everything in one place. Special chemicals and processes keep your shoes in their best state, from canvas to heels and velvet to nylon.",
    features: ["Mink & lanolin oil nourishment", "Gentle chemicals and conditioners", "100% fabric life & colour preserved", "Spotless cleaning of laces, insoles and soles", "Anti-bacterial disinfection", "German deodorizers to remove odour"],
    extras: { title: "Our 7-stage shoe process", items: ["Inspection", "Dismantling", "Deep cleaning & stain removal", "Deodorizing & anti-bacterial treatment", "Drying", "Shoe nourishment", "Assembling & packing"] },
    more: [
      { title: "Shoe cleaning", text: "Dust, dirt and tough stains removed from every part, including laces, straps and soles." },
      { title: "Repair & restoration", text: "Wear and tear repaired with high-quality materials so your footwear lasts as long as you want." },
      { title: "Luxury brands welcome", text: "Expertise with high-end brands including Gucci, Chanel, Louis Vuitton and Christian Louboutin." },
    ],
  },
  {
    slug: "leather-cleaning", name: "Leather Cleaning", short: "Shoes, handbags, jackets, wallets & belts", img: "/img/Leather-Dry-Clean-Repair.webp", icon: "/img/Leather-Cleaning.svg",
    headline: "Leather dry cleaning with impeccable quality",
    blurb: "From deep cleaning to restoring the delicate balance of oils in the leather fibre, our leather care technicians preserve and restore the original look of your jackets, bags, shoes and accessories.",
    features: ["Professional leather care technicians", "Leather-specific cleaning methods", "Mink & lanolin oil nourishment", "Top coat of rehydrating creams", "Specialised protective coatings", "Restoration of original sheen in faded leather", "99% stain & scuff removal"],
    extras: { title: "Leather we handle", items: ["Nubuck", "Suede", "Nappa", "Aniline", "Faux leather"] },
    more: [
      { title: "Cleaning & colouring", text: "Italian creams, oils and machines for leather shoes, handbags, jackets, wallets and belts. Repair services are also available." },
      { title: "Conditioning", text: "Restores moisture for softness and stops leather from drying out." },
    ],
  },
  {
    slug: "curtain-cleaning", name: "Curtain Cleaning", short: "Silk, cotton, velvet, chenille & blackout curtains", img: "/img/Curtain-Dry-Clean.webp", icon: "/img/Curtain-Cleaning.svg",
    headline: "Curtain dry cleaning with impeccable quality",
    blurb: "Restore your curtains' former glory with an intense deep clean. We remove and hang your curtains back after cleaning, as a complimentary service.",
    features: ["Processing by curtain fabric type (silk, velvet, blackout…)", "Zero shrinkage with Italian technology", "Crisp, wrinkle-free steam iron", "99% stain removal promise", "100% shine & lustre maintained with German organic chemicals"],
    extras: { title: "Included with curtain cleaning", items: ["Free curtain removal & installation", "Free pickup & drop", "Flat 20% off on 1st order"] },
    more: [
      { title: "Why dry clean curtains?", text: "Germs, dust and mites build up in curtains over time, and moulds appear in monsoon and winter. Cleaning every 3-6 months keeps the home healthy and the fabric lasting longer." },
    ],
  },
  {
    slug: "carpet-cleaning", name: "Carpet Cleaning", short: "Persian, silk, Turkish & wool carpets", img: "/img/Carpet-Dry-Clean.webp", icon: "/img/Carpet-Cleaning.svg",
    headline: "Carpet cleaning, with impeccable quality",
    blurb: "An intense deep clean with 100% eco-friendly detergents and technologically advanced machines. Send your carpets to your nearest Tumbledry store and we take care of the rest.",
    features: ["100% fabric life & colour preserved", "Deodorization", "Expert know-how on delicate fabrics", "99% stain removal promise", "Eco-friendly, pet & child-safe detergents", "Colour-bleeding proof process"],
    extras: { title: "Carpets we clean", items: ["Persian", "Silk", "Turkish", "Wool", "Nylon", "Olefin"] },
    more: [
      { title: "Why dry clean carpets?", text: "Asthma and allergy-causing germs, dust and mites accumulate naturally in carpets. Cleaning every 3-6 months keeps the home healthy." },
    ],
  },
  {
    slug: "steam-ironing", name: "Steam Ironing", short: "Wrinkle-free, crisp finish", img: "/img/Steam-Ironing.jpg", icon: "/img/steam-iron.png",
    headline: "Impeccable steam ironing quality",
    blurb: "We take the load of ironing off your shoulders. Send your clothes anytime and get wrinkle-free clothes with a crisp finish delivered back to your doorstep. Free re-ironing for any unsatisfactory result.",
    features: ["Globally acclaimed Italian equipment", "Fabric-specific steam ironing and heat settings", "No rust stains or shining burn marks", "No scorching or burning", "No shrinkage or stretching", "Steam burst to kill odour, bacteria & germs", "Fold, hanger or vacuum packing"],
    extras: { title: "Why choose Tumbledry", items: ["Online booking via app, website & WhatsApp", "Eco-friendly: less energy & water", "Express delivery option", "Free home pickup & delivery (12-24 hours)", "Trained professionals", "Packages & great discounts", "Starch preferences & minor repairs"] },
    more: [
      { title: "Steam vs traditional ironing", text: "Steam ironing removes wrinkles effectively, is gentle on fabrics, deodorizes and sanitizes, and can never burn your clothes." },
    ],
  },
];

export const PROCESS = [
  { t: "Sorting & Inspection", d: "Segregation by care label, fabric type and colour." },
  { t: "Stain Treatment", d: "Italian spotting machines and American stain-removing solutions." },
  { t: "Processing", d: "World-renowned Italian dry cleaning machines and German eco-friendly cleaning solutions." },
  { t: "Finishing", d: "Unique steam ironing equipment for each garment type." },
  { t: "Quality Check", d: "Meticulous inspection of each item by experts." },
  { t: "Packing", d: "Folded, hanger or vacuum packing as per your preference." },
];

export const TRUST = [
  { img: "/img/Hohenstien-Certified-Machinery-Image.jpg", t: "Hohenstein certified machinery", d: "To prevent colour loss and shrinkage." },
  { img: "/img/Hygienic-Laundry-Dry-Clean.png", t: "Hygiene in focus", d: "Separate wash cycle for each customer, with sanitization." },
  { img: "/img/Woolmark-Certified-Machines.jpg", t: "Woolmark certified machinery", d: "To process delicate and woollen garments." },
  { img: "/img/Global-Detergents.jpg", t: "German eco-friendly solutions", d: "Tough on stains, gentle on fabric." },
];

export const TESTIMONIALS = [
  { q: "Premium quality wash & steam iron at affordable rates.", n: "Manisha Sharma", r: "Instagram blogger" },
  { q: "I am satisfied with the quality and timelines of service.", n: "Santosh Gupta", r: "Senior lecturer" },
  { q: "Excellent service and support.", n: "Rahul Sharma", r: "Business owner" },
  { q: "Professional team. On-time services. Optimal pricing.", n: "Smita Mukherjee", r: "Home maker" },
  { q: "I am very happy that Tumbledry doesn't use PERC. They use organic chemicals.", n: "Ashish Chawla", r: "Designer" },
];

export const FAQS = [
  { q: "What is dry cleaning?", a: "Dry cleaning cleans clothes with solvents instead of water. It is gentle on delicate fabrics and removes stains that normal washing cannot." },
  { q: "Does Tumbledry provide free home delivery?", a: "Yes. Regular delivery is free with no extra charges: laundry in 48 hours, dry clean in 72 hours and shoe cleaning in 3 to 5 days." },
  { q: "Is there an express delivery option?", a: "Yes. Express delivery is charged at 1.5 times the regular rate, with same-day or next-day delivery on selected services." },
  { q: "Can I walk in and drop my clothes at a store?", a: "Yes. You can visit your nearest Tumbledry store, or book a free pickup by app, website or WhatsApp." },
  { q: "Does Tumbledry clean curtains, carpets, shoes and bags?", a: "Yes. Curtain, carpet, shoe, bag and leather cleaning are all available, with repair and restoration services." },
  { q: "What are the hygiene precautions?", a: "Each customer's clothes are washed separately, and each load is sanitized with medical-grade disinfectant." },
  { q: "Do you have a mobile app?", a: "Yes. The Tumbledry app is on the Play Store and the iOS App Store. Schedule pickup, track your order and pay online." },
];

export const FRANCHISE = {
  stats: [
    { n: "250 sq ft", l: "Store size" },
    { n: "3 months", l: "Break-even period" },
    { n: "1.7 Lakh", l: "Monthly profit" },
    { n: "65%", l: "Annual ROI" },
    { n: "24 months", l: "Investment recovery" },
    { n: "20 Lakh*", l: "Total investment" },
  ],
  support: ["Location selection and store setup", "80% business through digital marketing", "Hiring and training in our manpower training academy", "In-house R&D lab for chemicals and cleaning methods", "Integrated suite of customer app, CRM and runner app"],
  proof: [
    { n: "95%", l: "stores become profitable from the 3rd month" },
    { n: "30%", l: "franchisees took more stores after seeing the profit of the 1st" },
    { n: "40%", l: "revenue growth even in COVID (2021 vs 2020)" },
  ],
  awards: ["Best Laundry Franchise: PTC Award of Excellence in Entrepreneurship by CINET (Milan, 2022). No. 1 laundry brand in India, No. 5 across the globe.", "Centurion Achiever Award by Dry Cleaner's & Launderers Association of India (DLAI)", "Enterprise of the Year (Retail & Apparel), Leaders Awards 2022", "RTC Innovation Award, CINET India Best Practices Awards 2022", "Top 10 Most Promising Startups 2020, Silicon India", "Top 10 Retail Startups 2021, CEO Insights India"],
};

export const HOME_SERVICES = SERVICES.slice(0, 6);

export const TIERS = [
  { name: "Value", pay: 2000, off: 10, tag: "Get started" },
  { name: "Plus", pay: 5000, off: 15, tag: "Most popular", hot: true },
  { name: "Max", pay: 10000, off: 20, tag: "Best savings" },
];

export const COMPARE = [
  "100% garment care-label adherence",
  "Colour-bleeding proof process",
  "Zero shrinkage guaranteed",
  "99% stain removal promise",
  "Colour restoration for old dark garments",
  "Whitex technology for 3 shades brighter whites",
];

export const MARQUEE = ["Hohenstein certified", "Woolmark certified", "Free pickup & delivery", "Separate wash for every customer", "German eco-friendly solutions", "Italian steam ironing", "Flat 20% off on 1st order", "1600+ stores"];
