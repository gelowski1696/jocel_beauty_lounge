import Navigation from "@/components/layout/Navigation";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/sections/HeroSection";
import MarqueeBanner from "@/components/sections/MarqueeBanner";
import AboutSection from "@/components/sections/AboutSection";
import ServicesSection from "@/components/sections/ServicesSection";
import ParallaxQuote from "@/components/sections/ParallaxQuote";
import GallerySection from "@/components/sections/GallerySection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import ContactSection from "@/components/sections/ContactSection";
import BookingModal from "@/components/sections/BookingModal";
import { BookingProvider } from "@/context/BookingContext";

export default function Home() {
  return (
    <BookingProvider>
      <main>
        <Navigation />
        <HeroSection />
        <MarqueeBanner />
        <AboutSection />
        <ServicesSection />
        <ParallaxQuote />
        <GallerySection />
        <TestimonialsSection />
        <ContactSection />
        <Footer />
      </main>
      <BookingModal />
    </BookingProvider>
  );
}
