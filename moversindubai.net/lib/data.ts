export const BIZ = {
  name: "Movers in Dubai",
  phone: "+971 52 849 4721",
  tel: "+971528494721",
  phone2: "+971 55 324 6643",
  tel2: "+971553246643",
  wa: "971528494721",
  email: "contactmoversindubai@gmail.com",
  address: "Rose 10 Residence, Al Barsha South Fourth, Jumeirah Village Circle (JVC), Dubai, UAE",
  hours: "Open 24 hours, 7 days a week, including weekends and public holidays",
  site: "https://moversindubai.net/",
  social: [
    { n: "Facebook", u: "https://www.facebook.com/officialmoversindubai" },
    { n: "Instagram", u: "https://www.instagram.com/_moversindubai_" },
    { n: "TikTok", u: "https://www.tiktok.com/@movers_indubai" },
    { n: "Pinterest", u: "https://www.pinterest.com/movers_indubai/" },
    { n: "X", u: "https://x.com/Movers_inDubai" },
  ],
};

export const waLink = (msg = "Hi Movers in Dubai, I need a moving quote in Dubai") =>
  `https://wa.me/${BIZ.wa}?text=${encodeURIComponent(msg)}`;

export type Service = {
  slug: string; title: string; short: string; img: string; icon: string; tag: string;
  intro: string; points: string[];
};

export const SERVICES: Service[] = [
  { slug: "house-moving", title: "House Moving", tag: "Home", icon: "home", img: "house", short: "Careful packing, safe loading, secure transport and precise unloading across Dubai.",
    intro: "Moving your home should feel exciting, not exhausting. Our home movers manage every step: careful packing, safe loading, secure transportation and precise unloading. Whether you are moving across the street or across the emirates, the aim is a damage-free, smooth move.",
    points: ["Packing with proper materials", "Dismantling beds and wardrobes", "Loading, transport and unloading", "Reassembly and placement in the right rooms", "Help arranging building permits"] },
  { slug: "apartment-moving", title: "Apartment Moving", tag: "Home", icon: "building", img: "apartment", short: "High-rise specialists: tight corridors, lifts, stairs and small parking areas.",
    intro: "Moving from a high-rise? Our crews manoeuvre tight corridors, lifts, stairs and small parking areas safely and efficiently, with service lift bookings and move permits sorted before move day.",
    points: ["Service elevator booking", "Move-in and move-out permit support", "Floor and door-frame protection", "Trolleys, sliders and lifting straps", "Same-day slots subject to crew availability"] },
  { slug: "villa-moving", title: "Villa Moving", tag: "Home", icon: "home", img: "villa", short: "Large trucks (up to 7 tons), quality packing and trained handlers for valuables.",
    intro: "Relocating a villa is a mission. We offer large trucks (up to 7 tons), quality packing materials and trained handlers who look after your valuables, garden furniture and storage rooms alike.",
    points: ["Trucks up to 7 tons", "Detailed move timeline for larger homes", "Careful handling of valuables", "Garden furniture and storage rooms", "Crew sized to the job"] },
  { slug: "office-relocation", title: "Office Relocation", tag: "Business", icon: "building", img: "office", short: "Planned scheduling, workstation setup and minimal business downtime.",
    intro: "Business relocations are about timing. Our office movers plan the transition around your schedule so you stay in operation, and handle the labour including packing IT equipment and restoring workstations at the new office.",
    points: ["Out-of-hours moves available", "Workstations dismantled and reassembled", "Filing cabinets and meeting room furniture", "Cable management and labelling", "Minimal downtime"] },
  { slug: "it-equipment-moving", title: "IT Equipment Moving", tag: "Business", icon: "db", img: "it", short: "Servers, desktops, cables and sensitive electronics, packed anti-static.",
    intro: "Your tech is your business, and we move it like pros. Our team is trained in handling servers, desktops, cables and sensitive electronics.",
    points: ["Anti-static and shock-resistant packing", "Secure transport for servers and devices", "Labelling for quick reconnection", "Experience with office network relocations"] },
  { slug: "commercial-warehouse-moving", title: "Commercial and Warehouse", tag: "Business", icon: "layers", img: "commercial", short: "Large-scale relocations with full logistics coordination and safety-first handling.",
    intro: "Big space, big responsibility. Our commercial and warehouse movers specialise in large-scale relocations with full logistics coordination and safety-first handling.",
    points: ["Heavy-duty equipment and shelving transport", "Palletised packing for warehouse inventory", "Forklift and crane access if required", "Trained crew for secure item handling"] },
  { slug: "hotel-furniture-installation", title: "Hotel Furniture Installation", tag: "Business", icon: "key", img: "hotel", short: "FF&E delivery, setup and placement for hotels, lobbies, lounges and restaurants.",
    intro: "Opening or renovating a hotel? Our FF&E installation team handles hotel furniture delivery, setup and placement with attention to design and detail.",
    points: ["Bulk delivery and installation of room furniture", "Lobby, lounge and restaurant area setup", "On-site coordination with hotel managers and designers", "Post-installation inspection and clean-up"] },
  { slug: "staff-accommodation-moving", title: "Staff Accommodation Moving", tag: "Business", icon: "users", img: "staff", short: "From a small team to an entire workforce, fully coordinated.",
    intro: "Whether you are relocating a small team or an entire workforce, our staff accommodation movers deliver fast, reliable and fully coordinated moves with minimal disruption to your operations.",
    points: ["Coordinated multi-room moves", "Fast turnaround", "Minimal disruption to operations"] },
  { slug: "furniture-moving", title: "Furniture Moving", tag: "Specialist", icon: "sofa", img: "furniture", short: "Scratch-free handling with the right tools and techniques.",
    intro: "Whether it is a vast wardrobe or a high-quality armchair, our furniture movers make relocating valuable items stress-free, with the correct instruments and methods to avoid scratches, dents and damage.",
    points: ["Stretch-wrapped and blanketed for transit", "Strapped inside the truck to prevent shifting", "Heavy furniture is never dragged", "Single-item moves welcome"] },
  { slug: "furniture-installation", title: "Furniture Installation", tag: "Specialist", icon: "wrench", img: "installation", short: "Total assembly, wall mounting and clean-up for homes, offices and hotels.",
    intro: "From delivery to installation, we handle it all: seamless setups for offices, homes, hotels and commercial spaces.",
    points: ["Total assembly and setup of all furniture", "TV, picture frame, shelf and artwork wall mounting", "Debris removal and clean-up after installation", "Timings planned to cause the least interference"] },
  { slug: "billiards-snooker-moving", title: "Billiards and Snooker Tables", tag: "Specialist", icon: "star", img: "billiards", short: "Disassembly of frame, felt and slate, with precision levelling.",
    intro: "We understand the structure and sensitivity of snooker and billiards tables. Our specialists ensure damage-free transport and perfect reinstallation.",
    points: ["Disassembly of frame, felt and slate", "Heavy-duty packing for each component", "Re-carpeting and felt installation if required", "Precision levelling for optimal play"] },
  { slug: "piano-moving", title: "Piano Moving", tag: "Specialist", icon: "flag", img: "piano", short: "Upright, baby grand and grand pianos, with padding, straps and custom crating.",
    intro: "Pianos need more than muscle; they need technique. We handle every instrument with the care and precision it deserves.",
    points: ["Upright, baby grand and grand piano moving", "Soft padding, straps and custom crating", "Staircase and lift navigation expertise", "Climate-protected transport when needed"] },
  { slug: "fine-arts-moving", title: "Fine Arts Moving", tag: "Specialist", icon: "eye", img: "fine-arts", short: "Paintings, sculpture and collectables, crated and tracked.",
    intro: "Your artwork is invaluable, and we handle it as such: paintings, sculpture, antiques and collectables.",
    points: ["Museum-quality packing and crating", "Climate-controlled preservation vehicles", "GPS-tracked transit for security", "White-glove handling from start to finish"] },
  { slug: "fragile-item-moving", title: "Fragile Item Moving", tag: "Specialist", icon: "shield", img: "fragile", short: "Glassware, art and electronics get extra precautions at every stage.",
    intro: "Glassware, art, electronics: some things cannot be replaced. Fragile items are wrapped individually in bubble protection and carried in padded sections of the truck, never stacked under heavier pieces.",
    points: ["Individual bubble wrapping", "Separate padded truck sections", "Glass panels, mirrors and antiques", "Never stacked under heavier pieces"] },
  { slug: "packing-services", title: "Professional Packing", tag: "Add-on", icon: "box", img: "packing", short: "Full packing, partial packing, or DIY supplies delivered to your door.",
    intro: "Great moves start with excellent packing. We use bubble wrap, packing peanuts, stretch film and reinforced boxes to protect every item, big or small.",
    points: ["Full packing", "Partial packing", "DIY supplies delivered to your door", "Free packing materials with every booking"] },
  { slug: "loading-unloading", title: "Loading and Unloading", tag: "Add-on", icon: "truck", img: "loading", short: "Safe handling of goods, so the heavy lifting is not on you.",
    intro: "Heavy lifting? That is up to us. Our crews know the safe handling of goods and how to avoid damage or exhaustion.",
    points: ["Trolleys, sliders and lifting straps", "Floors and door frames covered", "Heavy furniture never dragged"] },
  { slug: "warehousing-storage", title: "Warehousing and Storage", tag: "Add-on", icon: "layers", img: "storage", short: "Short and long-term storage with CCTV monitoring and barcode tracking.",
    intro: "Need a secure space during your move? Flexible, monitored storage for personal or business items.",
    points: ["Short-term and long-term storage", "24/7 CCTV-monitored, climate-controlled units", "Barcode-based inventory tracking", "Pickup and delivery to and from storage"] },
];

export const AREAS = ["Dubai Marina", "Jumeirah Village Circle", "Al Barsha", "Mirdif", "Palm Jumeirah", "Business Bay", "Downtown Dubai", "JLT", "Arabian Ranches", "Dubai Silicon Oasis", "International City", "Discovery Gardens", "Dubai Hills", "Deira", "Bur Dubai", "Karama", "Dubai South", "Damac Hills 2", "Al Quoz", "The Springs"];

export const WHY = [
  { t: "Insured handling of fragile items", d: "Every move includes basic item protection. Fragile items, glass panels and antiques are wrapped separately with bubble protection and moving blankets before loading.", i: "shield" },
  { t: "Family-owned crew", d: "Not a large, faceless company. Decisions are made quickly and issues are resolved on the spot, by people who care about the outcome.", i: "users" },
  { t: "Urgent support 24/7", d: "Plans changed suddenly? We handle urgent moves across Dubai and do our best to arrange a fast schedule.", i: "clock" },
  { t: "GPS-tracked trucks", d: "Ask for a live location update at any point during your move. No guessing where your items are.", i: "route" },
  { t: "Licensed company", d: "We hold valid licences for moving services in Dubai. Team members are resident visa holders. Trade licence available on request.", i: "doc" },
  { t: "In-house crew only", d: "Uniformed, trained for Dubai housing types, the same experienced crew on every move. No freelancers.", i: "award" },
];

export const PROCESS = [
  { t: "Send your move details", d: "Tell us your current location, new location, move type and preferred date on WhatsApp. Send photos of large items if needed. We respond within the hour." },
  { t: "Get a fixed quote", d: "A clear quote based on your actual move details. No vague ranges, no rates that change on move day. What we quote is what you pay." },
  { t: "We arrange building permissions", d: "If your building needs a permit, elevator booking or parking approval, we handle it so you do not chase building managers or security." },
  { t: "Packing, loading and move day", d: "Our crew arrives at the agreed time to pack, dismantle, wrap, load, transport, unload, reassemble and place items. You sign off when satisfied." },
];

export const CASES = [
  { t: "Marina tower: done in 5 hours", d: "A family needed a fully furnished two-bedroom apartment moved. The tower required a 24-hour service elevator booking and a strict 9 am to 5 pm window. We arranged the slot, packed in the morning and had the new apartment set up, furniture reassembled, by 2 pm.", k: "Apartment" },
  { t: "Urgent villa move in Mirdif", d: "A client had 36 hours' notice after the landlord pushed the handover forward. A crew of six and two trucks completed the full villa move, garden furniture and storage room included, the same day they called.", k: "Villa" },
  { t: "Office relocation in Business Bay", d: "A real estate agency moved to a new floor in the same building. We worked Friday evening: workstations, filing cabinets and meeting room furniture were dismantled, moved and reassembled before Sunday morning.", k: "Office" },
];

export const FAQ = [
  { q: "Can you move fragile furniture safely?", a: "Yes. Fragile items, including glass panels, mirrors, artwork and antiques, are wrapped individually in bubble protection and transported in padded sections of the truck. Fragile items are never stacked under heavier pieces." },
  { q: "How do I get a moving quote?", a: "WhatsApp us your current location, new location, move date and a rough list of what needs moving. Photos of large or unusual items help. We send back a fixed quote, usually within one hour." },
  { q: "How long does moving take in Dubai?", a: "Studio apartments take three to four hours. One-bedroom apartments take four to six hours. Two-bedroom apartments take six to nine hours. Villas and offices are quoted with a specific estimated duration based on site details." },
  { q: "Do you handle building permits for moves in Dubai?", a: "Yes. If your building requires a move-in or move-out permit, security deposit or service elevator booking, we arrange this before move day. Just confirm the building name and management contact." },
  { q: "Do Marina towers require special permission for moving?", a: "Yes. Most towers in Dubai Marina require a formal move-in or move-out permit from building management. Some also require a service elevator booking at least 24 hours in advance, and a security deposit is sometimes held. We help arrange all of this before move day." },
];

export const TIPS = [
  { t: "Book mid-week", d: "Tuesday to Thursday moves are cheaper than weekends." },
  { t: "Avoid month-end", d: "The last week of any month is peak moving time. Prices and waiting times go up." },
  { t: "Declutter first", d: "The less you move, the less you pay. Donate or sell items before your move date." },
  { t: "Book early", d: "Same-day and next-day moves cost more. Give three to five days notice for the best rate." },
  { t: "Bundle packing and moving", d: "Booking packing and transport together costs less than booking them separately." },
];

/* Ranges published on moversindubai.net/pricing ("real market ranges, not guaranteed quotes") */
export const MOVE_TYPES = [
  { id: "studio", label: "Studio apartment", range: "AED 300 to 500", incl: "Loading, transport, unloading", time: "3 to 4 hours", crew: "Typical duration" },
  { id: "1br", label: "1 bedroom apartment", range: "AED 700 to 1,200", incl: "Packing, dismantling, transport", time: "4 to 6 hours", crew: "Typical duration" },
  { id: "2br", label: "2 bedroom apartment", range: "AED 1,200 to 2,000", incl: "Full packing and reassembly", time: "6 to 9 hours", crew: "Typical duration" },
  { id: "villa", label: "Villa move", range: "Custom quote", incl: "Multiple movers and trucks", time: "Quoted per site", crew: "Detailed timeline" },
  { id: "office", label: "Office relocation", range: "Custom quote", incl: "Packing and coordinated transport", time: "Quoted per site", crew: "Often out of hours" },
  { id: "furn", label: "Furniture only", range: "AED 250+", incl: "Single item transport", time: "Quoted per move", crew: "Single-item moves" },
];

export const KIT = [
  "Bubble wrap for glass, mirrors, electronics and fragile items",
  "Moving blankets for sofas, mattresses and large furniture",
  "Stretch wrap to keep drawers and cabinets closed",
  "Trolleys and lifting straps for heavy, bulky furniture",
  "Tools for dismantling and reassembly",
  "Floor and door-frame protection",
];
