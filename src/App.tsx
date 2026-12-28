import React, { useState, useEffect } from 'react';
import Lenis from 'lenis';
import { ThemeProvider } from './context/ThemeContext';
import { BookingProvider } from './context/BookingContext';
import { LanguageProvider } from './context/LanguageContext';
import { LoaderSequence } from './components/LoaderSequence';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { ServicesSection } from './components/ServicesSection';
import { HowWeWork } from './components/HowWeWork';
import { Stylists } from './components/Stylists';
import { PricingMembership } from './components/PricingMembership';
import { ReviewsSection } from './components/ReviewsSection';
import { GallerySection } from './components/GallerySection';
import { FAQSection } from './components/FAQSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { BookingModal } from './components/BookingModal';
import { MobileBookingBar } from './components/MobileBookingBar';
import { ScrollProgressBar } from './components/MotionPrimitives';
import { HighlightsMarquee } from './components/HighlightsMarquee';
import { InstagramStrip } from './components/InstagramStrip';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

const INTRO_SESSION_KEY = 'hs_intro_seen_v1';

export default function App() {
  const [isLoading, setIsLoading] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem(INTRO_SESSION_KEY) !== '1';
    } catch {
      return true;
    }
  });

  const handleLoaderComplete = () => {
    try {
      sessionStorage.setItem(INTRO_SESSION_KEY, '1');
    } catch {
      // Ignore storage errors in restricted contexts
    }
    setIsLoading(false);
  };

  useEffect(() => {
    // Professional smooth scrolling setup (Lenis)
    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      touchMultiplier: 1.6,
      infinite: false,
    });

    // Expose lenis globally for seamless anchor clicks & modal controls
    (window as unknown as { __lenis?: Lenis }).__lenis = lenis;

    let animId: number;
    function raf(time: number) {
      lenis.raf(time);
      animId = requestAnimationFrame(raf);
    }
    animId = requestAnimationFrame(raf);

    const handleReplay = () => setIsLoading(true);
    window.addEventListener('replay-loader-intro', handleReplay);

    return () => {
      cancelAnimationFrame(animId);
      lenis.destroy();
      delete (window as unknown as { __lenis?: Lenis }).__lenis;
      window.removeEventListener('replay-loader-intro', handleReplay);
    };
  }, []);

  return (
    <LanguageProvider>
    <ThemeProvider>
      <BookingProvider>
        {/* Page Load Sequence Animation (Skippable, once per session) */}
        {isLoading && (
          <LoaderSequence onComplete={handleLoaderComplete} />
        )}

        {/* Top Scroll Progress Bar */}
        <ScrollProgressBar />

        <div className="relative min-h-screen bg-[#FAFAFA] text-zinc-900 selection:bg-zinc-900 selection:text-white transition-colors duration-300 overflow-x-hidden">
          {/* Sticky Frosted Glass Navigation Bar */}
          <Navbar />

          {/* Main Website Sections */}
          <main className="relative">
            {/* A. Hero Section */}
            <Hero />

            {/* Infinite Salon Highlights Marquee */}
            <HighlightsMarquee />

            {/* B. About Section */}
            <About />

            {/* Instagram Reels Circular Orbit Showcase */}
            <InstagramStrip />

            {/* C. Services Section */}
            <ServicesSection />

            {/* D. How We Work 4-Step Process */}
            <HowWeWork />

            {/* E. Stylists / Staff */}
            <Stylists />

            {/* F. Pricing & VIP Membership Plans */}
            <PricingMembership />

            {/* H. Reviews & Testimonials */}
            <ReviewsSection />

            {/* I. Gallery & Lightbox */}
            <GallerySection />

            {/* J. FAQ Section */}
            <FAQSection />

            {/* K & L. Contact Us & Map */}
            <ContactSection />
          </main>

          {/* M. Footer */}
          <Footer />

          {/* Interactive Booking Modal (Triggered across all sections) */}
          <BookingModal />

          {/* Desktop Floating WhatsApp Quick-Chat Button */}
          <FloatingWhatsApp />

          {/* Mobile Sticky Booking Bar */}
          <MobileBookingBar />
        </div>
      </BookingProvider>
    </ThemeProvider>
    </LanguageProvider>
  );
}
