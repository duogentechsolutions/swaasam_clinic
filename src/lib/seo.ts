import type { Metadata } from "next";
import { description, site } from "@/content/site";
import { specialities } from "@/content/care";
import { contact } from "@/lib/contact";

export const inCity = site.city ? ` in ${site.city}` : "";

export function pageMeta({ title, description: desc, path }: { title: string; description: string; path: string }): Metadata {
  return {
    title,
    description: desc,
    alternates: { canonical: path },
    openGraph: { title: `${title} | ${site.clinic}`, description: desc, url: path, siteName: site.clinic, type: "website", locale: "en_IN" },
    twitter: { card: "summary_large_image", title: `${title} | ${site.clinic}`, description: desc },
  };
}

/** Physician + MedicalClinic graph. Real contact details only, never placeholders. */
export function clinicSchema() {
  const real = <T,>(f: { value: T; placeholder: boolean } | null) => (f && !f.placeholder ? f.value : undefined);
  const address = real(contact.address);
  const phone = real(contact.phone);
  const physician = {
    "@type": "Physician",
    "@id": `${site.url}/#physician`,
    name: site.doctor.name,
    description,
    url: site.url,
    medicalSpecialty: "Pulmonary",
    hasCredential: ["MD Pulmonology", "DNB Pulmonology", "Fellowship in Interventional Pulmonology", "Fellowship in Sleep Medicine"].map((n) => ({
      "@type": "EducationalOccupationalCredential", name: n,
    })),
    identifier: { "@type": "PropertyValue", name: "Medical registration number", value: site.doctor.registration },
    knowsAbout: specialities.map((s) => s.title),
    ...(site.portrait ? { image: new URL(site.portrait.src, site.url).toString() } : {}),
  };
  const clinic = {
    "@type": "MedicalClinic",
    "@id": `${site.url}/#clinic`,
    name: site.clinic,
    url: site.url,
    medicalSpecialty: "Pulmonary",
    hasMap: site.contact.mapsUrl,
    employee: { "@id": `${site.url}/#physician` },
    availableService: ["PFT", "FeNO", "DLCO", "Sleep study", "Bronchoscopy", "Thoracoscopy", "Pulmonary rehabilitation", "Smoking cessation", "Laboratory", "X-ray & CT", "Day care"].map((n) => ({
      "@type": "MedicalProcedure", name: n,
    })),
    ...(address ? { address: { "@type": "PostalAddress", streetAddress: address, ...(site.city ? { addressLocality: site.city } : {}), addressCountry: "IN" } } : {}),
    ...(phone ? { telephone: `+${phone}` } : {}),
  };
  return { "@context": "https://schema.org", "@graph": [physician, clinic] };
}
