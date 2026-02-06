"use client";

import { useAuthStore } from "../../store/useAuthStore";
import Hero from "../../home/Demo-home";
import DemoServices from "../../services/Demo-one";
import Portfolio from "../../portofolio/demo-portofolio";
import TestimoniPage from "../../testimoni/demo-testi";
import Contact from "../../contact/demo-contact";
import BackgroundWrapper from "../wrapperDarkVeil";
import SectionWrapper from "../SectionWrapper";

export default function DashboardContent() {
    const { user } = useAuthStore();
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

                {!user && <Contact />}
            </main>
        </div>
    );
}
