export const EMAIL = "info@mysmartcharts.com";
export const ADDRESS = ["SMARTCharts, Inc.", "308 S. Jefferson St. #110", "Chicago, IL 60661"];
export const NSF_URL = "https://www.nsf.gov/awardsearch/showAward?AWD_ID=2415539";
export const MAIL = (subject: string, body = "") => `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

export const GOALS = [
  { id: "core", name: "Strength core", color: "#67c7c1", series: [12, 20, 27, 33, 41, 48] },
  { id: "pain", name: "Pain control", color: "#df5066", series: [18, 24, 35, 42, 55, 63] },
  { id: "flex", name: "Flexibility", color: "#faa61b", series: [8, 14, 19, 26, 31, 38] },
];

export const FEATURES = [
  { i: "chart", t: "Patient Overview", d: "At-a-glance progress rings for therapy status and discharge-readiness goals.", c: "#67c7c1" },
  { i: "activity", t: "Therapy Progression", d: "AI-powered, longitudinal tracking of rehabilitation progress, session after session.", c: "#df5066" },
  { i: "doc", t: "Automated Insights", d: "Therapy summaries embedded into the EHR, with no extra steps for your team.", c: "#faa61b" },
];

export const BENEFITS = [
  { img: "/img/talking.png", t: "Streamline communications", d: "Align physicians, therapists and case managers around discharge planning." },
  { img: "/img/time.png", t: "Reduce length of stay", d: "Reach the next level of care and payer approvals sooner." },
  { img: "/img/pex.png", t: "Boost patient experience", d: "Satisfaction and compliance improve with faster, evidence-driven decisions." },
  { img: "/img/cost.png", t: "Increase efficiency", d: "Fewer denials, avoidable days and peer-to-peer reviews." },
];

export const ROLES = [
  { k: "Physicians", d: "See readiness at a glance and make discharge calls with data you can defend, without reading pages of notes.", pts: ["One real-time view", "Defendable recommendations"] },
  { k: "Therapists", d: "Your notes become clear visuals of progress, so your work is understood and counted in the decision.", pts: ["Progress that is easy to show", "Notes turned into insight"] },
  { k: "Case managers", d: "Coordinate the next level of care and payer approvals with the same picture the clinical team sees.", pts: ["Fewer avoidable days", "Smoother communication"] },
];

export const STATS = [
  { v: 50, s: "%", l: "faster note interpretation" },
  { v: 56, s: "%", l: "increase in physician confidence" },
  { v: 100, s: "%", l: "usefulness rating by physicians" },
];

export const STEPS = [
  { t: "Therapy notes live in the EHR", d: "Rehab data is the top predictor of discharge location, but it sits buried in long notes." },
  { t: "SMARTCharts turns them into visuals", d: "AI-powered summaries and progress rings, embedded where your team already works." },
  { t: "Teams decide with confidence", d: "One page, from admission to discharge, to support faster, more defendable decisions." },
];

export const COMMITMENTS = [
  { i: "shield", t: "Security & compliance", d: "HIPAA, SOC 2 and data-protection standards, tracked continuously." },
  { i: "lock", t: "Data privacy", d: "PHI and PII protected under federal and state law. SMARTCharts does not sell personal or healthcare data." },
  { i: "activity", t: "Service availability", d: "Monitoring and redundancy to keep the platform available when care teams need it." },
  { i: "eye", t: "Transparency", d: "Clear communication about data handling, subprocessors and incident notices." },
  { i: "heart", t: "Responsible AI", d: "Data used only for healthcare and operational purposes, ethically and responsibly." },
];

export const SAFEGUARDS = ["PHI encrypted in transit and at rest", "Role-based access with multi-factor authentication", "Business Associate Agreements", "Monitoring, testing and staff training", "Hosted on Microsoft Azure, data stored mainly in the US", "Annual review by a Privacy & Compliance Officer"];

export const BAND = ["HIPAA", "SOC 2", "NSF award", "PHI encrypted in transit and at rest", "Role-based access with MFA", "Business Associate Agreements", "Embedded in your EHR", "Hosted on Microsoft Azure", "One page, admission to discharge"];
