export const SITE = {
  name: "Reesha General Trading LLC", phone: "+971 4 396 6068", tel: "+97143966068", email: "info@reeshadubai.com",
  address: "Office-309, Business Venue Building, Oud Metha, Dubai, UAE", hours: "Monday to Saturday, 9:00 AM to 6:00 PM",
  map: "https://www.google.com/maps/search/?api=1&query=Business+Venue+Building+Oud+Metha+Dubai",
  social: { Facebook: "https://www.facebook.com/reesha.ae", Instagram: "https://www.instagram.com/reeshadubai/" },
  since: 2016, partners: 124, rating: "4.8", reviews: 50,
};
export const NAV: [string, string][] = [["Products", "/products"], ["About", "/about"], ["Contact", "/contact"]];

export type Product = { id: string; name: string; icon: string; photo?: string; lead: string; tags: string[] };
export const PRODUCTS: Product[] = [
  { id: "wheat-flour", name: "Whole wheat flour", icon: "/img/p-flour.png", lead: "100% natural wheat flour, hygienically made. The wheat is cleaned, dried and freshly ground in-house at slow speed, retaining its nutrients.", tags: ["100% natural", "Ground in-house", "Slow-speed milling"] },
  { id: "rice", name: "Rice", icon: "/img/p-rice.png", photo: "/img/shelf3.jpg", lead: "An extensive selection of premium grains, from aromatic Basmati to hearty Jasmine and versatile long-grain varieties. Carefully sourced from renowned regions, so every grain is fluffy and fragrant.", tags: ["Basmati", "Jasmine", "Long grain"] },
  { id: "grains", name: "Grains & legumes", icon: "/img/p-grains.png", photo: "/img/grains.jpg", lead: "Grains and legumes that add depth and nutrition to meals: aromatic rice, ancient grains, beans and lentils, with organic and specialty options.", tags: ["Beans", "Lentils", "Organic & specialty"] },
  { id: "spices", name: "Spices & seasoning", icon: "/img/p-spices.png", photo: "/img/spices.jpg", lead: "Premium herbs, spices and blends sourced from around the world for authentic flavor, from classics like cinnamon, cumin and paprika to unique blends and regional specialties.", tags: ["Cinnamon", "Cumin", "Paprika", "Blends"] },
  { id: "milk-powder", name: "Milk powder", icon: "/img/p-milk.png", lead: "One of the leading suppliers of milk and related products, specializing in the supply of milk powder.", tags: ["Milk powder", "Dairy products"] },
  { id: "canned-food", name: "Canned foods", icon: "/img/p-canned.png", lead: "A wide selection of high-quality canned goods at competitive prices, for trade and retail customers.", tags: ["Wide selection", "Competitive prices"] },
  { id: "oil", name: "Edible oil", icon: "/img/p-oil.png", photo: "/img/shelf2.jpg", lead: "Top-quality food oils from a reliable dealer, with the service to match. Pure oil in sturdy, intact packaging, as one client put it.", tags: ["Food oils", "Bulk supply"] },
];

export const VALUES: [string, string, string][] = [
  ["/img/f-01.png", "Quality assurance", "Quality drives every product we provide."],
  ["/img/f-02.png", "Innovation", "We innovate to lead the food industry."],
  ["/img/f-03.png", "Customer centric", "We listen and serve what our clients need."],
  ["/img/f-04.png", "Global reach", "We deliver with global sourcing strength."],
];

export const FLOW: [string, string, string][] = [
  ["globe", "Global sourcing", "Premium food products sourced across global markets, from local farmers to international distributors."],
  ["route", "Efficient logistics", "A streamlined process that protects freshness and consistency from warehouse to shelf."],
  ["layers", "Bulk distribution", "Reliable import and distribution in bulk, with seamless supply for your market."],
];

export const PL_STEPS: [string, string][] = [["Product selection", "Choose from our commodity range, sourced to international quality standards."], ["Custom packaging design", "Your brand on the pack, designed with our team."], ["Reliable export logistics", "We manage the entire supply chain to your market."]];

export const REVIEWS = [
  { n: "Afaz Shaik", d: "Feb 2025", t: "I have been working with Reesha General Trading for a few months now and I am extremely impressed with their high-quality food products and exceptional customer service. The team is always quick to respond to any questions or concerns and their delivery times are consistently on time. They have a wide range of food products that cater to my needs and the prices are very competitive. I would highly recommend Reesha General Trading to anyone in need of a reliable and trustworthy food supplier in Dubai, UAE and African Countries." },
  { n: "Muskan Vora", d: "May 2023", t: "I ordered a large quantity of sunflower oil from Reesha for a big event, and I couldn't be happier with the quality of their product. The oil was pure, and the packaging was sturdy and intact. I appreciate their commitment to providing excellent service." },
  { n: "Ashok Kumar", d: "May 2023", t: "Initiated a purchase with Reesha General Trading, and was delighted to discover the source of their wheat and rice. The authenticity of their service was truly commendable." },
  { n: "Hinar Adham", d: "May 2023", t: "As someone running an animal farm in Ajman, I had a great experience working with Reesha. Their team was friendly, knowledgeable, and provided helpful advice on the best animal feeds for my farm. Appreciate the professionalism of the staff." },
  { n: "Arun Kumar", d: "May 2023", t: "I find Reesha to be an excellent choice for wholesale food supply. Their competitive pricing combined with the quality of their products makes them a great value for my business. I highly recommend them to anyone who wants to save money without compromising on quality." },
];

export const TICK = ["Whole wheat flour", "Rice", "Grains & legumes", "Spices & seasoning", "Milk powder", "Canned foods", "Edible oil", "Private labeling", "Global sourcing", "Bulk distribution"];
