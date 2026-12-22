export const SITE = {
  name: "Altius India Marketing Solutions",
  short: "Altius India",
  tagline: "Aim higher",
  email: "services@altiusindia.co.in",
  phone: "+91 95453 34443",
  tel: "+919545334443",
  address: ["Alka Plaza, 3rd floor", "Next to Savitri Bai Phule High School", "Opp. Ramoshi Gate Police Station", "Bhawani Peth, Pune 411048"],
  map: "https://www.google.com/maps/search/?api=1&query=Alka+Plaza+Bhawani+Peth+Pune+411048",
  old: "http://altiusindia.co.in/",
};

export const NAV: [string, string][] = [
  ["Corporate gifting", "/services/corporate-gifting"],
  ["Hospitality", "/services/hospitality"],
  ["Business opportunities", "/services/business-opportunities"],
  ["About", "/about"],
  ["Contact", "/contact"],
];

export const GIFTS = [
  { n: "Clothing & apparel", img: "/img/p/1.jpg" },
  { n: "Bike & car accessories", img: "/img/p/2.jpg" },
  { n: "Bags", img: "/img/p/3.jpg" },
  { n: "Clocks & watches", img: "/img/p/4.jpg" },
  { n: "Men & women grooming", img: "/img/p/5.jpg" },
  { n: "Innovative products", img: "/img/p/6.jpg" },
  { n: "Electronics & gadgets", img: "/img/p/7.jpg" },
  { n: "Plastics & crockery", img: "/img/p/8.jpg" },
  { n: "Premium gifts", img: "/img/p/9.jpg" },
  { n: "Corporate stationery", img: "/img/p/10.jpg" },
  { n: "Sports, gym & yoga", img: "/img/p/11.jpg" },
];

export const USP = [
  { t: "Ingenious e-store", d: "Our in-house, customised and personalised gifting portal, designed for corporates, with thousands of options across categories.", i: "box" },
  { t: "Customised and on-demand sourcing", d: "Every product in the e-catalogue can be customised. Tell us what you want and we will go to any corner of the world to get it for your employees.", i: "star" },
  { t: "Innovative products", d: "Partnerships with suppliers, manufacturers and importers across India bring ideas that are not easily found in the market.", i: "bolt" },
  { t: "Time-bound, pan-India delivery", d: "Logistics partners deliver to even the most remote parts of the country, at a stipulated time.", i: "truck" },
  { t: "Corporate gifting consulting", d: "Guidance on what to gift, to whom and when, so your team spends less time choosing and more time on the business.", i: "chat" },
  { t: "Value for money", d: "We focus on three things: good, cheap, fast. High quality sourcing at the best price, with timely commitments.", i: "award" },
];

export const SERVICED = [
  ["24 hours hot and cold water", "clock"], ["Television", "eye"], ["Doctor on call", "heart"], ["ATM in the vicinity", "pin"],
  ["Car rental and travel assistance", "car"], ["Free Wi-Fi internet", "globe"], ["A/C rooms", "snow"], ["Generator / UPS back-up", "plug"],
  ["Currency exchange", "route"], ["Choice of breakfast", "sun"], ["In-house food and beverage service", "leaf"],
] as const;

export const KBRANDS = [
  ["Aura Heritage Spa", "aura_heritage_spa"], ["Aura Thai Spa", "aura_thai_spa"], ["Bikram Yoga", "bikram_yoga"], ["Cherry Tree", "cherry_tree"],
  ["F Bar", "f_bar"], ["F Cafe", "f_cafe"], ["F Club", "f_club"], ["F Salon", "f_salon"], ["F Spa", "f_spa"],
  ["Cafe Basilico", "cafe_basilico"], ["Chai Coffi", "chai_coffi"], ["Bipasha Basu Love Yourself", "bipasha_luv_urself"],
  ["Flycam", "flycam"], ["4 Pack Meals", "food_4_fitness"], ["Funville", "funville"], ["Home Care Dog Food", "home_care_dog_food"],
  ["Howra Burger", "howra_burger"], ["IWHS", "iwhs"], ["Kase", "kase"], ["Koyla", "koyla"], ["Libas", "libas"],
  ["The Little Door", "little_door"], ["Mobile Car Spa", "mobile_car_spa"], ["Moh Spa", "moh_spa"], ["My Social Book", "my_social_book"],
  ["Pawan n Pranav", "pawan_n_pranav"], ["Satyug Gold Shop", "satyug_gold_shop"], ["SFL Fitness", "sfl"], ["Turkish Ice Cream", "turkishicecrm"],
];

export const SERVICES = [
  {
    slug: "corporate-gifting", name: "Corporate gifting", short: "Gifts for employees and clients, personalised and delivered pan-India.", img: "/img/p/9.jpg", wide: "/img/s/1.jpg", icon: "box",
    lead: "Corporate gifting is a confluence of art and creativity, and at Altius India we aim to reach the pinnacle of that confluence. We free you from the tedious task of selecting and procuring the right gifts, so you can concentrate on core business matters.",
    points: ["A wide range of gifts for different occasions, categorised systematically", "All gifts personalised and customised as per your requirement", "Outreach to suppliers, manufacturers and importers across India in every category", "Our in-house “Ingenious” e-store, with thousands of options", "On-demand sourcing for products you cannot find"],
  },
  {
    slug: "hospitality", name: "Service apartments", short: "Handpicked apartments in Pune and Goa for business travellers.", img: "/img/b/1.jpg", wide: "/img/s/2.jpg", icon: "sofa",
    lead: "We believe in atithi devo bhava, and extend that extra bit of support to make your stay peaceful and memorable. Every individual guest matters, so services are personalised to individual needs.",
    points: ["Service apartments in prime locations across Pune and Goa", "Every apartment handpicked for facilities, furnishings and a secured vicinity", "Competitive rates: maximum quality in minimum expense", "The warmth of a second home, rather than a cool hotel or guest house"],
  },
  {
    slug: "business-opportunities", name: "Business opportunities", short: "Franchise and investment opportunities as an official channel partner of The K Brands.", img: "/img/s/5.jpg", wide: "/img/s/3.jpg", icon: "building",
    lead: "Looking for business opportunities? ALTIUS INDIA is a proud partner of The K Brands in Pune, which houses some of the top Indian and international brands. As an official channel partner, we invite you to explore the brands.",
    points: ["Franchise and investment opportunities in spa, wellness, fitness, retail, fashion and more", "Brands include FTV, Aura Heritage Spa, SFL Fitness, Bikram Yoga and Cherry Tree", "Ask our team for the brochure"],
  },
];
