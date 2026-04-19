import NavBar from "./components/NavBar";
import HeroSection from "./components/HeroSection";
import TrustBar from "./components/TrustBar";
import ServicesSection from "./components/ServicesSection";
import AboutSection from "./components/AboutSection";
import TestimonialsSection from "./components/TestimonialsSection";
import PhotoGallery from "./components/PhotoGallery";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <NavBar />
      <main id="main-content">
        <HeroSection />
        <TrustBar />
        <ServicesSection />
        <AboutSection />
        <TestimonialsSection />
        <PhotoGallery />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
