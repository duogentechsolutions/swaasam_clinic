import { LungArt } from "@/components/art/LungArt";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="relative isolate overflow-hidden bg-navy text-white">
      <div className="hairline-grid absolute inset-0 -z-10" />
      <div className="container-x grid min-h-[70vh] items-center gap-10 py-20 md:grid-cols-2">
        <div>
          <p className="eyebrow !text-teal-200">Error 404</p>
          <h1 className="mt-4 text-5xl font-extrabold !text-white">Take a deep breath.</h1>
          <p className="mt-5 max-w-md text-lg text-white/70">The page you were looking for isn&apos;t here. It may have moved, or the link may be mistyped.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/" variant="light" arrow>Back to home</Button>
            <Button href="/book" variant="outlineLight">Book an appointment</Button>
          </div>
        </div>
        <LungArt id="nf" className="mx-auto hidden h-96 md:block" />
      </div>
    </section>
  );
}
