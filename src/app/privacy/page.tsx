import { site } from "@/content/site";
import { pageMeta } from "@/lib/seo";
import { PageHero } from "@/components/layout/PageHero";

export const metadata = pageMeta({ title: "Privacy Notice", description: `How ${site.clinic} handles information you share through this website.`, path: "/privacy" });

export default function Privacy() {
  return (
    <>
      <PageHero crumbs={[{ href: "/privacy", label: "Privacy" }]} title="Privacy notice" lead="How information you share through this website is used." />
      <section className="container-x py-16 md:py-20">
        <div className="prose-care mx-auto max-w-[42rem]">
          <h2>What we collect</h2>
          <p>When you request an appointment, we collect the details you enter: name, phone number, optional email, preferred date and time, consultation type and any reason you choose to share.</p>
          <h2>How it is used</h2>
          <p>These details are used only to contact you about your appointment request. They are not used for marketing and are not sold or shared with third parties for their own purposes.</p>
          <h2>How it is sent</h2>
          <p>This website does not store your information itself. Your request is passed to the clinic through the channel shown when you submit, either a secure form service or WhatsApp, which handle the data under their own privacy terms.</p>
          <h2>Medical information</h2>
          <p>Please share only what is needed to arrange your visit. Detailed medical history is best discussed during your consultation.</p>
          <h2>Your choices</h2>
          <p>You may ask the clinic to update or delete the details you have shared by contacting it directly.</p>
          <p className="!mt-10 rounded-xl bg-sage-50 p-5 text-sm">This notice should be reviewed by the clinic before the website goes live, to reflect its own records practices and applicable law.</p>
        </div>
      </section>
    </>
  );
}
