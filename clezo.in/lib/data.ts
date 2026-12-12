export const PHONE = "7900004333";
export const PHONE_FMT = "79000 04333";
export const WA = (msg: string) => `https://wa.me/917900004333?text=${encodeURIComponent(msg)}`;
export const EMAIL = "clezo.connect@gmail.com";
export const APP_ANDROID = "https://play.google.com/store/apps/details?id=com.quickdrycleaning.clezo";
export const APP_IOS = "https://apps.apple.com/in/app/clezo-express-laundry/id6756257943";
export const SOCIAL = { facebook: "https://www.facebook.com/ClezoExpressLaundry/", instagram: "https://www.instagram.com/clezo_express_laundry", linkedin: "https://www.linkedin.com/company/clezo/" };

export const CENTRES = [
  { city: "Thane", name: "Manpada", addr: "Ghodbunder Rd, Chitalsar, Thane West 400610", phone: "83730 06000", map: "https://maps.app.goo.gl/oPBbW7oh8BUHNqRx9" },
  { city: "Thane", name: "Panchpakhadi", addr: "Shop No. 17, Lakhani's Empire Towers, LBS Marg, Teen Hath Naka Flyover, Thane 400602", phone: "07021 112858", map: "https://maps.app.goo.gl/kPsKcW7F2LeNhbex6" },
  { city: "Thane", name: "Hiranandani Estate", addr: "Shop No. 5, Penrose Building, Ghodbunder Rd, Thane West 400607", phone: "09136 661644", map: "https://maps.app.goo.gl/dqnJhfQ9cER6ZKKB6" },
  { city: "Pune", name: "Mohammed Wadi", addr: "Shop No. 12 & 13, B-Wing, Raheja Circle, near Tribeca High Street, Pune 411060", phone: "", map: "https://maps.app.goo.gl/JXALkZHDvC9qRYLv5" },
  { city: "Pune", name: "Bhoslenagar", addr: "Siddha Sankul, 3, Range Hill Rd, Ashok Nagar, Pune 411007", phone: "", map: "https://maps.app.goo.gl/muKy36juc1bZ9i6h7" },
];

export type Service = {
  slug: string; name: string; short: string; icon: string; price: string; priceNote: string; img?: string; eyebrow: string; headline: string; intro: string;
  sections: { title: string; text: string; items: string[] }[];
};

export const SERVICES: Service[] = [
  {
    slug: "hydrocarbon-dry-cleaning", name: "Hydrocarbon Dry Cleaning", short: "Wedding lehengas, silk sarees, suits & woollens", icon: "hanger", price: "From ₹155", priceNote: "Up to ₹399+ for heavy sarees, suits and lehengas", img: "/img/suit.webp",
    eyebrow: "100% PERC-free · 6 years of care", headline: "Gentle hydrocarbon dry cleaning",
    intro: "Your wedding lehenga, heirloom Paithani saree and tailored suits carry memories too precious for harsh chemicals. Clezo brings odourless, eco-friendly hydrocarbon dry cleaning to your doorstep across Thane and Pune.",
    sections: [
      { title: "What we care for", text: "Not every garment can be treated the same way. Different fabrics, designs and constructions need different levels of attention.", items: ["Designer wear and premium outfits", "Silk, wool and delicate fabrics", "Suits, blazers and formal wear", "Sarees, lehengas and ethnic wear", "Dresses, gowns and occasion wear", "Jackets, coats and premium garments"] },
      { title: "Advanced cleaning technology", text: "A solvent-based hydrocarbon process designed to clean suitable delicate garments while helping preserve their texture, colour and finish.", items: ["Advanced hydrocarbon-based cleaning technology", "Specialised solvent-based cleaning process", "Suitable treatment for delicate fabrics", "Focus on preserving texture and colour", "Professional machinery and cleaning solutions"] },
      { title: "Individual attention for every garment", text: "Great garment care is about understanding the fabric, construction and needs of every outfit.", items: ["Garment assessment before treatment", "Attention to fabric and construction", "Cleaning methods chosen per garment", "Handled by trained garment-care specialists", "Care for the beauty, feel and life of your clothes"] },
    ],
  },
  {
    slug: "shoe-dry-cleaning-service", name: "Shoe Spa & Leather Care", short: "Sneakers, leather heels, handbags & accessories", icon: "shoe", price: "From ₹449", priceNote: "Shoe spa and leather care",
    eyebrow: "Expert shoe spa · 6 years of care", headline: "Fresh steps for favourite footwear",
    intro: "Every pair tells a story, from everyday white sneakers to leather heels and the designer handbag saved for special nights. Clezo brings gentle shoe spa, sneaker dry cleaning and leather care to your doorstep.",
    sections: [
      { title: "Shoe & leather care services", text: "Different shoes need different cleaning approaches, so every pair is treated for its material.", items: ["Sneaker and sports shoe cleaning", "White shoe cleaning and refreshing", "Leather shoe cleaning and conditioning", "Suede and delicate material care, subject to suitability", "Formal and casual footwear cleaning", "Handbag and leather accessory care, where serviceable"] },
      { title: "More than cleaning", text: "Every pair is assessed before treatment: material, construction, cleaning needs and areas that need special attention.", items: ["Individual assessment before treatment", "Material-specific cleaning techniques", "Appropriate products for each material", "Special attention to delicate surfaces", "Handled by trained specialists"] },
    ],
  },
  {
    slug: "sofa-dry-cleaning-service", name: "Curtains, Sofa & Carpets", short: "Low-moisture doorstep home care", icon: "sofa", price: "On request", priceNote: "Quote on WhatsApp",
    eyebrow: "Doorstep home care · 6 years", headline: "Fresh homes without moving furniture",
    intro: "Your living room is where family laughter happens. Clezo brings low-moisture sofa dry cleaning, curtain dry cleaning and carpet dry cleaning right to your home across Thane and Pune.",
    sections: [
      { title: "Professional curtain care", text: "Regular exposure to dust and everyday pollutants can gradually affect a curtain's appearance. We pick the cleaning method by curtain type and fabric.", items: ["Professional cleaning for various curtain types", "Removal of accumulated dust and everyday dirt", "Fabric-appropriate cleaning methods", "Careful attention to colour and finish", "Material assessment before cleaning"] },
      { title: "Sofa & upholstery care", text: "Low-moisture upholstery care removes dust mites, allergens and spills from fabric sofas and leather couches without leaving damp odours.", items: ["Professional sofa and upholstery cleaning", "Methods chosen for upholstery material and condition", "Low-moisture process", "Removes dust mites, allergens and spills", "Carpets cleaned without shrinking fibres"] },
    ],
  },
  {
    slug: "laundry-by-kilo", name: "Laundry by Kilo", short: "Wash & fold or wash & iron, individual wash drums", icon: "washer", price: "₹199 / kg", priceNote: "Free pickup & delivery on orders ₹500+", img: "/img/basket.webp",
    eyebrow: "Hygienic individual wash · ₹199/kg", headline: "Reclaim your weekends from laundry",
    intro: "Your weekends belong to family dinners and rest, not endless piles of everyday clothes. Clezo brings hygienic laundry by kilo, wash and fold, and wash and iron to your doorstep.",
    sections: [
      { title: "Everyday laundry, made simple", text: "Economical weight-based pricing, with professional washing and drying and careful handling.", items: ["Economical weight-based pricing", "Professional washing and drying", "Treatment according to fabric requirements", "Neatly finished and folded garments", "Convenient pickup and doorstep delivery"] },
      { title: "Designed for everyday living", text: "For busy professionals, families, students and anyone who wants more time for what matters.", items: ["Busy working professionals", "Families managing regular laundry", "Students and individuals", "Everyday T-shirts, shirts, trousers and casual wear", "Regular weekly laundry"] },
      { title: "Individual wash drums", text: "Everyday clothes are weighed transparently and washed in an individual drum, never mixed with other households.", items: ["Fabric-safe detergents and softeners", "Never mixed with other households", "Returned neatly folded or crisp on hangers"] },
    ],
  },
  {
    slug: "steam-press-service", name: "Steam Press / Ironing", short: "A crisp, wrinkle-free finish for every fabric", icon: "iron", price: "₹45 / piece", priceNote: "Steam press", img: "/img/iron.webp",
    eyebrow: "Wrinkle-free finishing", headline: "Look sharp. Feel confident. Every day.",
    intro: "A perfectly pressed outfit makes all the difference. Our professional steam-pressing gives your clothes a crisp, smooth, well-presented finish, from everyday office wear to special occasion outfits.",
    sections: [
      { title: "A smooth, crisp finish for every garment", text: "The right finishing can transform the look of an outfit.", items: ["Professional steam-pressing equipment", "Smooth and wrinkle-free finishing", "Fabric-appropriate temperature settings", "Careful garment handling", "Neat presentation and finishing"] },
      { title: "The right attention for every fabric", text: "Different fabrics need different levels of heat and handling, so each garment is pressed to its requirements.", items: ["Trained team", "Heat chosen per fabric", "Suitable for office wear and occasion outfits"] },
    ],
  },
  {
    slug: "trolley-bag-dry-cleaning", name: "Toys & Trolley Bags", short: "Soft toys, teddy bears, luggage & strollers", icon: "bag", price: "On request", priceNote: "Quote on WhatsApp",
    eyebrow: "Hydrocarbon technology", headline: "From childhood favourites to travel companions",
    intro: "Some things are more than belongings. Your child's favourite soft toy deserves gentle attention, and your trolley bag deserves a refresh after countless journeys.",
    sections: [
      { title: "Soft toy cleaning", text: "Soft toys are handled every day and gather dust and dirt over time. Each item is treated for its material and condition.", items: ["Specialised cleaning for soft toys and teddy bears", "Attention to fabric and outer material", "Careful handling of filling and construction", "Methods chosen per item condition", "Skin-safe sanitization"] },
      { title: "Trolley bag & luggage care", text: "Hard-shell suitcases, cabin luggage and backpacks cleaned of accumulated dirt, dust and everyday grime.", items: ["Hard-shell suitcases", "Cabin luggage", "Backpacks", "Baby strollers"] },
    ],
  },
];

export const STATS = [
  { n: 6, s: "+", l: "Years of care" },
  { n: 5, s: "", l: "Centres in Thane & Pune" },
  { n: 100, s: "%", l: "PERC-free" },
  { n: 500, s: "+", l: "Free pickup above ₹", pre: true },
];

export const STEPS = [
  { t: "Book first", d: "Share your Thane or Pune address and pick a doorstep slot in 30 seconds." },
  { t: "Hydrocarbon care", d: "Each item is tagged, spot-treated and processed in eco-safe hydrocarbon or an individual wash drum." },
  { t: "Doorstep delivery", d: "Fresh, odour-free clothes, neatly packed at your door. Free pickup and delivery above ₹500." },
];

export const COMPARE = {
  conv: { name: "Conventional dry cleaning", rows: ["Harsh petrochemical solvents", "Strips softness from silk, wool and leather", "Can dull zari and loosen sequins", "Leaves an industrial solvent smell"] },
  clezo: { name: "Clezo hydrocarbon", rows: ["Biodegradable, PERC-free solvent", "Keeps fabrics soft and skin-safe", "Protects zari, embroidery and dyes", "Zero chemical odour"] },
};

export const PRICES = [
  { n: "Hydrocarbon dry cleaning", p: "₹155", u: "starting", note: "Up to ₹399+ for heavy sarees, suits and lehengas" },
  { n: "Laundry by kilo", p: "₹199", u: "per kg", note: "Wash & fold or wash & iron" },
  { n: "Steam press", p: "₹45", u: "per piece", note: "Crisp, wrinkle-free finish" },
  { n: "Shoe spa & leather care", p: "₹449", u: "starting", note: "Sneakers, heels and handbags" },
];

export const OFFERS = [
  { t: "First-order welcome offer", d: "Flat 20% off your first dry cleaning or laundry pickup, with free doorstep service on ₹500+ orders.", tag: "20% OFF" },
  { t: "Clezo Care Pass membership", d: "Membership rewards for regular wardrobe care. Ask our team for the current plan.", tag: "MEMBERSHIP" },
  { t: "Share the Care referral", d: "Refer a friend or neighbour and enjoy 10% off once they complete their first doorstep pickup.", tag: "10% OFF" },
  { t: "Clezo Gold loyalty card", d: "A loyalty card that rewards your repeat orders. Ask our team for details.", tag: "LOYALTY" },
];

export const FAQS = [
  { c: "Cleaning & Garment Care", q: "What is hydrocarbon dry cleaning, and how is it safer than regular dry cleaning?", a: "Hydrocarbon dry cleaning uses a gentle, PERC-free, biodegradable organic solvent instead of harsh petrochemicals. It leaves zero chemical odour, prevents colour fading and fabric shrinkage, and protects delicate fibres, which makes it ideal for silk sarees, bridal lehengas, woollens and sensitive skin." },
  { c: "Cleaning & Garment Care", q: "Why choose eco-friendly dry cleaning for delicate clothes and wedding outfits?", a: "Conventional chemical solvents can dull metallic zari, loosen sequin work and stiffen fine fabrics over time. Clezo's eco-friendly dry cleaning lifts stubborn oil, haldi and party stains while preserving original softness, embroidery shine and garment fit." },
  { c: "Cleaning & Garment Care", q: "How does Clezo care for silk, Paithani and Banarasi sarees?", a: "Every saree goes through individual fabric inspection, gentle spot treatment, PERC-free hydrocarbon dry cleaning, and precision saree roll press and polishing so pleats drape crisply without scorching the shine." },
  { c: "Cleaning & Garment Care", q: "Can heavy bridal lehengas and sherwanis be safely dry cleaned?", a: "Yes. Our processes protect zardosi embroidery, mirror work, velvet and raw silk using controlled-temperature hydrocarbon cycles and cushioned steam finishing." },
  { c: "Services & Pricing", q: "What is Clezo's price list and starting rate card?", a: "Hydrocarbon dry cleaning starts at ₹155 (up to ₹399+ for heavy sarees, suits and lehengas), laundry by kilo is ₹199/kg, steam press is ₹45/piece, and shoe spa and leather care starts at ₹449." },
  { c: "Services & Pricing", q: "Can suede shoes, white sneakers and leather handbags be dry cleaned safely?", a: "Yes. Fabric-specific conditioning, white sole brightening and low-moisture sanitization restore suede, nubuck, mesh sneakers, leather jackets and designer handbags without stiffness or colour bleed." },
  { c: "Services & Pricing", q: "Do you provide sofa, curtain and carpet dry cleaning?", a: "Yes. Low-moisture upholstery care removes dust mites, allergens and spills from fabric sofas, leather couches, heavy curtains and carpets without shrinking fibres or leaving damp odours." },
  { c: "Services & Pricing", q: "How does laundry by kilo work?", a: "With laundry by kilo (₹199/kg), your everyday clothes are weighed transparently and washed in an individual drum, never mixed with other households, using fabric-safe detergents and softeners, then returned neatly folded or crisp on hangers." },
  { c: "Services & Pricing", q: "Do you offer trolley bag and soft toy cleaning?", a: "Yes. Trolley bag dry cleaning for hard-shell suitcases, cabin luggage and backpacks, plus soft toy cleaning for teddy bears, plush toys and baby strollers using skin-safe sanitization." },
  { c: "Pickup & Delivery", q: "How do I book doorstep pickup and delivery?", a: "Message Clezo on WhatsApp with your pickup address and preferred time slot. Our rider collects your garments, tags every item, processes them at your nearest centre and delivers them fresh and neatly packed." },
  { c: "Pickup & Delivery", q: "Is doorstep pickup and delivery free?", a: "Yes. Clezo provides free doorstep pickup and delivery across Thane and Pune on all orders of ₹500 and above." },
];

export const OFFER_TERMS = [
  ["One coupon per order", "Coupon codes cannot be stacked with other offers, store credits or loyalty tier discounts."],
  ["Minimum order thresholds", "Some offers require a minimum cart value (typically ₹499) before the discount applies."],
  ["Mobile app redemption", "Most seasonal codes are redeemable on the official Clezo app to verify customer phone numbers."],
  ["Service coverage", "Offers are valid across live serviced neighbourhoods in Thane and Pune."],
  ["No cash equivalency", "Discounts and credits are non-transferable and cannot be exchanged for cash."],
  ["Validity & daily quota", "Offers depend on daily machine capacity and can be paused once the daily quota is reached."],
];
