/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import WhyChooseUs from './components/WhyChooseUs';
import Process from './components/Process';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ConsultationModal from './components/ConsultationModal';

export default function App() {
  const [isConsultationOpen, setIsConsultationOpen] = useState(false);
  const [preselectedServiceId, setPreselectedServiceId] = useState<string | undefined>(undefined);
  const [showBackToTop, setShowBackToTop] = useState(false);

  // Scroll Progress Hook
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 600);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleOpenConsultation = (serviceId?: string) => {
    setPreselectedServiceId(serviceId);
    setIsConsultationOpen(true);
  };

  const handleCloseConsultation = () => {
    setIsConsultationOpen(false);
    setPreselectedServiceId(undefined);
  };

  return (
    <div className="bg-luxury-beige min-h-screen selection:bg-gold-accent/30 selection:text-white" id="main-app-container">
      {/* Scroll Progress Bar (Top of Screen) */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-gold-accent via-amber-300 to-gold-accent z-50 origin-left"
        style={{ scaleX }}
        id="scroll-progress-indicator"
      />

      {/* Header (with sticky behavior) */}
      <Header onOpenConsultation={() => handleOpenConsultation()} />

      {/* Primary Layout Sections */}
      <main id="primary-content-wrapper">
        {/* 1. Hero */}
        <Hero onOpenConsultation={() => handleOpenConsultation()} />

        {/* 2. About */}
        <About />

        {/* 3. Services */}
        <Services onOpenConsultation={(serviceId) => handleOpenConsultation(serviceId)} />

        {/* 4. Portfolio */}
        <Portfolio />

        {/* 5. Why Choose Us */}
        <WhyChooseUs />

        {/* 6. Process */}
        <Process />

        {/* 7. Testimonials */}
        <Testimonials />

        {/* 8. FAQ */}
        <FAQ />

        {/* 9. Contact */}
        <Contact />
      </main>

      {/* 10. Footer */}
      <Footer />

      {/* Back to Top Floating Button */}
      <div className="fixed bottom-6 right-6 z-30 pointer-events-none">
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: showBackToTop ? 1 : 0, scale: showBackToTop ? 1 : 0.8 }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="p-3 rounded-full bg-gold-accent hover:bg-gold-hover text-black shadow-lg hover:shadow-gold-accent/20 transition-all cursor-pointer pointer-events-auto border border-white/10"
          id="back-to-top-btn"
          aria-label="Back to top"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2.5}
            stroke="currentColor"
            className="w-4 h-4"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 10.5 12 3m0 0 7.5 7.5M12 3v18" />
          </svg>
        </motion.button>
      </div>

      {/* Master Consultation Modal Engine */}
      <ConsultationModal
        isOpen={isConsultationOpen}
        onClose={handleCloseConsultation}
        preselectedServiceId={preselectedServiceId}
      />
    </div>
  );
}

