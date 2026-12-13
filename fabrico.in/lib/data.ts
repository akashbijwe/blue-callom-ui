export const PHONE = "+911206824455";
export const PHONE_FMT = "+91 120-682-4455";
export const WA_NUM = "918189038398";
export const WA = (t: string) => `https://wa.me/${WA_NUM}?text=${encodeURIComponent(t)}`;
export const EMAIL = "contact@fabrico.in";
export const SCHEDULE = "https://pickup-scheduler.quickdrycleaning.com/en/FABRICO/pickup";
export const APP = { ios: "https://apps.apple.com/in/app/id1541387385", android: "https://play.google.com/store/apps/details?id=in.fabrico.knoty" };
export const SOCIAL: Record<string, string> = { Instagram: "https://instagram.com/fabricolaundry", Facebook: "https://facebook.com/fabricolaundry", LinkedIn: "https://linkedin.com/company/fabricolaundry", X: "https://twitter.com/fabricolaundry" };

export const SERVICES = [
  { slug: "wash-fold", name: "Wash & Fold", img: "s-wf", icon: "washer", tag: "Everyday", time: "72 hrs", from: 159, blurb: "Daily wear washed, dried and folded neatly. The easy way to clear the laundry basket.", points: ["Sorted by colour and fabric", "Garment tagging end to end", "Neatly folded and packed"] },
  { slug: "wash-iron", name: "Wash & Iron", img: "s-wi", icon: "iron", tag: "Everyday", time: "72 hrs", from: 0, blurb: "Washed, pressed and ready to wear. Shirts and trousers that look crisp every morning.", points: ["Colour-safe process", "Pressed and hung or folded", "Free pickup above ₹349"] },
  { slug: "dry-cleaning", name: "Dry Cleaning", img: "s-dc", icon: "hanger", tag: "Delicate", time: "72 hrs", from: 70, blurb: "Suits, sarees, lehengas, jackets, blankets and curtains cleaned by trained professionals.", points: ["Weddings and occasion wear", "Gentle on delicate fabrics", "Prevents fading and tearing"] },
  { slug: "premium-laundry", name: "Premium Laundry", img: "s-pl", icon: "bag", tag: "Premium", time: "72 hrs", from: 0, blurb: "Extra care for the clothes you love, with premium handling and finishing.", points: ["Premium detergents", "Careful hand finishing", "Quality and savings assured"] },
  { slug: "steam-press", name: "Steam Press", img: "s-sp", icon: "iron", tag: "Finishing", time: "48 hrs", from: 0, blurb: "Wrinkle-free finish with steam, without the shine marks that a hot iron leaves behind.", points: ["Gentle on fabric", "Sharp creases", "Ready for any occasion"] },
  { slug: "premium-steam-press", name: "Premium Steam Press", img: "s-ps", icon: "hanger", tag: "Finishing", time: "48 hrs", from: 0, blurb: "Steam press on hangers with premium packing, so clothes arrive ready to wear.", points: ["Hanger delivery", "Premium packing", "Perfect for formals"] },
  { slug: "starching", name: "Starching", img: "s-st", icon: "check", tag: "Finishing", time: "72 hrs", from: 0, blurb: "Cotton sarees, shirts and uniforms with the firm, crisp finish they deserve.", points: ["Light to heavy starch", "Even finish", "Ideal for cotton and uniforms"] },
  { slug: "premium-dry-clean", name: "Premium Dry Clean", img: "s-pd", icon: "hanger", tag: "Premium", time: "72 hrs", from: 0, blurb: "Sherwanis, suits, coats and the most delicate fabrics get our most careful treatment.", points: ["Suit, coat and sherwani", "Delicate fabrics", "Premium packing"] },
  { slug: "shoe-cleaning", name: "Shoe Cleaning", img: "", icon: "shoe", tag: "Specialty", time: "72 hrs", from: 250, blurb: "Sneakers, sports and formal shoes cleaned and refreshed, inside and out.", points: ["Deep clean and deodorise", "Safe for most materials", "Delivered to your door"] },
  { slug: "curtains-more", name: "Curtains & Home", img: "", icon: "sofa", tag: "Home", time: "48 hrs", from: 192, blurb: "Bedsheets, curtains, blankets and doormats washed with the same tracked, careful process.", points: ["Bedsheets from ₹192", "Curtains from ₹192", "Blankets and doormats"] },
];
export const HOME_SERVICES = ["wash-fold", "dry-cleaning", "premium-laundry", "steam-press", "shoe-cleaning", "curtains-more"];

export const STATS = [{ n: 350, s: "+", l: "Stores across India" }, { n: 100, s: "+", l: "Cities served" }, { n: 349, s: "", p: "₹", l: "Free pickup above" }, { n: 24, s: "h", l: "Express option" }];
export const STEPS = [
  { t: "Order online", d: "Schedule a pickup on the app, on the website or on WhatsApp. It takes under a minute." },
  { t: "We pick up", d: "A Fabrico executive collects your clothes at the time you choose. Every garment is tagged." },
  { t: "Expert cleaning", d: "Trained professionals clean each garment with a process that prevents colour bleeding, fading and tearing." },
  { t: "Delivered back", d: "Fresh, pressed and packed clothes return to your door in 48 to 72 hours, or 24 hours with Express." },
];
export const ITEMS = [{ n: "Suit", p: 120 }, { n: "Shirt", p: 96 }, { n: "T-Shirt", p: 96 }, { n: "Jeans", p: 100 }, { n: "Dress", p: 144 }, { n: "Shoes", p: 300 }];
export const FROM = [{ n: "Dry Cleaning", p: 70, u: "per piece" }, { n: "Suit", p: 120, u: "per piece" }, { n: "Laundry", p: 159, u: "from" }, { n: "Bedsheets", p: 192, u: "48 hrs" }, { n: "Curtains", p: 192, u: "48 hrs" }, { n: "Shoe Cleaning", p: 250, u: "per pair" }];
export const WHY = [
  { i: "tag", t: "Every garment tagged", d: "Tracked from pickup to delivery so nothing is mixed up." },
  { i: "leaf", t: "Care that protects colour", d: "A process built to prevent colour bleeding, fading and tearing." },
  { i: "bag", t: "Quality and savings assured", d: "Personalised care at honest prices, with up to 20% off your first order." },
  { i: "clock", t: "Express in 24 hours", d: "Need it fast? Choose Express for 24 hour delivery." },
];
export const REVIEWS = [
  { n: "Ketan Agrawal", c: "Customer", q: "Quick pickup, tidy packing and clothes that came back looking fresh." },
  { n: "Rohit Varma", c: "Kochi", q: "A reliable local store with clear updates. Easy to schedule and easy to trust." },
  { n: "Nidhi Kumari Rajput", c: "Customer", q: "Delicate clothes handled with real care. Delivery was on time." },
  { n: "Gaurav Pagare", c: "Customer", q: "Good value for money and a smooth process from start to finish." },
  { n: "Varun Uppal", c: "Customer", q: "Professional team and consistent quality, order after order." },
];
export const FAQS: { c: string; q: string; a: string }[] = [
  { c: "Pickup & delivery", q: "Is pickup and delivery free?", a: "Pickup and delivery are free above ₹349 in serviceable locations. Below that, a small delivery charge applies." },
  { c: "Pickup & delivery", q: "How long does delivery take?", a: "Regular delivery takes 48 to 72 hours at the normal charge. Express delivery takes 24 hours at 50% extra." },
  { c: "Pickup & delivery", q: "How do I schedule a pickup?", a: "Use the Fabrico app, the Schedule button on the website, or message us on WhatsApp. We confirm a convenient time slot." },
  { c: "Pickup & delivery", q: "Can I walk in to a store instead?", a: "Yes. Walk into any of our 350+ stores and drop your clothes directly." },
  { c: "Cleaning & care", q: "How do you keep clothes safe?", a: "Every garment is tagged and sorted by fabric and colour, then cleaned by trained professionals using a process designed to prevent colour bleeding, fading and tearing." },
  { c: "Cleaning & care", q: "Do you clean shoes?", a: "Yes. Our shoe cleaning service refreshes sneakers, sports and formal shoes and starts from ₹250." },
  { c: "Cleaning & care", q: "Can you clean curtains, blankets and doormats?", a: "Yes. Curtains and bedsheets start from ₹192 with 48 hour turnaround. Blankets and doormats are handled too." },
  { c: "Cleaning & care", q: "Do you handle wedding wear and delicate fabrics?", a: "Yes. Lehengas, sarees, sherwanis, suits and jackets are cleaned under our dry clean and premium dry clean services." },
  { c: "Pricing & payment", q: "How are prices decided?", a: "Prices vary by city and garment. The prices shown here are indicative starting rates. Your nearest store confirms the final price." },
  { c: "Pricing & payment", q: "Which payment methods do you accept?", a: "Card, net banking, e-wallet, UPI or cash." },
  { c: "Pricing & payment", q: "Is there an offer for new customers?", a: "Yes. Get up to 20% off your first order." },
  { c: "Franchise", q: "Can I open a Fabrico store?", a: "Yes. Fabrico is expanding towards 1,000 stores and welcomes franchise partners. See the franchise page to get started." },
];
export const CITIES = "Ahmedabad,Aligarh,Anantapur,Aurangabad,Ayodhya,Bahraich,Bareilly,Belagavi,Bengaluru,Bhilwara,Bhopal,Bilaspur,Calicut,Chennai,Chittoor,Coimbatore,Dehradun,Erode,Ernakulam,Gonda,Gorakhpur,Gurgaon,Gwalior,Hosapete,Hubli,Hyderabad,Indore,Jabalpur,Jamshedpur,Jaunpur,Kakinada,Kannur,Kanpur,Karnal,Kochi,Kolhapur,Kolkata,Kottayam,Kozhikode,Kumbakonam,Latur,Lucknow,Madurai,Mohali,Moradabad,Mumbai,Mysuru,Nanded,Nashik,Noida,Palakkad,Prayagraj,Pune,Raipur,Ranchi,Shimla,Siliguri,Surat,Thane,Thiruvananthapuram,Thrissur,Tirunelveli,Tiruppur,Udaipur,Varanasi,Visakhapatnam".split(",");
export const slug = (c: string) => c.toLowerCase().replace(/ /g, "-");
export const FRANCHISE = [
  { i: "store", t: "Proven brand", d: "India's largest laundry and dry cleaning chain with 350+ stores in 100+ cities." },
  { i: "cap", t: "Training and support", d: "Operational training and guidance so your store runs the Fabrico way." },
  { i: "chip", t: "Technology", d: "App-based pickup scheduling and order tracking, built into every store." },
  { i: "growth", t: "Room to grow", d: "A national goal of 1,000 stores, with small-city markets opening fast." },
];
