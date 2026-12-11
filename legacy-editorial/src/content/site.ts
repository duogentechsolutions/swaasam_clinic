/**
 * All clinic content lives here. Edit this file to update the website.
 *
 * Fields left empty ("" / null / []) are hidden on the site rather than shown
 * as placeholders, so nothing fake ever goes live.
 */

export type Facility = { name: string; desc: string; group: "Diagnostics" | "Treatment" | "Recovery" };

export const site = {
  /** Production URL, used for SEO tags, sitemap and social previews. */
  url: "https://swaasam.example",

  clinic: "Swaasam Chest Clinic",
  short: "Swaasam",
  tagline: "Interventional Pulmonology",

  doctor: {
    name: "Dr. C. Siddhuraj",
    qualifications: "MD, DNB (Pulmonology)",
    title: "Interventional Pulmonologist",
    registration: "83049",
    years: 16,
  },

  contact: {
    /** Digits with country code, e.g. "919876543210". Empty = hidden. */
    phone: "",
    /** How the number is displayed, e.g. "+91 98765 43210". */
    phoneDisplay: "",
    /** Full street address. Empty = hidden. */
    address: "",
    /** e.g. [{ days: "Mon – Sat", time: "9:00 am – 1:00 pm" }]. Empty = hidden. */
    hours: [] as { days: string; time: string }[],
    mapsUrl: "https://share.google/iwFTdsrHZ7Xy8xYKQ",
  },

  /**
   * Portrait of the doctor. Put the file in /public (e.g. /public/doctor.jpg)
   * and set { src: "/doctor.jpg", width, height }. null = portrait section hidden.
   */
  portrait: null as null | { src: string; width: number; height: number; alt: string },

  stats: [
    { value: 16, suffix: "+", label: "Years in pulmonology" },
    { value: 3000, suffix: "+", label: "Bronchoscopies, still counting" },
    { value: 750, suffix: "+", label: "Thoracoscopies performed" },
    { value: 2, suffix: "", label: "Fellowships completed" },
  ],

  credentials: [
    { title: "MD, Pulmonology", desc: "Postgraduate specialisation in respiratory medicine." },
    { title: "DNB, Pulmonology", desc: "Diplomate of National Board in respiratory diseases." },
    { title: "Fellowship, Interventional Pulmonology", desc: "Advanced bronchoscopic and pleural procedures." },
    { title: "Fellowship, Sleep Medicine", desc: "Sleep-related breathing disorders." },
    { title: "Registration No. 83049", desc: "Registered medical practitioner." },
  ],

  expertise: [
    {
      key: "bronchoscopy",
      title: "Bronchoscopy",
      tag: "3000+ procedures",
      desc: "Diagnostic and therapeutic bronchoscopy to examine the airways, take biopsies and clear obstructions, refined across more than three thousand procedures.",
    },
    {
      key: "thoracoscopy",
      title: "Thoracoscopy",
      tag: "750+ procedures",
      desc: "Minimally invasive evaluation and treatment of the pleura, including effusions, across more than seven hundred and fifty procedures.",
    },
    {
      key: "critical",
      title: "Critical Care",
      tag: "ICU",
      desc: "Expert management of respiratory failure and critically ill patients who need ventilatory support.",
    },
    {
      key: "sleep",
      title: "Sleep Medicine",
      tag: "Fellowship",
      desc: "Fellowship-trained evaluation of snoring, sleep apnoea and other sleep-related breathing disorders.",
    },
    {
      key: "general",
      title: "Lung Specialist",
      tag: "General & interventional",
      desc: "Comprehensive general and interventional pulmonology for chronic and acute lung conditions, under one roof.",
    },
  ] as const,

  facilities: [
    { name: "PFT", desc: "Pulmonary function testing to measure how well the lungs work.", group: "Diagnostics" },
    { name: "FeNO", desc: "Exhaled nitric oxide test for airway inflammation and asthma.", group: "Diagnostics" },
    { name: "DLCO", desc: "Diffusion capacity: how well oxygen passes into the blood.", group: "Diagnostics" },
    { name: "Sleep Test", desc: "Sleep studies for sleep apnoea and related disorders.", group: "Diagnostics" },
    { name: "Laboratory", desc: "In-house investigations for quicker diagnosis.", group: "Diagnostics" },
    { name: "X-ray & CT", desc: "Chest imaging for accurate diagnosis.", group: "Diagnostics" },
    { name: "Day Care", desc: "Procedures and treatment with same-day discharge.", group: "Treatment" },
    { name: "Pulmonary Rehab", desc: "Guided exercise and breathing programmes to rebuild strength.", group: "Recovery" },
    { name: "Smoking Cessation", desc: "Structured support and counselling to quit for good.", group: "Recovery" },
    { name: "Oxygen Concentrator", desc: "Oxygen concentrator support for home oxygen needs.", group: "Recovery" },
  ] as Facility[],

  journey: [
    { title: "Consult", desc: "A detailed conversation about symptoms, history and risk factors." },
    { title: "Diagnose", desc: "PFT, FeNO, DLCO, sleep studies, lab and imaging, all in-clinic." },
    { title: "Treat", desc: "Medical care or procedures such as bronchoscopy and thoracoscopy, with day-care options." },
    { title: "Recover", desc: "Pulmonary rehab, smoking cessation and home oxygen guidance." },
  ],
};

export const description = `${site.doctor.name}, ${site.doctor.qualifications}: interventional pulmonologist with ${site.doctor.years}+ years of experience, 3000+ bronchoscopies and 750+ thoracoscopies. Sleep medicine, critical care, PFT, FeNO, DLCO and pulmonary rehab at ${site.clinic}.`;
