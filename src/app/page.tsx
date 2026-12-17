import Preloader from "@/components/Preloader";
import MouseCursor from "@/components/MouseCursor";
import BackToTop from "@/components/BackToTop";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Features from "@/components/Features";
import FeatureProvide from "@/components/FeatureProvide";
import WorkProcess from "@/components/WorkProcess";
import Pricing from "@/components/Pricing";
import Counter from "@/components/Counter";
import WhatWeDo from "@/components/WhatWeDo";
import Technology from "@/components/Technology";
import PreviewScreens from "@/components/PreviewScreens";
import CompanyLeadership from "@/components/CompanyLeadership";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ui/ScrollReveal";

export default function Home() {
  return (
    <>
      <Preloader />
      <MouseCursor />
      <BackToTop />
      <Header />

      <main>
        <Hero />
        <About />
        <Features />
        <FeatureProvide />
        <WorkProcess />
        <Pricing />
        <Counter />
        <WhatWeDo />
        <Technology />
        <PreviewScreens />
        <CompanyLeadership />
        <ContactSection />
      </main>

      <Footer />

      {/* Passive scroll-reveal helper (WOW behavior) */}
      <ScrollReveal />
    </>
  );
}
