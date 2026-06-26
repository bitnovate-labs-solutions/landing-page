import { Header } from "@/components/landing/Header";
import { Footer } from "@/components/landing/Footer";
import { Hero } from "@/components/landing/sections/Hero";
import { ProductShowcase } from "@/components/landing/sections/ProductShowcase";
import { Gallery } from "@/components/landing/sections/Gallery";
import { LogoCloud } from "@/components/landing/sections/LogoCloud";
import { Features } from "@/components/landing/sections/Features";
import { HowItWorks } from "@/components/landing/sections/HowItWorks";
import { Testimonials } from "@/components/landing/sections/Testimonials";
import { Pricing } from "@/components/landing/sections/Pricing";
import { FAQ } from "@/components/landing/sections/FAQ";
import { WaitlistCTA } from "@/components/landing/sections/WaitlistCTA";
import { SectionDivider } from "@/components/ui/SectionDivider";

export function LandingPage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <SectionDivider />
        <LogoCloud />
        <SectionDivider />
        <ProductShowcase />
        <Gallery />
        <SectionDivider />
        <Features />
        <SectionDivider />
        <HowItWorks />
        <SectionDivider />
        <Testimonials />
        <SectionDivider />
        <Pricing />
        <SectionDivider />
        <FAQ />
        <WaitlistCTA />
      </main>
      <Footer />
    </>
  );
}
