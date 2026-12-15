export const SITE = {
  name: "Shah Movers",
  office: "+971 4 266 4626", telOffice: "+97142664626",
  mob1: "+971 55 563 0260", tel1: "+971555630260",
  mob2: "+971 50 857 9207", tel2: "+971508579207",
  email: "info@shahmovers.com",
  wa: "https://wa.me/message/DNSOPAESQ7EKN1",
  address: "Warehouse No. 1, Shaikh Saeed Bin Jumma Al Maktoum, Al Asayel Street, Jebel Ali Industrial Area 1, Dubai, UAE",
  map: "https://www.google.com/maps/search/?api=1&query=Shah+Movers+Jebel+Ali+Industrial+Area+1+Dubai",
  social: { Facebook: "https://www.facebook.com/Shahmovers/", Instagram: "https://www.instagram.com/shahmovers_/" },
  since: 2003,
};

export const NAV: [string, string][] = [["Services", "/services"], ["Materials", "/materials"], ["About", "/about"], ["Contact", "/contact"]];

export type Service = { slug: string; name: string; short: string; icon: string; lead: string; body: string[]; list?: string[]; why: string[] };
const ONE = "We are a one-stop shop that does the job from start to finish: supply of packing materials, dismantling, packing, loading, moving, unpacking and fixing.";
export const SERVICES: Service[] = [
  { slug: "residential-movers", name: "Residential Movers", short: "From a small room to a villa, flexible services that fit your needs.", icon: "home",
    lead: "Looking for a reliable team for full-scale house removals, or something smaller such as a room or studio?",
    body: ["We are one of the UAE's leading moving and packaging companies in the residential sector. Our team has the knowledge and materials to pack and move any household item, from the round to the square to the awkward, without damage.", "Leave the furnishings to the experts and enjoy the move."],
    why: ["Most of our business comes from referrals and word of mouth.", "Enough manpower to supply when your time to shift is tight.", "Flexible hours to fit your schedule.", ONE] },
  { slug: "commercial-movers", name: "Commercial Movers", short: "Office relocations are the trickiest. We plan for them.", icon: "building",
    lead: "Choosing a good team of movers and packers can make all the difference to your office move.",
    body: ["The right team reduces the stress of relocation and keeps the process smooth, with less than 1% damage to your valuable items, as reported by Shah Movers.", "Commercial buildings have rules on timings and security. We have the experience to work within them."],
    why: ["Experience with building timings, access and security procedures.", "Flexible working hours around your business.", "Enough manpower to cater to a tight schedule.", ONE] },
  { slug: "packing-services", name: "Packing Services", short: "First-rate packing and removal, with the right materials.", icon: "box",
    lead: "Packing for a relocation, for storage, or simply to protect your belongings? We can do it for you.",
    body: ["Shipping valuables internationally takes more than a box: packaging must meet international standard sizes and dimensions. Our packing uses wooden crates, plastic films, foam sheets and other materials for the utmost protection.", "Our service does not end with packing. We also provide loading, unloading, labeling and a packing list."],
    list: ["Wooden crates", "Plastic films", "Foam sheets", "Loading & unloading", "Labeling", "Packing list"],
    why: ["Well aware of international laws and regulations for shipping and transport.", "Enough manpower for tight timelines.", ONE] },
  { slug: "storage-services", name: "Storage Services", short: "Short and long-term storage that is climate protected.", icon: "snow",
    lead: "Running out of space, taking a break from the UAE, or moving before your new place is ready?",
    body: ["We can safely store your items and deliver them back when you are ready. We offer short and long-term solutions, and our storage facilities are climate controlled so your items stay safe, secure and adequately protected at all times."],
    why: ["24-hour security at our storage facilities.", "Flexible timings and enough manpower to cater to your needs.", "Pickup, storage and return handled by one team.", ONE] },
  { slug: "packing-materials-supply", name: "Packing Materials Supply", short: "A one-stop shop for all your packing material needs.", icon: "tape",
    lead: "Doing a self-move? Not everyone needs a full relocation service, but everyone needs the right materials.",
    body: ["We offer a wide range of readily available packing materials. Not sure what to get? Our staff will help you identify what you need and what you don't, and we can arrange delivery ahead of your move date."],
    list: ["Cardboard boxes in different sizes", "Bubble wraps", "Packing tapes", "Clear stretch film", "Foam wraps", "Packing paper sheets"],
    why: ["Delivery of materials can be arranged before the scheduled move date.", "Quality materials at a good cost.", "Flexible timings and manpower to cater to your needs."] },
  { slug: "handyman-services", name: "Handyman Services", short: "Professionally trained crews for installation, drilling, fixing and more.", icon: "wrench",
    lead: "Who is doing the finishing touches to complete your move?",
    body: ["We provide professionally trained crews with advanced tools for the essential handyman tasks that come with every house move. We can also help plan the best way to approach the fixings and installations."],
    list: ["Furniture assembly", "Mounting of audio-visual & lighting sets", "Wall drilling for frames and decorations", "Curtain fixing", "Minor carpentry repairs", "Repainting"],
    why: ["Manpower to cater to your needs 24 hours a day.", "Advanced tools for an efficient job.", ONE] },
];

export const MATERIALS: { n: string; img: string; d: string }[] = [
  { n: "Carton boxes", img: "/img/Carton-Boxes.jpg", d: "Durable cardboard boxes in different sizes." },
  { n: "Packing tapes", img: "/img/Packing-Tapes.jpg", d: "Strong tape to seal every box." },
  { n: "Transparent stretch film", img: "/img/Transparent-Stretch-Film.jpg", d: "Clear film for bundling and protecting." },
  { n: "Foam roll", img: "/img/Foam-Roll.jpg", d: "Foam wrap for delicate surfaces." },
  { n: "Bubble wraps", img: "/img/Bubble-Wraps.jpg", d: "Cushioning for fragile items." },
  { n: "Wrapping paper", img: "/img/Wrapping-Paper.jpg", d: "Packing paper sheets for dishes and more." },
];

export const STATS = [{ n: 20475, s: "", l: "Happy clients" }, { n: 23520, s: "", l: "Moves done" }, { n: new Date().getFullYear() - 2003, s: "+", l: "Years since 2003" }, { n: 100, s: "%", l: "Results" }];

export const WHY: [string, string, string][] = [
  ["clock", "24-hour accessibility", "We work 24 hours a day, 7 days a week."],
  ["snow", "Climate protection", "Climate-controlled storage for your belongings."],
  ["pin", "Convenient locations", "Based in Jebel Ali, serving moves across the UAE."],
  ["layers", "Flexible services", "From one room to a villa or an entire office."],
  ["award", "Quality service", "Trained crews and the right materials, every move."],
  ["heart", "Friendly customer service", "Most of our work comes from referrals."],
];

export const STEPS: [string, string, string][] = [
  ["tape", "Materials delivered", "Boxes, tape, wraps and film arrive ahead of your move date."],
  ["wrench", "Dismantling", "Beds, wardrobes and larger furniture taken apart carefully."],
  ["box", "Packing", "Everything wrapped and boxed with the right materials."],
  ["layers", "Loading", "Loaded by trained crews so nothing shifts in transit."],
  ["truck", "Moving", "Across Dubai or anywhere in the UAE, on your schedule."],
  ["home", "Unpacking", "Boxes opened and belongings placed where you want them."],
  ["key", "Fixing", "Furniture re-assembled and fittings installed to finish the job."],
];

export const FAQ: [string, string][] = [
  ["Can I buy packing materials without booking a move?", "Yes. If you prefer a self-move, we supply cartons, tapes, stretch film, foam, bubble wrap and packing paper, and can arrange delivery before your move date."],
  ["Do you handle international shipments?", "We pack to international standards (wooden crates, films, foam sheets) and provide loading, unloading, labeling and a packing list. We are well aware of the laws and regulations for shipping and transport."],
  ["Can you store my belongings for a short time?", "Yes. We offer short and long-term storage in climate-controlled facilities with 24-hour security, and deliver your items back when you are ready."],
  ["What about office moves with building rules?", "Commercial buildings have timings and security procedures. We have the experience to work within them, with flexible hours."],
  ["Do you offer help after the move?", "Yes. Our handyman crews assemble furniture, mount AV and lighting, drill for frames, fix curtains, and handle minor carpentry and repainting."],
];

export const MOVES = ["Studio", "1 bedroom", "2 bedroom", "3 bedroom", "Villa", "Office"];
export const ADDONS: [string, string][] = [["Packing", "box"], ["Dismantle & assemble", "wrench"], ["Unpacking", "home"], ["Storage", "snow"], ["Handyman fixing", "key"], ["Packing materials", "tape"]];
