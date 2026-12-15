export const SITE = {
  name: "Verden Logistics",
  phone1: "+971 43 99 1565", tel1: "+97143991565",
  phone2: "+971 50 294 7010", tel2: "+971502947010",
  email: "connect@verdenlogistics.com", whatsapp: "https://wa.me/971502947010",
  address: "M15, UMM Hurair Building, R421-A Zabeel Road, Karama, Dubai, UAE",
  map: "https://www.google.com/maps/search/?api=1&query=Verden+Logistics+Karama+Dubai",
  blog: "https://verdenlogistics.com/blog/",
  social: { LinkedIn: "https://www.linkedin.com/company/verden-logistics-llc/", Instagram: "https://www.instagram.com/verdenlogistics/", Facebook: "https://www.facebook.com/verdenlogistics" },
};

export const NAV: [string, string][] = [["Services", "/services"], ["Regions", "/regions"], ["About", "/about"], ["Contact", "/contact"]];

export type Service = { slug: string; name: string; short: string; icon: string; img: string; pos?: string; lead: string; body: string[]; points: [string, string][]; };
export const SERVICES: Service[] = [
  { slug: "global-automotive-shipping", name: "Global Automotive Shipping", short: "Buy and ship vehicles worldwide, from one team.", icon: "car", img: "/img/c-port-crane.jpg",
    lead: "Verden Logistics is a one-stop destination for buying and shipping vehicles, from a single car to a whole consignment.",
    body: ["Whether you are an individual, a dealer or a manufacturer, we look after the full journey: sourcing, inspection, documentation, loading, sea or air carriage and delivery.", "Our network of importers, agents and brokers across 130+ countries means your vehicle is handled by people who know the destination's rules, not just the route."],
    points: [["Door-to-door", "Collection in the UAE or abroad, delivery to the final address."], ["Licensed and insured", "Worldwide shipments under licence and with insurance."], ["Buy with confidence", "Access to vehicles on sale and at auction across the UAE, inspected before you commit."]] },
  { slug: "roro-shipping", name: "RoRo Shipping", short: "Roll-on/roll-off for cars, trucks, buses and machinery.", icon: "ship", img: "/img/c-roro.jpg",
    lead: "Easy, efficient and economical bulk shipping of vehicles, without the use of containers.",
    body: ["Roll-on/roll-off suits businesses that move heavy machinery, industrial and agricultural vehicles, buses, trucks and cars. Faster loading and unloading, less handling damage, flexibility and lower packaging costs make it the preferred choice for vehicles in volume.", "Our global network carries vehicles to and from Dubai to the Americas, Europe, Africa and the Gulf, with easier customs clearance and door-to-door service."],
    points: [["No container needed", "Vehicles drive on and drive off."], ["Built for bulk", "Cars, trucks, buses, industrial and agricultural machinery."], ["Timely deliveries", "A skilled team on every consignment."]] },
  { slug: "sea-import-export", name: "Sea Import & Export", short: "FCL and LCL by container ship, bulk carrier or tanker.", icon: "anchor", img: "/img/c-gantry.jpg",
    lead: "Making international trade easy with cost-effective, reliable sea freight.",
    body: ["We use container ships, bulk carriers and tankers, chosen for your cargo type, distance and urgency. For smaller consignments our LCL service combines shipments into a single container to lower your cost without losing efficiency.", "For larger consignments, FCL gives you a container to yourself: it is sealed at origin and is not opened for anyone else on the way."],
    points: [["LCL", "Share a container, pay for the space you use."], ["FCL", "Exclusive use of a container for larger cargo."], ["Strategic partners", "Middle East, the Americas, Europe and the UK."]] },
  { slug: "air-import-export", name: "Air Import & Export", short: "The fastest way to move goods across borders.", icon: "plane", img: "/img/c-plane.jpg",
    lead: "Swift and secure global goods transportation through air import and export.",
    body: ["We book cargo on the major carriers, including Emirates, Etihad, Gulf Air, Singapore Airlines, Thai Airways, Lufthansa, KLM, Air France, DHL and more, matching the route to your cargo and deadline.", "From spare parts, batteries and hardware to food items, telecom equipment and vehicles, we cover customs clearance, insurance and door-to-door delivery so time-sensitive shipments arrive in prime condition."],
    points: [["Major carriers", "Competitive rates through established airline relationships."], ["Time-critical", "Expedited options based on cargo, distance and urgency."], ["Door-to-door", "Customs, insurance and final delivery handled."]] },
  { slug: "freight-forwarding", name: "Freight Forwarding", short: "Air, sea and land, coordinated end to end.", icon: "route", img: "/img/c-yard.jpg",
    lead: "A preferred name in freight forwarding in Dubai: we coordinate and optimise the movement of your cargo.",
    body: ["We work with shippers to find the best solution for your requirements, across air, sea and land, and take care of customs clearance and documentation for international shipments.", "Our team handles the complexities of customs laws, paperwork and shipping so that forwarding stays simple on your side."],
    points: [["Rate negotiation", "We negotiate with carriers on your behalf."], ["Space booking", "Secured space on carriers, vessels and aircraft."], ["Documentation", "Bills of lading and import/export declarations."], ["Warehousing & distribution", "Storage until ready, then efficient on-time delivery."]] },
  { slug: "special-vehicle-operations", name: "Special Vehicle Operations", short: "White-glove handling for high-value and unusual vehicles.", icon: "star", img: "/img/c-lambo.jpg", pos: "80% 50%",
    lead: "A special service catering to your love of special vehicles.",
    body: ["We share your love for special and high-performance vehicles. Our SVO team provides extremely careful handling for cars, commercial vehicles, bikes, boats and even aircraft.", "We are known for proper securing techniques and the foresight to address challenges before they arise, and we have access to specialised equipment that is not commonly available to our competitors."],
    points: [["Expertise", "The skills to handle your vehicle with care."], ["Specialised equipment", "Advanced equipment for safe transport."], ["Peace of mind", "Loaded and unloaded safely, delivered in pristine condition."]] },
  { slug: "project-cargo", name: "Project Cargo", short: "Heavy, oversized and complex consignments.", icon: "crane", img: "/img/c-cargo.jpg",
    lead: "Complex large cargo movement made easy.",
    body: ["When your consignment exceeds standard weight and size limits, we plan and execute its transport with the knowledge to anticipate obstacles and changes along the way.", "Access to specialised equipment sets us apart, and it is why we are a favourite with clients in oil and gas, construction and infrastructure: transparent, reliable service and on-time delivery."],
    points: [["Oversize & heavy", "Beyond standard weight and size limits."], ["Specialised equipment", "Backed by an expert team."], ["Industry trust", "Oil and gas, construction, infrastructure."]] },
  { slug: "value-added-services", name: "Value Added Services", short: "Customs, RTA paperwork, recovery and vehicle inspection.", icon: "doc", img: "/img/c-worker.jpg", pos: "70% 20%",
    lead: "The details around the shipment, handled for you.",
    body: ["Customs procedures can be tricky. Our team keeps up with the latest regulations to handle documentation and clearance, ensure compliance and minimise delays.", "Around the move itself we also support RTA documentation, vehicle recovery and transport, and pre-purchase inspection and buying."],
    points: [["Customs clearance & documentation", "Paperwork, compliance and fewer delays."], ["RTA documentation", "Permits, licences and paperwork applied for without error."], ["Recovery & transport", "A single vehicle or an entire fleet, with tracking."], ["Inspection & buying", "Condition, quality and authenticity checked, with a detailed report."]] },
];

export const STATS = [{ n: 130, s: "+", l: "Countries shipped to" }, { n: 1000, s: "+", l: "Happy customers" }, { n: 5000, s: "+", l: "Vehicles shipped" }];

export const TICK = ["Global automotive shipping", "RoRo", "Sea freight FCL / LCL", "Air freight", "Freight forwarding", "Special vehicle operations", "Project cargo", "Customs clearance", "RTA documentation", "Vehicle inspection & buying", "Recovery & transport"];

export type Region = { id: string; name: string; to: [number, number]; img: string; title: string; copy: string };
export const HUB: [number, number] = [807, 378];
export const REGIONS: Region[] = [
  { id: "usa", name: "USA", to: [300, 292], img: "/img/usa-to-dubai-image-new.png", title: "Car shipping from USA to Dubai", copy: "Get your vehicles shipped from the USA to Dubai through our trusted network." },
  { id: "europe", name: "Europe", to: [752, 288], img: "/img/to-and-from-europe-image-new.png", title: "Car shipping to and from Europe", copy: "We ship vehicles to and from various European countries through our extensive dealer network." },
  { id: "africa", name: "Africa", to: [690, 430], img: "/img/dubai-to-africa-image-new.png", title: "Car shipping from Dubai to Africa", copy: "Africa is a huge and promising market for new and used cars. Get your vehicles shipped from Jebel Ali to Africa." },
  { id: "asia", name: "Asia", to: [1000, 360], img: "/img/dubai-to-asia-image-new.png", title: "Car shipping from Dubai to Asia", copy: "Asia offers huge scope for new and used cars. We ship from Jebel Ali to Asia through our wide network." },
  { id: "south-america", name: "South America", to: [392, 510], img: "/img/dubai-to-south-america-image-new.png", title: "Car shipping from Dubai to South America", copy: "Vehicles from Dubai to South American destinations through our network of agents and brokers." },
  { id: "australia", name: "Australia", to: [1135, 575], img: "/img/dubai-to-australia-image-new.png", title: "Car shipping from Dubai to Australia", copy: "Ship vehicles from Jebel Ali to Australia with licensed and insured carriage." },
];

export const STEPS = [
  { t: "Inspect & buy", d: "Our inspectors check the condition, quality and authenticity of a vehicle and give you a detailed report before you commit." },
  { t: "Documents & permits", d: "Customs documentation and RTA paperwork are prepared and filed correctly, in line with local regulations." },
  { t: "Collection & recovery", d: "A single vehicle or a whole fleet is collected by skilled drivers, with tracking." },
  { t: "Loading & carriage", d: "RoRo, container or air: loaded with proper securing techniques and the right specialised equipment." },
  { t: "Customs & arrival", d: "Clearance at destination handled by our customs coordinators and clearing agents." },
  { t: "Delivery & updates", d: "Door-to-door delivery, with you kept informed at every step." },
];
export const STEP_IMGS = ["/img/special-vehicle-3.png", "/img/c-yard.jpg", "/img/c-lambo.jpg", "/img/c-roro.jpg", "/img/c-gantry.jpg", "/img/special-vehicle-1.png"];

export const VEHICLES = [
  { img: "/img/special-vehicle-1.png", t: "Bentley", s: "Luxury SUV" },
  { img: "/img/special-vehicle-2.png", t: "Mercedes-Benz", s: "Executive estate" },
  { img: "/img/special-vehicle-3.png", t: "Porsche", s: "Performance saloon" },
  { img: "/img/special-vehicle-4.png", t: "Rolls-Royce", s: "Ultra-luxury" },
  { img: "/img/special-vehicle-5.png", t: "BMW", s: "High performance" },
];

export const REVIEWS = [
  { n: "Spyros Tryfonas", t: "Used Verden Logistics for the clearance of a car I imported in Dubai. The whole process was flawless, and the staff super professional. They kept me updated about the shipment at every step and were flawless during every step after arrival. I would definitely choose to work with them again." },
  { n: "Mika", t: "Highly recommended! I am very satisfied with the transportation of my car from Germany to Dubai. The service was at all times polite and professional. I received my car in Dubai exactly like I gave it to Verden Logistics in Germany. So I am very happy with this company and can recommend it to everyone." },
];

export const BLOGS = [
  "Commercial Vehicle Shipping from Dubai: What Fleet Operators and Dealers Need to Know",
  "How to Ship a Car from Dubai to Europe",
  "What Documents Are Required to Export a Car from Dubai?",
  "How to Ship a Car from Dubai: Advice from the Experts",
  "Customs Clearance in Dubai for Commercial Cargo: What Should Importers and Exporters Prepare?",
  "How To Choose The Best Car Shipping Company In Dubai",
];

export const VALUES: [string, string][] = [["Responsible", "Every component of our business is a responsibility towards our customers."], ["Professional", "A seasoned team of experts who deliver with efficiency, every time."], ["Committed", "Our decisions underline our focus and commitment to each assignment."], ["Innovative", "We keep learning and adapting new ideas and processes to serve you better."]];
