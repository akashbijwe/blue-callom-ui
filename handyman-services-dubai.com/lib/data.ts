export const SITE = {
  name: "Handyman Services Dubai",
  short: "HMSD",
  phone: "052 908 3474",
  tel: "+971529083474",
  wa: "971529083474",
  hours: "24/7, every day",
  area: "Apartments, villas and offices across Dubai",
  old: "https://handyman-services-dubai.com/",
};

export const NAV: [string, string][] = [
  ["Services", "/services"],
  ["Pricing", "/pricing"],
  ["About", "/about"],
  ["Contact", "/contact"],
];

export type Svc = {
  slug: string; name: string; icon: string; img?: string; short: string; body: string[]; subs: string[]; tag: string;
};

export const SERVICES: Svc[] = [
  {
    slug: "drilling-wall-mounting", name: "Drilling & Wall Mounting", icon: "wrench", img: "/img/h-services.jpg", tag: "Gypsum and concrete walls",
    short: "Clean, secure fixing for bathroom and kitchen accessories, gym gear, decor, mirrors, frames, clocks and bike racks.",
    body: [
      "For clean, secure fixing on gypsum and concrete walls, this service covers drilling and hanging for everyday items like bathroom accessories, kitchen accessories, gym equipment and decor. Correct anchors and fixing methods matter, especially for heavier items, so everything stays solid and aligned over time.",
      "Wall clocks, picture frames, mirrors and bike racks look simple, but they need proper measuring, levelling and the right fixings for the wall type. The focus is straight alignment, safe load-bearing support for heavier items, and a tidy finish with minimal wall damage.",
    ],
    subs: ["Bathroom accessories", "Kitchen accessories", "Gym equipment", "Decor items", "Picture frames", "Wall clocks", "Mirrors", "Bike racks"],
  },
  {
    slug: "tv-mounting", name: "TV Installation & Mounting", icon: "box", img: "/img/tools.png", tag: "Wall, ceiling and gypsum",
    short: "Level, secure and at the right viewing height: fixed, foldable and motorised brackets, ceiling and gypsum wall mounts.",
    body: [
      "TV installation should be secure, level and positioned at the right height for comfortable viewing. This covers standard TV mounting plus specialised setups like ceiling TV mounting and gypsum wall TV mounting, with the right reinforcement and bracket selection for your wall type and TV size.",
      "Options include fixed TV bracket installation, foldable brackets for tilt and swivel, and motorised brackets for premium movement. Moving or repainting? Removing and reinstalling a TV is also available, as well as movable TV stand installation for non-wall setups.",
    ],
    subs: ["Wall TV mounting", "Ceiling TV mounting", "Gypsum wall TV mounting", "Removing and reinstalling TV", "TV bracket installation", "Foldable bracket installation", "Motorised bracket installation", "Movable TV stand installation"],
  },
  {
    slug: "curtains-blinds", name: "Curtains & Blinds", icon: "layers", tag: "Rods, rails and smart motors",
    short: "Accurate measuring, solid brackets and straight, smooth-gliding curtains, blinds and motorised tracks.",
    body: [
      "Curtain installation is smoother when measurements are accurate and wall fixing is solid. This covers neat alignment, correct bracket spacing and secure drilling so curtains sit straight and glide properly after installation.",
      "Curtain rods, curtain rails, blinds and smart motorised curtains are all available, along with curtain bracket repair, curtain hooks installation, and curtain removal and reinstallation after moving or repainting.",
    ],
    subs: ["Blinds installation", "Curtain installation", "Curtain rail installation", "Curtain rods installation", "Motorised curtain installation", "Curtain bracket repair", "Curtain hooks installation", "Curtain removal and reinstallation"],
  },
  {
    slug: "shelves-storage", name: "Shelves, Cabinets & Storage", icon: "home", tag: "Kitchens, wardrobes, closets",
    short: "Floating, corner and book shelves, wardrobes, closets, racks and cabinets fixed level and stable.",
    body: [
      "Storage upgrades are one of the most common small-job requests because they instantly improve daily life. This service covers accurate measuring, clean levelling and secure fixing so shelves and cabinets look straight and feel stable.",
      "It includes shelf installation in all styles (floating, wall, corner, book shelves, and shelving for wardrobes and closets), plus cabinet installation for kitchens, bathrooms and offices. Wardrobe, closet and storage rack installation are also available for a finished, organised setup.",
    ],
    subs: ["Shelf installation", "Floating shelves", "Corner shelves", "Book shelves", "Wall shelves", "Kids room shelves", "Laundry room shelves", "Closet shelving", "Wardrobe installation", "Closet installation", "Storage racks", "Kitchen cabinets", "Bathroom cabinets", "Office cabinets", "Custom cabinets"],
  },
  {
    slug: "furniture", name: "Furniture Assembly & Repair", icon: "sofa", img: "/img/tools.png", tag: "IKEA, Danube, Home Centre and more",
    short: "Flat-pack and premium assembly, plus repair, polishing and restoration of wooden furniture and upholstery.",
    body: [
      "Furniture assembly is faster and sturdier when everything is aligned properly and tightened to spec, especially for beds, wardrobes, cabinets and office furniture. This covers flat-pack and premium furniture with neat finishing so doors, drawers and hinges work smoothly.",
      "Furniture repair is also available for loose joints, broken parts and worn finishes, including wooden furniture restoration (scratch and dent repair, furniture painting, wood polishing) and upholstery repair for seating and fabric issues.",
    ],
    subs: ["Bed assembly", "Sofa assembly", "Wardrobe assembly", "Cabinet assembly", "TV cabinet assembly", "Office furniture assembly", "Luxury furniture assembly", "Amazon and Noon pieces", "Danube Home", "Pan Emirates", "Home Centre", "IKEA", "JYSK", "Wood polishing", "Scratch and dent repair", "Sofa, chair and table repair", "Upholstery repair"],
  },
  {
    slug: "cable-management", name: "Cable Management", icon: "plug", tag: "TV, desk, theatre and office",
    short: "Hide TV cables, organise home theatre connections, tidy desks and route power and data in offices.",
    body: [
      "Cable management makes your space look cleaner and keeps wires safer and easier to maintain. This covers hiding TV cables for wall-mounted screens, organising home theatre connections, and tidying desk setups with clips, channels and cable organisers.",
      "For offices it also includes conference room and workstation cable routing so power and data lines stay neat, accessible and out of the way.",
    ],
    subs: ["TV cable hiding", "Desk cable management", "Office cable management", "Home theatre cable concealment", "Gaming setup cable management", "Conference room cable organising", "Cable organizer installation", "Custom cable cleanup"],
  },
  {
    slug: "carpentry", name: "Carpentry", icon: "tape", img: "/img/carpentry-services.jpg", tag: "Made to measure",
    short: "Custom wardrobes and cabinets, parquet and wooden flooring, wall panelling, pergolas and gazebos.",
    body: [
      "Skilled carpenters for woodwork fixes and made-to-measure pieces, from custom wardrobes and wooden cabinets to wall panelling, parquet and wooden flooring, and outdoor pergolas and gazebos.",
      "Pricing varies with material and labour involved, so send a photo and rough measurements on WhatsApp for a quote.",
    ],
    subs: ["Custom wardrobe making", "Custom wooden cabinets", "Parquet flooring", "Wooden flooring", "Wall paneling", "Wooden pergola", "Wooden gazebo"],
  },
  {
    slug: "doors", name: "Door Services", icon: "key", tag: "Including emergency lock-outs",
    short: "Lost-key unlocking, stuck doors, smart locks, handles, hinges, frames and new door installation.",
    body: [
      "From a door that will not open or close to a lost key, the team handles emergency door services, lock and handle replacement, hinge and frame repair, and smart door lock installation.",
      "New doors are covered too: wooden, glass, sliding and automatic door installation.",
    ],
    subs: ["Door unlocking (lost key)", "Door stuck repair", "Smart door lock installation", "Door handle repair and replacement", "Door lock replacement", "Door hinge repair", "Door frame repair", "Wooden door installation", "Glass door installation", "Sliding door installation", "Automatic door installation"],
  },
  {
    slug: "partitions", name: "Partition Making", icon: "building", img: "/img/gypsum-partition-making.jpg", tag: "Homes and offices",
    short: "Gypsum, wooden, glass, foldable, movable and temporary partitions to divide a space.",
    body: [
      "Divide a room, create a private office corner or open a space up again. Partition work covers gypsum, wooden and glass partitions, plus foldable, movable and temporary options.",
    ],
    subs: ["Gypsum partition", "Wooden partition", "Glass partition", "Foldable partitions", "Movable partitions", "Temporary partitions"],
  },
  {
    slug: "painting", name: "Painting & Wallpaper", icon: "layers", img: "/img/painting-service.jpg", tag: "Walls, doors and furniture",
    short: "Wall painting for apartments and villas, door and frame painting, furniture painting and wallpaper fixing.",
    body: [
      "Wall painting for apartments and villas, door and door-frame painting, furniture painting and wood polishing, plus professional wallpaper installation.",
    ],
    subs: ["Wall painting", "Door painting", "Door frame painting", "Furniture painting", "Wood polishing", "Wallpaper installation"],
  },
  {
    slug: "plumbing", name: "Plumbing", icon: "snow", img: "/img/plumbing-services.jpg", tag: "Repairs, installs, emergencies",
    short: "Leaks, low water pressure, toilets, showers, heaters, pumps and tanks, plus washing machine and dishwasher installs.",
    body: [
      "Plumbing repair and installation for kitchens, bathrooms, water heaters, pumps and tanks, including emergency help for burst pipes and active leaks.",
    ],
    subs: ["Water leak repair", "Low water pressure", "Burst pipe repair", "Kitchen sink repair and installation", "Toilet repair and installation", "Shower repair", "Bathtub repair and installation", "Shattaf and bidet sprayer repair", "Water heater repair and installation", "Solar water heater services", "Water pump repair", "Water tank repair and cleaning", "Washing machine installation", "Dishwasher installation"],
  },
  {
    slug: "drain-cleaning", name: "Drain Cleaning", icon: "route", img: "/img/clogged-drain-clean.jpg", tag: "Homes and restaurants",
    short: "Kitchen, bathroom, toilet and floor drains, hydro jetting, sewer lines, storm drains and grease traps.",
    body: [
      "Blocked or slow drains cleared for homes and commercial kitchens, with emergency unclogging, hydro jetting, sewer line cleaning and repair, storm drain cleaning and grease trap cleaning.",
    ],
    subs: ["Emergency drain unclogging", "Kitchen drain unclogging", "Bathroom drain unclogging", "Toilet drain unclogging", "Floor drain unclogging", "Hydro jetting", "Sewer line cleaning", "Sewer line repair", "Storm drain cleaning", "Grease trap cleaning", "Restaurant drain cleaning", "Drain pipe repair and replacement"],
  },
  {
    slug: "electrical", name: "Electrical", icon: "bolt", img: "/img/electrical-services.jpg", tag: "Repair, install, emergency",
    short: "Sockets, switches and wiring fixes, fan, doorbell and smoke detector installs, EV chargers and cooker hookups.",
    body: [
      "Electrical repair and installation, with an emergency electrician available around the clock for sudden failures.",
    ],
    subs: ["Electrical repair", "Emergency electrician", "Doorbell installation", "EV charger installation", "Ceiling fan installation", "Exhaust fan installation", "Smoke detector installation", "Oven, hob and cooker installation", "Light fixture and socket repairs"],
  },
  {
    slug: "ac-services", name: "AC Services", icon: "sun", img: "/img/chiller-ac-services.jpg", tag: "Repair and cleaning",
    short: "AC repair, servicing, filter and duct cleaning.",
    body: [
      "AC repair services and AC filter and duct cleaning to keep cooling steady through the Dubai summer.",
    ],
    subs: ["AC repair", "AC servicing", "AC filter cleaning", "AC duct cleaning"],
  },
];

export const STATS = [
  { to: 89354, label: "Handyman hours" },
  { to: 53746, label: "Happy clients" },
  { to: 12356, label: "Projects" },
  { to: 893, label: "Handymen" },
];

export const STEPS = [
  { t: "Send a photo or short video", d: "Share the job on WhatsApp together with your Dubai location, and we will understand exactly what you need." },
  { t: "Get a quick quote", d: "You receive a quick handyman quote and can confirm the time slot that suits you." },
  { t: "We arrive prepared", d: "The handyman arrives with the right tools and fixing materials to complete the work neatly and safely." },
  { t: "Pay after completion", d: "Once the job is done we clean up the area and you pay after completion." },
];

export const AREAS = ["Discovery Garden", "Al Barsha", "Palm Jumeirah", "Al Furjan"];

export const WHY = [
  ["Clear pricing before the visit", "You know the price before anyone arrives. Popular jobs such as TV mounting, curtain rods or shelves can be quoted fixed in advance."],
  ["Right tools, right fixings", "Technicians arrive with the tools and fixing materials the job needs, matched to your wall type."],
  ["Clean, tidy finishing", "Straight, level, secure, and the area cleaned up when the job is done."],
  ["WhatsApp booking, 24/7", "Share the issue and your location by WhatsApp or phone, any hour, and get fast guidance and a booking."],
];

export const waLink = (text: string) => `https://wa.me/${SITE.wa}?text=${encodeURIComponent(text)}`;
