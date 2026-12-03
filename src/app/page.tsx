import Hero from "@/components/sections/Hero";
import TrustStrip from "@/components/sections/TrustStrip";
import BeforeAfter from "@/components/sections/BeforeAfter";
import Services from "@/components/sections/Services";
import Process from "@/components/sections/Process";
import Booking from "@/components/sections/Booking";
import Zone from "@/components/sections/Zone";
import Proof from "@/components/sections/Proof";
import Contact from "@/components/sections/Contact";
import Faq from "@/components/sections/Faq";

export default function Home() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <BeforeAfter />
      <Services />
      <Process />
      <Booking />
      <Zone />
      <Proof />
      <Faq />
      <Contact />
    </>
  );
}
