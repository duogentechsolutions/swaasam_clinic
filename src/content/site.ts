/**
 * Clinic-wide settings. Edit this file to update the website.
 *
 * Contact fields left empty ("" or []) are filled from `placeholders` while you
 * run `npm run dev`, marked with a "Placeholder" tag, so you can see the
 * layout. A production build (`npm run build`) never shows placeholders: empty
 * fields are hidden, so no fake number or address can go live.
 */

export const site = {
  /**
   * Production URL, used for canonical links, sitemap and social previews.
   * Set NEXT_PUBLIC_SITE_URL (e.g. https://swaasamclinic.in) once you have a
   * custom domain; on Vercel it otherwise falls back to the project's
   * production domain.
   */
  url:
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "https://swaasam.example"),

  clinic: "Swaasam Chest Clinic",
  short: "Swaasam",
  descriptor: "Pulmonology & Respiratory Care",

  /** City for local SEO ("Pulmonologist in <city>"). Empty = omitted. */
  city: "Salem",

  doctor: {
    name: "Dr. C. Siddhuraj",
    firstName: "Dr. Siddhuraj",
    qualifications: "MD, DNB (Pulmonology)",
    designation: "Consultant Interventional Pulmonologist",
    registration: "83049",
    years: 16,
  },

  contact: {
    /** Digits with country code, no "+" or spaces, e.g. "919876543210". */
    phone: "919042293068",
    /** How the number is shown, e.g. "+91 98765 43210". */
    phoneDisplay: "+91 90422 93068",
    /** WhatsApp number, digits with country code. Often the same as phone. */
    whatsapp: "",
    email: "",
    /** Full street address, one line. */
    address: "417, Trichy Main Road, Gugai, Salem, Tamil Nadu 636006",
    /** e.g. [{ days: "Mon – Sat", time: "9:00 am – 1:00 pm" }] */
    hours: [{ days: "Monday – Saturday", time: "3:00 pm – 8:00 pm" }] as { days: string; time: string }[],
    /** Google Maps link for "Get directions". */
    mapsUrl: "https://share.google/iwFTdsrHZ7Xy8xYKQ",
    /** Text Google Maps should search to embed the map, e.g. "Swaasam Chest Clinic, <street>, <city>". Empty = no embed. */
    mapEmbedQuery: "Swaasam chest clinic, Dr. C. Siddhuraj, D, 417, Trichy Main Rd, Salem, Tamil Nadu 636006",
  },

  /** Shown only in development, never in a production build. */
  placeholders: {
    phone: "910000000000",
    phoneDisplay: "+91 00000 00000",
    whatsapp: "910000000000",
    email: "appointments@your-clinic.in",
    address: "Clinic street address, Area, City – PIN code",
    hours: [
      { days: "Monday – Saturday", time: "Add consulting hours" },
      { days: "Sunday", time: "Add hours or “Closed”" },
    ],
  },

  /**
   * Where appointment requests go. This site is frontend-only, so use a form
   * service that accepts a JSON POST (Formspree, Getform, Basin, a Google Apps
   * Script…). Empty = requests are handed to WhatsApp instead, if a WhatsApp
   * number is set.
   */
  booking: {
    endpoint: "",
  },

  /**
   * Doctor's portrait. Put the photo in /public (e.g. /public/doctor.jpg) and set
   * { src: "/doctor.jpg", width: 1200, height: 1500 }. null = the site uses its
   * anatomical artwork instead, and never a stock photo.
   */
  portrait: { src: "/doctor.jpg", width: 1067, height: 1280 } as null | { src: string; width: number; height: number },

  /** Clinic photos in /public/clinic. The first is shown largest; the layout fits five. */
  gallery: [
    { src: "/clinic/reception.jpg", alt: "Reception and waiting room at Swaasam Chest Clinic", caption: "Reception" },
    { src: "/clinic/waiting-area.jpg", alt: "Front desk and seating in the waiting area", caption: "Waiting area" },
    { src: "/clinic/entrance.jpg", alt: "Reception seen through the glass front of the clinic", caption: "Entrance" },
    { src: "/clinic/signboard.jpg", alt: "Illuminated Swaasam Chest Clinic signboard above the entrance", caption: "Clinic front" },
    { src: "/clinic/street-sign.jpg", alt: "Tamil Swaasam Chest Clinic sign on Trichy Main Road", caption: "Sign on Trichy Main Road" },
  ],

  /** Link to the clinic's Google reviews, used when there are no testimonials. */
  reviewsUrl: "https://share.google/iwFTdsrHZ7Xy8xYKQ",
} as const;

export const doctor = site.doctor;

export const stats = [
  { value: "16+", label: "Years in pulmonology" },
  { value: "3000+", label: "Bronchoscopies performed" },
  { value: "750+", label: "Thoracoscopies performed" },
  { value: "2", label: "Specialist fellowships" },
];

export const qualifications = [
  { title: "MD, Pulmonology", detail: "Postgraduate degree in respiratory medicine" },
  { title: "DNB, Pulmonology", detail: "Diplomate of National Board, respiratory diseases" },
  { title: "Fellowship in Interventional Pulmonology", detail: "Advanced bronchoscopic and pleural procedures" },
  { title: "Fellowship in Sleep Medicine", detail: "Sleep-related breathing disorders" },
];

/**
 * Credentials not yet supplied. Add them here and they appear on the About
 * page; leave empty and the block is hidden.
 */
export const profileExtras = {
  education: [] as { degree: string; institution: string; year?: string }[],
  affiliations: [] as string[],
  memberships: [] as string[],
  achievements: [] as string[],
};

export const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/specialities", label: "Specialities" },
  { href: "/conditions", label: "Conditions" },
  { href: "/resources", label: "Resources" },
  { href: "/contact", label: "Contact" },
];

export const description = `${site.doctor.name}, ${site.doctor.qualifications}, is an interventional pulmonologist with ${site.doctor.years} years of experience in bronchoscopy, thoracoscopy, sleep medicine and critical care. ${site.clinic} offers PFT, FeNO, DLCO, sleep studies, pulmonary rehabilitation and day care under one roof.`;

/**
 * Patient testimonials. Add only real ones that the patient has given written
 * consent to publish. Empty = the site links to Google reviews instead.
 */
export const testimonials: { quote: string; name: string; context?: string }[] = [];
