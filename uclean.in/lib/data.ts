import steps from "./steps.json";

export const CONTACT = {
  phone: "+91 9999759911",
  tel: "tel:+919999759911",
  email: "support@uclean.in",
  whatsapp: "https://wa.me/919999759911?text=Hello%20U%20Clean",
  address: "Unit No. 114 & 115 Charm wood Plaza, Charm wood Village, Eros Garden, Suraj Kund, Faridabad, Haryana - 121009, India",
  appStore: "https://apps.apple.com/in/app/uclean/id1663432955",
  playStore: "https://play.google.com/store/apps/details?id=com.ucleanlaundry&hl=en_IN",
  social: [
    { name: "Facebook", href: "https://www.facebook.com/ucleanindia/" },
    { name: "X", href: "https://twitter.com/ucleanindia" },
    { name: "LinkedIn", href: "https://www.linkedin.com/company/uclean/" },
    { name: "Instagram", href: "https://instagram.com/_uclean_" },
    { name: "YouTube", href: "https://www.youtube.com/channel/UCCB8jfgaSt-UJwALz9QBHRg" },
  ],
};

export const NAV = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About us" },
  { href: "/services", label: "Services" },
  { href: "/pricing", label: "Pricing" },
  { href: "/franchise", label: "Franchise" },
  { href: "/contact", label: "Contact" },
];

export type Service = {
  slug: string; name: string; tag: string; img: string; intro: string; steps: { t: string; d: string }[];
};

const S = steps as Record<string, { t: string; d: string }[]>;

export const SERVICES: Service[] = [
  { slug: "DryCleaning", name: "Dry Cleaning", tag: "Eco-friendly · Expert stain removal", img: "/img/cta-DryCleaning.png",
    intro: "Wedding lehengas, designer gowns, bespoke suits — your precious garments are processed by the best in trade, using skin-friendly formulations and 100% transparent, upfront pricing.", steps: S.DryCleaning },
  { slug: "Laundry", name: "Laundry by Kg", tag: "Wash & Iron · Wash & Fold", img: "/img/cta-Laundry.jpg",
    intro: "We take the load off you and return your time. Pay per kilo, not per piece — outsourcing your laundry can save up to 20% on your monthly spend.", steps: S.Laundry },
  { slug: "PremiumLaundry", name: "Premium Laundry", tag: "Economical · Personalized care", img: "/img/cta-PremiumLaundry.jpg",
    intro: "For formal wear and delicate fabrics that need more than a standard wash but not solvent cleaning — a precise, water-based approach at a friendlier price.", steps: S.PremiumLaundry },
  { slug: "SteamIroning", name: "Steam Ironing", tag: "Sanitized & smooth", img: "/img/cta-SteamPress.jpg",
    intro: "High-pressure steam with Teflon-coated plates gives a crisp, wrinkle-free finish with none of the shine marks or soot of a coal iron.", steps: S.SteamIroning },
  { slug: "ShoeCleaning", name: "Shoe Cleaning", tag: "Suede, leather, canvas & more", img: "/img/cta-ShoeCleaning.jpg",
    intro: "Specialised manual and machine-based waterless cleaning restores the original look and feel of your favourite pairs.", steps: S.ShoeCleaning },
  { slug: "BagCleaning", name: "Bag Cleaning", tag: "Handbags, backpacks & luggage", img: "/img/cta-BagCleaning.jpg",
    intro: "From bustling briefcases to world-trotting backpacks — fabrics revived, stains banished and hardware refreshed.", steps: S.BagCleaning },
  { slug: "SofaCleaning", name: "Sofa Cleaning", tag: "Fresher, longer-lasting upholstery", img: "/img/cta-SofaCleaning1.jpg",
    intro: "Certified technicians clean leather, microfibre, wool and cotton to cut dust and allergens and restore beauty and colour.", steps: S.SofaCleaning },
  { slug: "CarpetCleaning", name: "Carpet Cleaning", tag: "Deep clean, odour-free", img: "/img/cta-CarpetCleaning.jpg",
    intro: "Lift stains, banish odours and restore vibrant colour — from wool and silk to polyester and nylon.", steps: S.CarpetCleaning },
  { slug: "CurtainCleaning", name: "Curtain Cleaning", tag: "Sheers to heavy velvets", img: "/img/cta-CurtainCleaning1.jpg",
    intro: "Fabric-specific care avoids shrinkage and fading, so your curtains keep their elegance and last longer.", steps: S.CurtainCleaning },
];

export const STATS = [
  { v: "700+", l: "Stores" },
  { v: "200+", l: "Cities" },
  { v: "3M", l: "Unique users" },
  { v: "<24h", l: "Delivery after pick-up*" },
];

export const WHY = [
  { t: "Quick service", img: "QUICK_SERVICE_11zon.webp" },
  { t: "Doorstep pick-up and drop", img: "DOORSTEP_PICK_UP_AND_DROP_11zon.webp" },
  { t: "Affordable per-kilo pricing", img: "affordable_per_kilo_pricing_11zon.webp" },
  { t: "State-of-the-art technology", img: "STATE_OF_THE_ART_TECHNOLOGY_11zon.webp" },
  { t: "We save water with every wash", img: "WE_SAVE_WATER-WITH_EVERY_WASH_CYCLE_11zon.webp" },
  { t: "Professional cleaning", img: "PROFESSIONAL_CLEANING_11zon.webp" },
  { t: "Green-certified detergents", img: "GREEN_CERTIFIED_DETERGENTS_11zon.webp" },
  { t: "On-demand service also available", img: "ONDEMAND_EXPRESS_SERVICE_AVAILABLE_.webp" },
  { t: "100% sanitized clothes", img: "100_SANITIZED_and_MACHINE_DRY_11zon.webp" },
  { t: "Custom packaging — fold or hang", img: "CUSTOM_PACKAGING_FOLD_OR_HANGI_11zon.webp" },
];

export const REVIEWS = [
  { name: "Arvinder Lamba", role: "Entrepreneur, Delhi", img: "cust_img_1_11zon.webp", text: "Gave up on my 15 year old “dry cleaners” for U Clean. Excellent service, courteous staff, super sonic delivery. Feel pampered. And yes, not to forget the competitive rates. A definite recommend." },
  { name: "Nikhil Katariya", role: "Student, Pune", img: "cust_img_2_11zon.webp", text: "The best laundry service I ever got! The manager, Yash, was very good at communication and they delivered the clothes within a day! Also got some discount on the bulk order." },
  { name: "Chitra Johri", role: "Vice President, Bradford License India", img: "cust_img_3_11zon.webp", text: "A clean home is an absolute necessity for me. I started with UClean for laundry and dry-cleaning, but they wooed me with excellent service — now they are my one-stop shop. I am a customer for life." },
];

export const CITIES = ["Delhi", "Gurugram", "Noida", "Faridabad", "Ghaziabad", "Mumbai", "Navi Mumbai", "Pune", "Bengaluru", "Hyderabad", "Chennai", "Kolkata", "Ahmedabad", "Jaipur", "Lucknow", "Chandigarh", "Mohali", "Panchkula", "Indore", "Bhopal", "Nagpur", "Nashik", "Kochi", "Coimbatore", "Mysore", "Goa", "Dehradun", "Ludhiana", "Guwahati", "Bhubaneshwar", "Kanpur", "Agra", "Jodhpur", "Dubai", "Abu Dhabi"];
