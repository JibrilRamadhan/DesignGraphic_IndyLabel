"use client";

import Hero from "../app/home/Demo-home";
import DemoServices from "../app/services/Demo-one";
import Portfolio from "./portofolio/demo-portofolio";
import Contact from "../app/contact/demo-contact";
import BackgroundWrapper from "../app/component/wrapperDarkVeil";
import SectionWrapper from "../app/component/SectionWrapper";
import TestimoniPage from "../app/testimoni/demo-testi";

export default function Home() {
  return (
    <div className="no-scrollbar relative min-h-screen overflow-hidden bg-black" style={{ position: "relative" }}>
      {/* Background */}
      <BackgroundWrapper />

      {/* Page content */}
      <main className="relative z-10">
        <SectionWrapper>
          <Hero />
        </SectionWrapper>

        <SectionWrapper>
          <DemoServices />
        </SectionWrapper>

        <Portfolio />

        <TestimoniPage />


        <Contact />
      </main>
    </div>
  );
}
