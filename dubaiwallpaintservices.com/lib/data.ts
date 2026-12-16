export const SITE = {
  name: "Dubai Wall Paint Services",
  phone: "+971 54 410 1523",
  tel: "+971544101523",
  wa: "971544101523",
  email: "info@dubaiwallpaintservices.com",
  facebook: "https://www.facebook.com/share/1BrxXWzmHk/?mibextid=wwXIfr",
  rating: "4.9",
  reviews: 124,
  years: "10+",
  projects: 1000,
};

export const wa = (text: string) => `https://wa.me/${SITE.wa}?text=${encodeURIComponent(text)}`;

export const NAV: [string, string][] = [["Services", "/services"], ["Colours", "/colours"], ["About", "/about"], ["Contact", "/contact"]];

export type Colour = { name: string; hex: string; img: string; room: string };
export const COLOURS: Colour[] = [
  { name: "Deep Aqua", hex: "#2a586b", img: "/img/sw-Deep-Aqua.webp", room: "Living room" },
  { name: "Uluwatu", hex: "#3a4536", img: "/img/sw-Uluwatu.webp", room: "Lounge" },
  { name: "Pink Sands", hex: "#efddd8", img: "/img/sw-Pink-Sands.webp", room: "Hallway" },
  { name: "Bluebird", hex: "#88a6ce", img: "/img/sw-Bluebird.webp", room: "Kids room" },
  { name: "Hurst Green", hex: "#cfcaa8", img: "/img/sw-Hurst-Green.webp", room: "Study corner" },
  { name: "Elderton", hex: "#704e3e", img: "/img/sw-Elderton.webp", room: "Dining" },
  { name: "Second Skin", hex: "#a4929d", img: "/img/sw-Second-Skin.webp", room: "Reading nook" },
  { name: "Rose Angel", hex: "#e3baba", img: "/img/sw-Rose-Angel.webp", room: "Bedroom" },
  { name: "Sea Breeze", hex: "#4a758f", img: "/img/sw-Sea-Breeze.webp", room: "Feature wall" },
  { name: "Rumour", hex: "#2c3541", img: "/img/sw-Rumour.webp", room: "Corner room" },
  { name: "Aloha", hex: "#d8907d", img: "/img/sw-Aloha.webp", room: "Living area" },
  { name: "Desert Beige", hex: "#c0ad94", img: "/img/sw-Desert-Beige.webp", room: "Bedroom" },
  { name: "Terracotta", hex: "#af6d53", img: "/img/sw-Terracotta.webp", room: "Living room" },
  { name: "Sage Green", hex: "#878b71", img: "/img/sw-Sage-Green.webp", room: "Living room" },
  { name: "Charcoal Gray", hex: "#4e4a45", img: "/img/sw-Charcoal-Gray.webp", room: "Home office" },
];

export type Service = { slug: string; name: string; short: string; img: string; icon: string; lead: string; points: string[]; extra?: { t: string; d: string }[] };
export const SERVICES: Service[] = [
  { slug: "house-painting", name: "House Painting", icon: "home", img: "/img/house.webp", short: "Complete painting for houses, with smooth, clean finishes that refresh every space.",
    lead: "Complete painting solutions for houses, with smooth, clean finishes that refresh and enhance every room. Interior or exterior, one wall or the whole house.",
    points: ["Interior and exterior painting", "Premium, heat-resistant, eco-friendly paints", "Floors, furniture and switches covered before we start", "Area cleaned and tidied when we finish"],
    extra: [{ t: "Prepared properly", d: "Walls are checked and prepared first, so the finish goes on smooth and stays that way." }, { t: "Suited to Dubai", d: "Paints chosen to cope with heat, humidity and changing weather." }, { t: "Free consultation", d: "Expert advice on colour and finish before any work begins." }] },
  { slug: "villa-painting", name: "Villa Painting", icon: "building", img: "/img/villa.webp", short: "Premium interior and exterior finishes for luxury properties.",
    lead: "Premium interior and exterior finishes designed to enhance the beauty and value of luxury properties, with personalised colour consultation and close attention to detail.",
    points: ["Interior villa painting with smooth finishes", "Exterior painting with durable, weather-resistant coatings", "Villa repainting and refresh projects", "Personalised colour consultation"],
    extra: [{ t: "Interior", d: "Smooth finishes tailored to your home’s style." }, { t: "Exterior", d: "Durable, weather-resistant finishes that protect and enhance the property." }, { t: "Repainting", d: "Refresh and restore a villa with long-lasting paint." }] },
  { slug: "apartment-painting", name: "Apartment Painting", icon: "building", img: "/img/apartment.webp", short: "Clean, modern and affordable painting for apartments of all sizes.",
    lead: "Clean, modern and affordable painting for apartments of all sizes, from a quick refresh to a full multi-bedroom makeover. A standard apartment typically takes one to three days.",
    points: ["Surface preparation and crack filling", "Priming and final coating in every room", "Eco-friendly paints and dust-free tools", "Fresh repaints for tenants, landlords and owners"],
    extra: [{ t: "One to three days", d: "A standard apartment may take one to three days; larger scopes take longer." }, { t: "Dust-free tools", d: "Modern techniques that keep disruption low." }, { t: "Colour advice", d: "Help choosing shades that suit the light and size of your rooms." }] },
  { slug: "studio-painting", name: "Studio Painting", icon: "sun", img: "/img/studio.webp", short: "Simple, stylish painting that makes compact studios look modern.",
    lead: "Simple and stylish painting services that make compact studio spaces look modern, for studio apartments, creative spaces and rental properties.",
    points: ["Studio apartments and rentals", "Homeowners, tenants, landlords, Airbnb hosts and property managers", "Crack filling and surface preparation", "Fast completion with minimal disruption"] },
  { slug: "door-painting", name: "Door Painting", icon: "key", img: "/img/door.webp", short: "High-quality finishing that restores old doors to a fresh, new look.",
    lead: "High-quality finishing that restores old doors and gives them a fresh new appearance. Faded, scratched doors are the first thing guests notice, so we bring them back to life.",
    points: ["Interior and exterior doors", "Wooden door refinishing", "Metal doors with protective, rust-preventing coatings", "Fibreglass doors and decorative finishes"],
    extra: [{ t: "Wooden doors", d: "Smooth, rich finishes that bring out the natural character of the wood." }, { t: "Metal doors", d: "Protective coatings that prevent rust while looking sleek." }, { t: "Fibreglass doors", d: "Premium paints for a lasting, even finish." }] },
  { slug: "ceiling-painting", name: "Ceiling Painting", icon: "layers", img: "/img/ceiling.webp", short: "Clean, even ceiling finishes, from plain coats to detailed designs.",
    lead: "Clean, even ceiling finishes that finish off a room properly, from plain coats to detailed ceiling designs.",
    points: ["Plain and feature ceilings", "Careful masking of walls, lights and fittings", "Smooth, consistent coverage", "Pairs well with a full room repaint"] },
  { slug: "3d-painting", name: "3D Painting", icon: "layers", img: "/img/3d.webp", short: "Creative 3D wall art that adds depth and character to a room.",
    lead: "Creative 3D painting that adds depth, artistic effect and a real talking point to a room.",
    points: ["Custom 3D wall art", "Feature walls for living rooms, kids rooms and offices", "Design discussed with you before painting", "Finished with durable paints"] },
  { slug: "decorative-painting", name: "Decorative Painting", icon: "star", img: "/img/sw-Sea-Breeze.webp", short: "Venetian plaster, marble effects, textures and accent walls.",
    lead: "Artist-level decorative wall painting for apartments, villas, offices and luxury residences, from Venetian plaster to bold accent walls.",
    points: ["Venetian plaster and marble-effect finishes", "Textured wall painting", "Accent and feature walls", "Custom decorative designs for homes and offices"],
    extra: [{ t: "Venetian plaster", d: "Thin layered coats, burnished to a polished, marble-like sheen." }, { t: "Textured walls", d: "Depth and a tactile quality flat paint cannot give." }, { t: "Accent walls", d: "A bold wall that anchors the whole room." }] },
  { slug: "wallpaper-fixing", name: "Wallpaper Fixing", icon: "doc", img: "/img/wallpaper.webp", short: "Stylish wallpaper application with precise fitting.",
    lead: "Stylish wallpaper application with precise fitting for a modern, attractive look. We also remove old wallpaper and adhesive, repair the wall and repaint when you want a clean slate.",
    points: ["Precise, bubble-free fitting", "Wallpaper removal and adhesive clean-up", "Wall hole repair and repainting", "Paint and wallpaper in one visit"] },
  { slug: "kids-room-wallpaper", name: "Kids Room Wallpaper", icon: "heart", img: "/img/sw-Bluebird.webp", short: "Cartoon, educational and themed wallpapers for children’s rooms.",
    lead: "Transform your child’s bedroom, nursery or playroom into a fun, colourful, inspiring space with modern, cartoon-themed, educational and customised wallpaper.",
    points: ["Custom wallpaper in your choice of colours and patterns", "Waterproof wallpaper that is easy to maintain", "3D wallpaper for depth and creativity", "Themed designs: cartoon, fantasy, nature-inspired and modern"] },
  { slug: "tile-fixing", name: "Tile Fixing", icon: "box", img: "/img/tile.webp", short: "Tile installation and repair with strong fitting and clean alignment.",
    lead: "Professional tile installation and repair work ensuring strong fitting, clean alignment and durable results.",
    points: ["Tile installation", "Tile repair", "Clean alignment and neat finish", "Strong, durable fitting"] },
  { slug: "furniture-painting", name: "Furniture Painting", icon: "sofa", img: "/img/furniture.webp", short: "Restoration and repainting that gives old pieces a polished new life.",
    lead: "Restoration and repainting of furniture to give old pieces a fresh, new and polished appearance, including cabinets, wardrobes and home furniture.",
    points: ["Cabinets and wardrobes", "Home furniture restoration", "Colour matched to your interior", "Smooth, polished finish"] },
  { slug: "office-painting", name: "Office Painting", icon: "building", img: "/img/wall.webp", short: "Professional painting for offices, shops and commercial spaces.",
    lead: "Professional painting for offices, shops and other commercial properties across Dubai, completed on time with clean workmanship.",
    points: ["Offices, shops and commercial properties", "Reliable scheduling", "Clean, tidy workmanship", "Premium paints for durable finishes"] },
];

export const BENEFITS = [
  { t: "Long-lasting quality", d: "Premium paints designed for durability and weather resistance keep walls looking fresh for years.", i: "shield" },
  { t: "Expert application", d: "Skilled, experienced painters give smooth, flawless finishes with careful attention to detail.", i: "award" },
  { t: "Cost-effective", d: "High-quality work at affordable rates, with competitive pricing across Dubai and the UAE.", i: "check" },
];
export const TRUST = ["Quality painting", "Expert painters", "Timely completion", "Non-toxic paint"];
export const PERKS = ["Flexible scheduling", "Experienced painters", "Premium paints", "Water resistant", "Free consultation", "Perfect colour matching", "No peeling or fading", "After-service support"];

export const AREAS = ["Dubai Marina", "JBR", "Jumeirah", "Palm Jumeirah", "Downtown Dubai", "Business Bay", "Dubai Hills", "Arabian Ranches", "The Springs", "Emirates Hills", "Al Barsha", "Al Quoz", "Media City", "Silicon Oasis", "International City", "JVC", "Arjan", "Al Furjan", "Dubai Creek Harbour", "Damac Lagoon", "District One", "City Walk", "Jumeirah Park", "Dubai South"];

export const STEPS = [
  { t: "Tell us what you need", d: "Call, WhatsApp or send the form: your location, what needs painting and your preferred date." },
  { t: "Free inspection and quote", d: "We look at property size, wall condition, paint type and prep needed, then give you a customised quotation." },
  { t: "Protect and prepare", d: "Floors, furniture, doors, switches and belongings are covered before any paint is opened." },
  { t: "Paint and tidy up", d: "Smooth coats, then the coverings come off and the space is left clean and tidy." },
];

export const REVIEWS = [
  { n: "Morad Touizrar", w: "3 months ago", t: "A truly smiling and pleasant team. The work was clean, very professional, and on time. You have to say it when a job is well done: go for it with your eyes closed!" },
  { n: "Amr Omran", w: "6 months ago", t: "Bilal and his team delivered excellent work, painting my 2BHK apartment in a single day with great discipline and commitment." },
  { n: "Natasha Sherwood", w: "3 months ago", t: "Very good service. Accurate, clean, on time and with good quality of finish. Price was reasonable too. Definitely recommended." },
  { n: "Najd S", w: "10 months ago", t: "I had a difficult time finding a service that could properly remove wallpaper adhesive, repair wall holes, and repaint everything professionally. This team handled everything perfectly. Punctual, organized, and very clean while working." },
  { n: "Mukhtar Musthafa", w: "2 months ago", t: "Really happy with wall paint work. Special thanks to Zeeshan for his professional and excellent work. Highly recommend." },
  { n: "Lino Siebel", w: "8 months ago", t: "Best painting service in Dubai. Very fair price as well. Thank you!" },
];

export const FAQS = [
  { q: "How much do wall painting services cost in Dubai?", a: "The cost depends on the property size, wall condition, paint type, number of rooms and required preparation work. Contact our team for a free inspection and customised quotation." },
  { q: "Do you provide painting services for apartments, villas and offices?", a: "Yes. We provide professional painting services for apartments, villas, houses, offices, shops and other residential and commercial properties across Dubai." },
  { q: "Do you supply the paint and painting materials?", a: "Yes. Our team can supply high-quality paint, brushes, rollers, protective coverings and other required materials. You may also provide your preferred paint brand or colour." },
  { q: "How long does it take to paint a property?", a: "A standard apartment may take one to three days, while larger villas or commercial spaces may require additional time. The exact duration depends on the property size, surface condition and scope of work." },
  { q: "Do you protect furniture and clean the area after painting?", a: "Yes. We carefully cover floors, furniture, doors, switches and other belongings before starting. After completing the work, our team removes the coverings and leaves the area clean and tidy." },
];
