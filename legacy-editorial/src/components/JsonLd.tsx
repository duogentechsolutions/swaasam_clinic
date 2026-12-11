import { site, description } from "@/content/site";

/** schema.org structured data so search engines understand the practice. Only real, configured fields are emitted. */
export default function JsonLd() {
  const { doctor, contact } = site;
  const data = {
    "@context": "https://schema.org",
    "@type": "Physician",
    name: doctor.name,
    description,
    url: site.url,
    medicalSpecialty: "Pulmonary",
    hasCredential: site.credentials.slice(0, 4).map((c) => ({ "@type": "EducationalOccupationalCredential", name: c.title })),
    availableService: [
      ...site.expertise.map((e) => ({ "@type": "MedicalProcedure", name: e.title })),
      ...site.facilities.map((f) => ({ "@type": f.group === "Diagnostics" ? "MedicalTest" : "MedicalTherapy", name: f.name })),
    ],
    worksFor: { "@type": "MedicalClinic", name: site.clinic },
    ...(contact.phone ? { telephone: `+${contact.phone}` } : {}),
    ...(contact.address ? { address: contact.address } : {}),
    ...(site.portrait ? { image: new URL(site.portrait.src, site.url).toString() } : {}),
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
