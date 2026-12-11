/**
 * Specialities and diagnostic/treatment services.
 *
 * `confirmed: true` means the doctor supplied the item directly. Items marked
 * `false` fall within general pulmonology practice and should be checked with
 * the doctor before launch. Delete any that are not offered.
 */

export type IconKey =
  | "lungs" | "airway" | "wind" | "moon" | "heart" | "bug" | "scan" | "cig" | "gauge"
  | "scope" | "pleura" | "flask" | "xray" | "bed" | "rehab" | "oxygen" | "dayCare" | "feno";

export type Speciality = {
  slug: string;
  title: string;
  icon: IconKey;
  short: string;
  body: string;
  includes: string[];
  related?: string; // condition slug
  confirmed: boolean;
};

export const specialities: Speciality[] = [
  {
    slug: "interventional-pulmonology",
    title: "Interventional Pulmonology",
    icon: "scope",
    short: "Bronchoscopy and thoracoscopy: 3000+ and 750+ procedures.",
    body: "Minimally invasive procedures that look directly inside the airways and the chest cavity, so a diagnosis can be reached and many problems treated without open surgery.",
    includes: ["Diagnostic & therapeutic bronchoscopy", "Biopsy and airway sampling", "Medical thoracoscopy", "Pleural fluid drainage and evaluation"],
    related: "pleural-effusion",
    confirmed: true,
  },
  {
    slug: "asthma",
    title: "Asthma Management",
    icon: "airway",
    short: "Long-term control and prevention of flare-ups.",
    body: "Confirming the diagnosis with lung function and FeNO testing, then building a plan of preventer and reliever medicines, inhaler technique and trigger control that keeps symptoms quiet.",
    includes: ["Spirometry with reversibility", "FeNO airway inflammation testing", "Inhaler technique review", "Written asthma action plan"],
    related: "asthma",
    confirmed: false,
  },
  {
    slug: "copd",
    title: "COPD Management",
    icon: "lungs",
    short: "Improving breathing and quality of life in chronic lung disease.",
    body: "Staging COPD accurately, optimising inhaled treatment, preventing exacerbations and rebuilding exercise capacity through pulmonary rehabilitation.",
    includes: ["Lung function & DLCO", "Inhaled therapy optimisation", "Pulmonary rehabilitation", "Home oxygen assessment"],
    related: "copd",
    confirmed: false,
  },
  {
    slug: "sleep-medicine",
    title: "Sleep Medicine",
    icon: "moon",
    short: "Diagnosis and treatment of sleep apnoea and snoring.",
    body: "Fellowship-trained care for sleep-related breathing disorders, from the sleep study through to CPAP set-up and follow-up.",
    includes: ["Overnight sleep study", "Obstructive sleep apnoea", "CPAP initiation and titration", "Snoring evaluation"],
    related: "sleep-apnoea",
    confirmed: true,
  },
  {
    slug: "critical-care",
    title: "Critical Care & Respiratory Failure",
    icon: "heart",
    short: "Expert management when breathing needs support.",
    body: "Experience in managing respiratory failure and critically ill patients, including ventilatory support and the transition back to recovery.",
    includes: ["Acute respiratory failure", "Non-invasive ventilation", "ICU consultation", "Post-ICU recovery planning"],
    confirmed: true,
  },
  {
    slug: "infections",
    title: "Pulmonary Infections & TB",
    icon: "bug",
    short: "Pneumonia, tuberculosis and recurrent chest infections.",
    body: "Identifying the organism with the right tests, including bronchoscopic sampling where needed, and treating to completion with careful follow-up.",
    includes: ["Pneumonia", "Pulmonary tuberculosis", "Bronchiectasis", "Non-resolving infections"],
    related: "tuberculosis",
    confirmed: false,
  },
  {
    slug: "ild",
    title: "Interstitial Lung Disease",
    icon: "scan",
    short: "Specialised care for lung fibrosis and rarer conditions.",
    body: "High-resolution CT, DLCO and, where helpful, bronchoscopic sampling to characterise interstitial lung disease and plan long-term treatment.",
    includes: ["HRCT interpretation", "DLCO monitoring", "Bronchoscopic evaluation", "Long-term follow-up"],
    related: "interstitial-lung-disease",
    confirmed: false,
  },
  {
    slug: "lung-function",
    title: "Lung Function Assessment",
    icon: "gauge",
    short: "PFT, FeNO and DLCO, measured in-house.",
    body: "Precise breathing tests that turn symptoms into numbers, to diagnose, grade severity and track how treatment is working.",
    includes: ["Pulmonary function test (PFT)", "Spirometry", "FeNO", "DLCO"],
    confirmed: true,
  },
  {
    slug: "smoking-cessation",
    title: "Smoking Cessation",
    icon: "cig",
    short: "Structured, medical support to stop for good.",
    body: "A non-judgemental programme combining counselling, medicines where appropriate and follow-up, because quitting is the single best thing you can do for your lungs.",
    includes: ["Dependence assessment", "Counselling", "Medication support", "Relapse prevention"],
    confirmed: true,
  },
  {
    slug: "pulmonary-rehab",
    title: "Pulmonary Rehabilitation",
    icon: "rehab",
    short: "Supervised exercise and education to breathe easier.",
    body: "A structured programme of exercise training, breathing techniques and education that helps people with chronic lung disease do more, with less breathlessness.",
    includes: ["Exercise training", "Breathing techniques", "Energy conservation", "Education & self-management"],
    confirmed: true,
  },
];

export type Service = {
  slug: string;
  title: string;
  icon: IconKey;
  group: "Diagnostics" | "Procedures" | "Treatment & Recovery";
  desc: string;
  prep?: string;
};

export const services: Service[] = [
  { slug: "pft", title: "Pulmonary Function Test (PFT)", icon: "gauge", group: "Diagnostics", desc: "Measures how much air the lungs hold and how quickly it moves, including spirometry. The cornerstone test for asthma and COPD.", prep: "Wear loose clothing and avoid a heavy meal just before. You may be asked to pause some inhalers." },
  { slug: "feno", title: "FeNO", icon: "feno", group: "Diagnostics", desc: "A simple breath test measuring nitric oxide, a marker of allergic airway inflammation, which helps diagnose and fine-tune asthma treatment." },
  { slug: "dlco", title: "DLCO", icon: "lungs", group: "Diagnostics", desc: "Measures how well oxygen passes from the lungs into the blood. Important in interstitial lung disease and emphysema." },
  { slug: "sleep-study", title: "Sleep Study", icon: "moon", group: "Diagnostics", desc: "Overnight recording of breathing, oxygen levels and sleep to diagnose sleep apnoea and related disorders." },
  { slug: "lab", title: "Laboratory", icon: "flask", group: "Diagnostics", desc: "In-house investigations for quicker results and fewer trips." },
  { slug: "imaging", title: "X-ray & CT", icon: "xray", group: "Diagnostics", desc: "Chest imaging for accurate diagnosis, reviewed alongside your clinical picture." },
  { slug: "bronchoscopy", title: "Bronchoscopy", icon: "scope", group: "Procedures", desc: "A thin flexible camera passed into the airways to inspect, sample and treat. Performed over 3000 times.", prep: "You will usually be asked not to eat for a few hours beforehand. Detailed instructions are given when the procedure is scheduled." },
  { slug: "thoracoscopy", title: "Thoracoscopy", icon: "pleura", group: "Procedures", desc: "Minimally invasive examination of the pleural space to diagnose and treat fluid around the lung. Performed over 750 times." },
  { slug: "day-care", title: "Day Care", icon: "dayCare", group: "Procedures", desc: "Procedures and treatments with same-day discharge, so you recover at home." },
  { slug: "pulmonary-rehab", title: "Pulmonary Rehabilitation", icon: "rehab", group: "Treatment & Recovery", desc: "Supervised exercise and breathing training to reduce breathlessness and improve stamina." },
  { slug: "smoking-cessation", title: "Smoking Cessation", icon: "cig", group: "Treatment & Recovery", desc: "Counselling and medical support to quit, with structured follow-up." },
  { slug: "oxygen", title: "Oxygen Concentrator", icon: "oxygen", group: "Treatment & Recovery", desc: "Assessment and support for oxygen therapy at home." },
];

export const reasons = [
  { title: "Specialist-led care", desc: "Every consultation is with a fellowship-trained pulmonologist, not handed off.", icon: "lungs" as IconKey },
  { title: "Evidence-based decisions", desc: "Diagnosis grounded in measured lung function, imaging and established guidelines.", icon: "gauge" as IconKey },
  { title: "Diagnostics under one roof", desc: "PFT, FeNO, DLCO, sleep study, lab and imaging, without referrals across town.", icon: "flask" as IconKey },
  { title: "Procedures in-house", desc: "Bronchoscopy, thoracoscopy and day care, performed by the same doctor you consult.", icon: "scope" as IconKey },
  { title: "A plan made for you", desc: "Treatment shaped around your condition, your work and how you live.", icon: "heart" as IconKey },
  { title: "Continuity of care", desc: "The same specialist follows you from first visit to long-term review.", icon: "airway" as IconKey },
];

export const journey = [
  { title: "Book your consultation", desc: "Request a time online, by phone or on WhatsApp. The clinic confirms your slot." },
  { title: "Meet the specialist", desc: "An unhurried, one-to-one consultation about your symptoms and history." },
  { title: "Get evaluated", desc: "Only the tests you need, most of them done on-site the same day." },
  { title: "Begin your treatment plan", desc: "A clear, written plan, with follow-up to make sure it's working." },
];
