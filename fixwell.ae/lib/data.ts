export const SITE = {
  name: "Fixwell Technical Services LLC",
  phone: "+971 55 524 4076", tel: "+971555244076", wa: "https://wa.me/971555244076",
  email: "info@fixwell.ae",
  address: "Office 4203, Aspin Commercial Tower, SZ Road, Dubai",
  address2: "Office #5, Saeed Juma Building, Al Rowdha 2, Ajman",
  map: "https://www.google.com/maps/search/?api=1&query=Aspin+Commercial+Tower+Sheikh+Zayed+Road+Dubai",
  hours: "Monday – Saturday, 8:00 – 18:30",
  since: 2014, rating: "5.0", reviews: 25,
  social: { Facebook: "https://www.facebook.com/fixwell.ae/", Instagram: "https://www.instagram.com/FixWell.ae/", LinkedIn: "https://www.linkedin.com/company/fixwellae/", YouTube: "https://www.youtube.com/channel/UCPDTv-EPEdrg2LPusborLcQ" } as Record<string, string>,
};
export const NAV: [string, string][] = [["Services", "/services"], ["Projects", "/projects"], ["About", "/about"], ["Contact", "/contact"]];

export type Service = { id: string; name: string; ic: string; text: string; subs?: string[]; img?: string };
export const SERVICES: Service[] = [
  { id: "ac", name: "AC maintenance", ic: "snow", text: "Dubai’s heat strains AC units and cuts their efficiency. Keep yours running cool with regular servicing.", subs: ["AC maintenance", "AC installation", "AC duct cleaning"] },
  { id: "painting", name: "Painting", ic: "tape", text: "Top painting services that lift the look of your space, carried out cleanly and on schedule.", subs: ["Villa", "Apartment", "Wall", "Move-out", "Office"], img: "/img/painting.jpg" },
  { id: "electrical", name: "Electrical", ic: "bolt", text: "Electrical wiring and components carry real dangers. Leave repairs to qualified electricians." },
  { id: "water-heater", name: "Water heater", ic: "sun", text: "Heating services that keep your water heater and HVAC working through the winter months." },
  { id: "water-tank", name: "Water tank cleaning", ic: "box", text: "Thorough cleaning that keeps your water storage tanks clean and safe.", img: "/img/tank.jpg" },
  { id: "landscaping", name: "Landscaping", ic: "leaf", text: "Water features, gazebos, pergola design, patio renovation and more, to make your outdoor space beautiful.", img: "/img/landscaping.jpg" },
  { id: "joinery", name: "Joinery", ic: "sofa", text: "Custom carpentry and joinery, plus outdoor furniture and furniture assembly.", img: "/img/outdoor.jpg" },
  { id: "fit-out", name: "Interior fit-out", ic: "building", text: "Interior fit-out for homes and commercial spaces, from layout to finishing touches." },
  { id: "renovation", name: "Home renovation", ic: "home", text: "From a full-house renovation to a single room makeover, delivered with customised, high-quality work.", subs: ["Villa", "Apartment", "Living room", "Kitchen", "Bathroom"], img: "/img/renovation.jpg" },
  { id: "kitchen", name: "Kitchen renovation", ic: "wrench", text: "Efficient, good-looking kitchens, from contemporary designs to warm family transformations, with quality materials.", img: "/img/kitchen.jpg" },
  { id: "bathroom", name: "Bathroom renovation", ic: "layers", text: "Outdated bathrooms upgraded to spa-like ones: new taps, toilets and full plumbing, in current designs.", img: "/img/bathroom.jpg" },
  { id: "annual", name: "Annual maintenance", ic: "calendar", text: "Annual packages designed so that every part of your property stays in prime condition all year." },
];
export const BOOK = ["AC services", "Painting", "Electrical", "Plumbing", "Joinery", "Landscaping", "Water tank cleaning", "Duct cleaning", "Water heater", "Handyman", "Waterproofing", "Renovation", "Other"];
export const PROJECTS = [
  { id: "kitchen", cat: "Kitchen", t: "Kitchen remodel project", img: "/img/kitchen.jpg" },
  { id: "bathroom", cat: "Bathroom", t: "Toilet renovation / transformation", img: "/img/bathroom.jpg" },
  { id: "landscaping", cat: "Landscaping", t: "Landscaping project", img: "/img/landscaping.jpg" },
  { id: "outdoor", cat: "Outdoor", t: "Outdoor furniture project", img: "/img/outdoor.jpg" },
  { id: "painting", cat: "Painting", t: "Painting project", img: "/img/painting.jpg" },
  { id: "tank", cat: "Cleaning", t: "Water tank cleaning", img: "/img/tank.jpg" },
];
export const STEPS = [
  { t: "Choose a service", d: "Pick the service you need and our professional will be at your doorstep." },
  { t: "Request a meeting", d: "Book a consultation for your maintenance or renovation work." },
  { t: "Get a technician", d: "Technicians for all your needs at your doorstep in a single click." },
  { t: "Done right", d: "Quality work with the Done Right Promise, serviced 24/7." },
];
export const WHY = [
  ["award", "Experience and expertise", "A highly skilled team with extensive experience and meticulous results."],
  ["users", "Skilled team", "A professional workforce that completes every project with dedication."],
  ["clock", "Timely completion", "Committed to meeting deadlines so your project is delivered on time."],
  ["check", "Tailored solutions", "Solutions fitted to your specific needs, to the highest industry standards."],
];
export const REVIEWS = [
  { n: "Usama Ramzan", d: "Dec 2022", t: "I hired the Fixwell team to paint my kitchen, hallway and stairway including the walls, ceilings and doorways. From the beginning they were responsive, professional and helpful. On the day they were punctual and brought all the tools, drop-cloths and ladders needed to get the job done. Their prices are super reasonable, they’re very communicative and reliable, and I wouldn’t hesitate in recommending them." },
  { n: "Muhammad Hamza", d: "Dec 2022", t: "I live in Dubai Marina and it’s my second time using these guys. The quality of their work is amazing and they come on time, no let downs whatsoever. Will be using again for my hallway. Thank you Fixwell for the amazing job with the painting." },
  { n: "Sheikh Adnan Ali", d: "Dec 2022", t: "They provided a very detailed quotation with options as to scope, and an indicative time frame. I was happy with both and agreed to use their painting services. The work was carried out as per specification and the team worked hard to complete the job quickly and cleanly." },
];
export const FAQ = [
  ["What type of projects do you do?", "We serve all kinds of home renovation and maintenance projects, including bathroom renovations, kitchen updates, AC repair, carpentry, plumbing, electrical and more."],
  ["How soon can work begin?", "Depending on the size of the project, work usually begins within one to three weeks after the scope of work has been determined."],
  ["What are your payment options?", "You can choose a fixed-price contract or pay on an hourly basis, usually determined by the size and scope of the work."],
  ["Do you provide free consultations and budgeting?", "Your initial consultation is provided free of charge, and a budget range will also be provided."],
  ["Are you licensed and insured?", "Yes. Fixwell is a licensed and insured company in the UAE and follows Dubai Municipality rules and regulations."],
  ["Will I see the same team again?", "In most cases yes. We have a big team of professionals, so some may be on other sites, but you will see familiar faces in your area."],
];
export const TICK = ["AC maintenance", "Painting", "Electrical", "Plumbing", "Joinery", "Landscaping", "Water tank cleaning", "Water heater repair", "Kitchen renovation", "Bathroom renovation", "Annual maintenance", "Handyman"];
