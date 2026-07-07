import { CalendarDays, Star, Phone, Mail, MapPin } from 'lucide-react';
import { STUDIO_INFO, SERVICES } from '../data';

export default function Footer() {
  const quickLinks = [
    { label: 'About Studio', href: '#about' },
    { label: 'Services Specifications', href: '#services' },
    { label: 'Featured Portfolio', href: '#portfolio' },
    { label: 'Structured Process', href: '#process' },
    { label: 'FAQ Accordion', href: '#faq' },
    { label: 'Contact HQ', href: '#contact' },
  ];

  // Pick 6 popular services to list in footer
  const footerServices = SERVICES.slice(0, 6);

  return (
    <footer className="bg-black text-zinc-400 border-t border-gold-accent/10 pt-16 pb-8 relative overflow-hidden" id="main-footer">
      {/* Subtle bottom gradients */}
      <div className="absolute bottom-0 right-1/2 translate-x-1/2 w-[500px] h-[150px] bg-gold-accent/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 mb-16">
          
          {/* Box 1: Brand & Bio (Col Span 4) */}
          <div className="lg:col-span-4 space-y-6">
            <a href="#home" className="flex flex-col focus:outline-none" aria-label="Return to top">
              <div className="flex items-center gap-1.5">
                <span className="font-serif text-2xl text-white tracking-widest font-semibold">
                  YKA
                </span>
                <span className="font-serif text-base text-gold-accent font-light animate-pulse">+</span>
                <span className="font-serif text-2xl text-white tracking-widest font-semibold">
                  I
                </span>
              </div>
              <span className="text-[9px] font-mono uppercase tracking-[0.45em] text-zinc-500 mt-0.5">
                Arch Studio
              </span>
            </a>

            <p className="text-xs text-zinc-500 leading-relaxed font-sans max-w-sm">
              We engineer functional art and elegant architectures. Seamlessly fusing modern structural layouts with Rajasthan’s legacy stone-crafting to deliver ready-to-live turnkey spaces.
            </p>

            {/* Google Rating indicator */}
            <div className="flex items-center gap-3 bg-zinc-900/60 border border-zinc-850 p-3 rounded-xl max-w-xs">
              <div className="flex items-center gap-0.5 text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={11} fill="currentColor" />
                ))}
              </div>
              <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest">
                {STUDIO_INFO.rating} Rating · 14 Google Reviews
              </span>
            </div>
          </div>

          {/* Box 2: Quick Links (Col Span 2) */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-xs font-mono font-semibold text-white uppercase tracking-widest">
              Explore
            </h4>
            <div className="w-6 h-px bg-gold-accent" />
            <ul className="space-y-2.5 text-xs font-sans">
              {quickLinks.map(link => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="hover:text-gold-accent transition-colors duration-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Box 3: Services shortcuts (Col Span 3) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs font-mono font-semibold text-white uppercase tracking-widest">
              Key Services
            </h4>
            <div className="w-6 h-px bg-gold-accent" />
            <ul className="space-y-2.5 text-xs font-sans">
              {footerServices.map(service => (
                <li key={service.id}>
                  <a
                    href="#services"
                    className="hover:text-gold-accent transition-colors duration-300"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Box 4: Contact details (Col Span 3) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs font-mono font-semibold text-white uppercase tracking-widest">
              Studio Headquarters
            </h4>
            <div className="w-6 h-px bg-gold-accent" />
            <ul className="space-y-4 text-xs font-sans text-zinc-500">
              <li className="flex gap-2.5 items-start">
                <MapPin size={14} className="text-gold-accent flex-shrink-0 mt-0.5" />
                <span className="leading-relaxed text-zinc-400">
                  {STUDIO_INFO.address}
                </span>
              </li>
              <li className="flex gap-2.5 items-center">
                <Phone size={14} className="text-gold-accent flex-shrink-0" />
                <a href={`tel:${STUDIO_INFO.phone}`} className="text-zinc-300 hover:text-gold-accent transition-colors">
                  {STUDIO_INFO.phoneDisplay}
                </a>
              </li>
              <li className="flex gap-2.5 items-center">
                <Mail size={14} className="text-gold-accent flex-shrink-0" />
                <a href={`mailto:${STUDIO_INFO.email}`} className="text-zinc-300 hover:text-gold-accent transition-colors">
                  {STUDIO_INFO.email}
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Divider line */}
        <div className="h-px bg-zinc-900 w-full mb-8" />

        {/* Copyright block */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] font-mono text-zinc-600">
          <span>
            &copy; {new Date().getFullYear()} YKA+I Arch Studio. All Rights Reserved.
          </span>
          <span className="flex gap-4">
            <a href="#about" className="hover:text-gold-accent transition-colors">Privacy Policy</a>
            <span>&middot;</span>
            <a href="#about" className="hover:text-gold-accent transition-colors">Terms of Service</a>
          </span>
        </div>
      </div>
    </footer>
  );
}
