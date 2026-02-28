import React from "react";
import { Frame as Hero, Frame1 as Process, Frame5 as Services, Frame3 as Footer } from "../imports/HighCompleta";
import { Navbar } from "./components/Navbar";
import { Contact } from "./components/Contact";
import { MobileStyles } from "./components/MobileStyles";

export default function App() {
  return (
    <div className="bg-[#100c17] min-h-screen flex flex-col items-center w-full relative overflow-x-hidden">
      <MobileStyles />
      <Navbar />
      {/* Spacer for fixed navbar */}
      <div className="h-[64px] md:h-[90px] w-full shrink-0" />
      <div className="mobile-hero w-full">
        <Hero />
      </div>
      <div id="proceso" className="scroll-mt-16 md:scroll-mt-24 w-full flex justify-center mobile-section mobile-process">
        <Process />
      </div>
      <div id="servicios" className="scroll-mt-16 md:scroll-mt-24 w-full flex justify-center mobile-section mobile-services">
        <Services />
      </div>
      <Contact />
      <div className="mobile-footer w-full">
        <Footer />
      </div>
    </div>
  );
}