import SEO from "../components/SEO";
import Hero from "../components/home/Hero";
import ValueSection from "../components/home/ValueSection";
import AboutSection from "../components/home/AboutSection";
import ServicesSection from "../components/home/ServicesSection";
import WhyChooseUs from "../components/home/WhyChooseUs";
import ProcessSection from "../components/home/ProcessSection";
import PortfolioPreview from "../components/home/PortfolioPreview";
import Testimonials from "../components/home/Testimonials";
import FAQ from "../components/home/FAQ";
import ContactSection from "../components/home/ContactSection";

export default function Home() {
  return (
    <>
      <SEO
        path="/"
        description="OwnThink helps small businesses get customers online with Meta Ads, social media management, website design and AI videos. Based in Indore, India."
      />
      <Hero />
      <ValueSection />
      <AboutSection />
      <ServicesSection />
      <WhyChooseUs />
      <ProcessSection />
      <PortfolioPreview />
      <Testimonials />
      <FAQ />
      <ContactSection />
    </>
  );
}