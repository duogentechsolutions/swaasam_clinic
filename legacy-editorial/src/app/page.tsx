import Experience from "@/components/Experience";
import Loader from "@/components/Loader";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Statement from "@/components/Statement";
import Portrait from "@/components/Portrait";
import Numbers from "@/components/Numbers";
import Credentials from "@/components/Credentials";
import Expertise from "@/components/Expertise";
import Facilities from "@/components/Facilities";
import Journey from "@/components/Journey";
import { Footer, Quote, Visit } from "@/components/Closing";
import JsonLd from "@/components/JsonLd";

export default function Home() {
  return (
    <>
      <JsonLd />
      <Loader />
      <a className="skip" href="#main">Skip to content</a>
      <Nav />
      <main id="main">
        <Hero />
        <Statement />
        <Portrait />
        <Numbers />
        <Credentials />
        <Expertise />
        <Facilities />
        <Journey />
        <Quote />
        <Visit />
      </main>
      <Footer />
      <Experience />
    </>
  );
}
