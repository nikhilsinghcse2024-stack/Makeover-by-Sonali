/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AnnouncementBar } from "./components/AnnouncementBar";
import { BookingModal } from "./components/BookingModal";
import { FloatingActions } from "./components/FloatingActions";
import { Navbar } from "./components/Navbar";
import { BookingModalProvider } from "./hooks/useBookingModal";
import { AcademySection } from "./sections/AcademySection";
import { BeforeAfterSection } from "./sections/BeforeAfterSection";
import { BookingSection } from "./sections/BookingSection";
import { FaqSection } from "./sections/FaqSection";
import { Footer } from "./sections/Footer";
import { HeroSection } from "./sections/HeroSection";
import { InstagramSection } from "./sections/InstagramSection";
import { LocationSection } from "./sections/LocationSection";
import { LookFinderSection } from "./sections/LookFinderSection";
import { PackagesSection } from "./sections/PackagesSection";
import { PortfolioSection } from "./sections/PortfolioSection";
import { ServicesSection } from "./sections/ServicesSection";
import { TeamSection } from "./sections/TeamSection";
import { TestimonialsSection } from "./sections/TestimonialsSection";
import { WhyChooseUsSection } from "./sections/WhyChooseUsSection";

export default function App() {
  return (
    <BookingModalProvider>
      <div className="min-h-screen bg-[#FBF7F2] text-[#2A1A1F]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-[#2A1A1F] focus:px-4 focus:py-2 focus:text-sm focus:text-white"
        >
          Skip to main content
        </a>

        <AnnouncementBar />
        <Navbar />

        <main id="main-content">
          <HeroSection />
          <ServicesSection />
          <PackagesSection />
          <PortfolioSection />
          <BeforeAfterSection />
          <LookFinderSection />
          <TeamSection />
          <AcademySection />
          <WhyChooseUsSection />
          <TestimonialsSection />
          <BookingSection />
          <FaqSection />
          <InstagramSection />
          <LocationSection />
        </main>

        <Footer />
        <FloatingActions />
        <BookingModal />
      </div>
    </BookingModalProvider>
  );
}
