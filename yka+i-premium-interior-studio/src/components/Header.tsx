import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Phone, CalendarRange } from 'lucide-react';
import { STUDIO_INFO } from '../data';

interface HeaderProps {
  onOpenConsultation: () => void;
}

export default function Header({ onOpenConsultation }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      // Simple active link listener
      const sections = ['home', 'about', 'services', 'portfolio', 'why-choose-us', 'process', 'testimonials', 'faq', 'contact'];
      const scrollPosition = window.scrollY + 120;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'About', href: '#about', id: 'about' },
    { label: 'Services', href: '#services', id: 'services' },
    { label: 'Portfolio', href: '#portfolio', id: 'portfolio' },
    { label: 'Process', href: '#process', id: 'process' },
    { label: 'FAQ', href: '#faq', id: 'faq' },
    { label: 'Contact', href: '#contact', id: 'contact' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          isScrolled
            ? 'bg-black/85 backdrop-blur-xl py-4 border-b border-gold-accent/15 shadow-lg'
            : 'bg-gradient-to-b from-black/80 to-transparent py-6 border-b border-transparent'
        }`}
        id="main-header"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo / Brand Mark */}
          <a
            href="#home"
            className="flex flex-col group focus:outline-none"
            id="brand-logo"
            aria-label="YKA+I Arch Studio Homepage"
          >
            <div className="flex items-center gap-1.5">
              <span className="font-serif text-2xl sm:text-3xl text-white tracking-widest font-semibold transition-all duration-300 group-hover:text-gold-accent">
                YKA
              </span>
              <span className="font-serif text-lg text-gold-accent font-light animate-pulse">+</span>
              <span className="font-serif text-2xl sm:text-3xl text-white tracking-widest font-semibold transition-all duration-300 group-hover:text-gold-accent">
                I
              </span>
            </div>
            <span className="text-[9px] font-mono uppercase tracking-[0.45em] text-zinc-400 mt-0.5 group-hover:text-zinc-200 transition-colors duration-300">
              Arch Studio
            </span>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-8" id="desktop-nav">
            {navLinks.map(link => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className={`text-xs font-mono tracking-widest uppercase py-1 relative transition-colors duration-300 ${
                    isActive ? 'text-gold-accent' : 'text-zinc-400 hover:text-white'
                  }`}
                  id={`nav-link-${link.id}`}
                >
                  {link.label}
                  {/* Elegant gold dot indicator */}
                  {isActive && (
                    <motion.span
                      layoutId="activeIndicator"
                      className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-gold-accent rounded-full"
                      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Header Action Buttons (Desktop) */}
          <div className="hidden lg:flex items-center gap-5" id="header-actions">
            {/* Direct Phone */}
            <a
              href={`tel:${STUDIO_INFO.phone}`}
              className="flex items-center gap-2 text-xs font-mono text-zinc-300 hover:text-gold-accent transition-all duration-300"
              id="header-phone-cta"
            >
              <Phone size={13} className="text-gold-accent" />
              <span>{STUDIO_INFO.phoneDisplay}</span>
            </a>

            {/* Book Consultation button */}
            <button
              onClick={onOpenConsultation}
              className="relative overflow-hidden group px-5 py-2.5 border border-gold-accent/40 rounded bg-transparent text-xs font-mono tracking-widest uppercase text-white hover:text-black transition-all duration-500 cursor-pointer"
              id="header-book-consult-btn"
            >
              <span className="absolute inset-0 w-full h-full bg-gold-accent scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500" />
              <span className="relative z-10 flex items-center gap-2">
                <CalendarRange size={13} />
                Book Consultation
              </span>
            </button>
          </div>

          {/* Mobile Menu Actions */}
          <div className="flex items-center gap-4 md:hidden" id="mobile-menu-actions">
            <button
              onClick={onOpenConsultation}
              className="p-2 text-gold-accent hover:text-white transition-colors duration-300"
              id="mobile-phone-trigger"
              aria-label="Direct Consultation Booking"
            >
              <CalendarRange size={20} />
            </button>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-zinc-300 hover:text-white hover:bg-zinc-900/40 rounded transition-all duration-300"
              id="mobile-menu-toggle"
              aria-label="Toggle navigation menu"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Navigation Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 z-40 bg-black/95 backdrop-blur-lg md:hidden"
              id="mobile-backdrop"
            />

            {/* Menu Content Drawer */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.4, ease: 'easeOut' }}
              className="fixed right-0 top-0 bottom-0 w-4/5 max-w-xs bg-luxury-charcoal border-l border-gold-accent/10 z-50 p-8 flex flex-col justify-between md:hidden"
              id="mobile-drawer"
            >
              <div>
                {/* Drawer Header */}
                <div className="flex items-center justify-between pb-8 border-b border-zinc-800">
                  <div className="flex flex-col">
                    <span className="font-serif text-xl text-white tracking-widest font-semibold">
                      YKA + I
                    </span>
                    <span className="text-[7px] font-mono uppercase tracking-widest text-zinc-500">
                      Arch Studio
                    </span>
                  </div>
                  <button
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="p-2 text-zinc-400 hover:text-white hover:bg-zinc-800 rounded-full transition-all"
                    id="close-drawer-btn"
                  >
                    <X size={20} />
                  </button>
                </div>

                {/* Mobile Menu Links */}
                <nav className="flex flex-col gap-6 pt-10" id="mobile-nav-links">
                  {navLinks.map((link, idx) => (
                    <motion.a
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.05 }}
                      key={link.href}
                      href={link.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={`text-sm font-mono tracking-widest uppercase transition-all ${
                        activeSection === link.id
                          ? 'text-gold-accent pl-2 border-l-2 border-gold-accent'
                          : 'text-zinc-400 hover:text-white'
                      }`}
                      id={`mobile-nav-link-${link.id}`}
                    >
                      {link.label}
                    </motion.a>
                  ))}
                </nav>
              </div>

              {/* Drawer Footer Actions */}
              <div className="space-y-6 pt-6 border-t border-zinc-800" id="mobile-drawer-footer">
                <a
                  href={`tel:${STUDIO_INFO.phone}`}
                  className="flex items-center gap-3 text-sm font-mono text-zinc-300 hover:text-gold-accent transition-all duration-300"
                  id="mobile-drawer-phone"
                >
                  <Phone size={15} className="text-gold-accent" />
                  <span>{STUDIO_INFO.phoneDisplay}</span>
                </a>

                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    onOpenConsultation();
                  }}
                  className="w-full text-center px-6 py-3.5 bg-gold-accent hover:bg-gold-hover text-black font-semibold font-mono text-xs uppercase tracking-widest rounded transition-all duration-300"
                  id="mobile-drawer-book-consult-btn"
                >
                  Book Consultation
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
