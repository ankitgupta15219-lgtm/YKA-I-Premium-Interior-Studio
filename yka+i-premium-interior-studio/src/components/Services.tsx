import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, Check, CalendarDays, BookOpenText } from 'lucide-react';
import { SERVICES } from '../data';
import LucideIcon from './LucideIcon';

interface ServicesProps {
  onOpenConsultation: (serviceId?: string) => void;
}

export default function Services({ onOpenConsultation }: ServicesProps) {
  const [selectedServiceId, setSelectedServiceId] = useState('res-interior');

  const activeService = SERVICES.find(s => s.id === selectedServiceId) || SERVICES[0];

  // Specific high-end bullet points for each service to show absolute expertise
  const getServiceHighlights = (id: string) => {
    switch (id) {
      case 'res-interior':
        return ['Custom layout flow optimization', 'Custom lighting & partition drawings', 'Bespoke furniture curations'];
      case 'lux-interiors':
        return ['High-end marble selection guidance', 'Custom acoustic & home-theatre integration', 'Italian woodwork & veneer finishes'];
      case 'arch-design':
        return ['Vastu & structural solar alignment', 'High-contrast modern facade drafting', 'Indoor-outdoor layout transitions'];
      case 'modular-kitchen':
        return ['German Blum/Hettich smart fittings', 'Anti-fingerprint acrylic materials', 'Waterfall marble dining counter integration'];
      case 'bedroom-styling':
        return ['Floating headboards with warm backlighting', 'Walk-in closets with LED channels', 'Organic linen selection'];
      case 'living-room':
        return ['Custom high-contrast media consoles', 'Integrated fireplace stone hearths', 'Multi-zone dimmable scenes'];
      case 'office-interiors':
        return ['Ergonomic desk blueprints', 'Hidden cable management lines', 'Acoustical wall paneling'];
      case 'commercial-spaces':
        return ['High-traffic flow optimization', 'Dramatic spotlight merchandising', 'Brand identity integrations'];
      case 'renovation-redesign':
        return ['Structural load bearing audits', 'Modern plumbing/electrical overlays', 'Heritage stone preservation'];
      case 'space-planning':
        return ['Millimeter-perfect 2D drafting', 'Sightline and ventilation audits', 'Multi-functional furniture zoning'];
      case 'three-d-viz':
        return ['Ultra-high-fidelity engine renders', 'Accurate material shade reflectivity', 'Daylight solar angle simulations'];
      case 'turnkey-solutions':
        return ['End-to-end procurement of materials', 'Strict site labor supervision', 'Deep cleaning & final hand-over styling'];
      default:
        return ['Expert craftsmanship', 'Timely delivery', 'Material selection assistance'];
    }
  };

  return (
    <section id="services" className="py-24 sm:py-32 bg-luxury-dark text-white relative">
      {/* Background textures */}
      <div className="absolute inset-0 bg-black/40 pointer-events-none" />
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-gold-accent/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center md:text-left mb-16 md:mb-20">
          <span className="text-xs font-mono tracking-[0.25em] text-gold-accent uppercase font-semibold block mb-2">
            Tailored Spatial Solutions
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-medium tracking-tight">
            Our Architectural & Interior Services
          </h2>
          <div className="w-16 h-0.5 bg-gold-accent mt-4 mx-auto md:mx-0" />
        </div>

        {/* Master Services Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Block: Grid of 12 Services (Col Span 7) */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4" id="services-grid-block">
            {SERVICES.map(service => {
              const isSelected = service.id === selectedServiceId;
              return (
                <motion.div
                  whileHover={{ y: -3, transition: { duration: 0.2 } }}
                  key={service.id}
                  onClick={() => setSelectedServiceId(service.id)}
                  className={`p-6 rounded-xl border transition-all duration-300 cursor-pointer group flex flex-col justify-between ${
                    isSelected
                      ? 'bg-gradient-to-br from-zinc-900 to-black border-gold-accent shadow-md shadow-gold-accent/5'
                      : 'bg-zinc-900/40 border-zinc-800 hover:border-zinc-700 hover:bg-zinc-900/60'
                  }`}
                  id={`service-card-${service.id}`}
                >
                  <div>
                    {/* Header: Icon & Action */}
                    <div className="flex justify-between items-center mb-4">
                      <div className={`p-2.5 rounded-lg border transition-all ${
                        isSelected
                          ? 'bg-gold-accent/10 border-gold-accent/30 text-gold-accent'
                          : 'bg-zinc-800/40 border-zinc-700 text-zinc-400 group-hover:text-gold-accent'
                      }`}>
                        <LucideIcon name={service.icon} size={18} />
                      </div>
                      <ArrowUpRight
                        size={14}
                        className={`transition-all duration-300 ${
                          isSelected ? 'text-gold-accent translate-x-0.5 -translate-y-0.5' : 'text-zinc-600 group-hover:text-zinc-300'
                        }`}
                      />
                    </div>

                    {/* Title */}
                    <h3 className={`text-sm font-sans font-bold tracking-wide uppercase mb-1.5 transition-colors ${
                      isSelected ? 'text-gold-accent' : 'text-zinc-200 group-hover:text-white'
                    }`}>
                      {service.title}
                    </h3>

                    {/* Description excerpt */}
                    <p className="text-xs text-zinc-400 leading-relaxed font-sans">
                      {service.description}
                    </p>
                  </div>

                  {/* Tiny status indicator */}
                  <div className="mt-4 flex items-center justify-end">
                    <span className={`text-[9px] font-mono tracking-widest uppercase transition-opacity ${
                      isSelected ? 'opacity-100 text-gold-accent' : 'opacity-0 group-hover:opacity-100 text-zinc-500'
                    }`}>
                      {isSelected ? 'Selected' : 'View Specs'}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Right Block: Spotlight Detail Card (Col Span 5) */}
          <div className="lg:col-span-5 lg:sticky lg:top-24" id="service-spotlight-block">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeService.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.4 }}
                className="bg-zinc-900 rounded-2xl border border-gold-accent/20 overflow-hidden shadow-2xl"
                id="service-spotlight-card"
              >
                {/* Spotlights Photo */}
                {activeService.imageUrl && (
                  <div className="h-56 relative overflow-hidden">
                    <img
                      src={activeService.imageUrl}
                      alt={activeService.title}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-transparent to-black/35" />
                    <span className="absolute bottom-4 left-6 text-[10px] font-mono uppercase tracking-[0.25em] text-gold-accent bg-zinc-950/80 backdrop-blur-sm px-3 py-1.5 rounded-full border border-gold-accent/20">
                      Active Spotlight
                    </span>
                  </div>
                )}

                <div className="p-8">
                  <span className="text-[10px] font-mono tracking-[0.2em] text-zinc-400 uppercase block mb-1">
                    SERVICE OVERVIEW
                  </span>
                  <h3 className="text-xl sm:text-2xl font-serif text-white font-medium mb-4">
                    {activeService.title}
                  </h3>
                  
                  <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed font-sans mb-6">
                    {activeService.longDescription}
                  </p>

                  <div className="w-full h-px bg-zinc-800 my-5" />

                  {/* Bullet Spec Highlights */}
                  <div className="space-y-3 mb-8">
                    <span className="text-[10px] font-mono tracking-widest text-zinc-500 uppercase block">
                      STUDIO DELIVERABLES
                    </span>
                    {getServiceHighlights(activeService.id).map(hl => (
                      <div key={hl} className="flex gap-2.5 items-center">
                        <div className="w-4 h-4 bg-gold-accent/15 rounded-full flex items-center justify-center flex-shrink-0 border border-gold-accent/25">
                          <Check size={9} className="text-gold-accent" />
                        </div>
                        <span className="text-xs text-zinc-300 font-sans font-medium">{hl}</span>
                      </div>
                    ))}
                  </div>

                  {/* Actions for preloaded service booking */}
                  <button
                    onClick={() => onOpenConsultation(activeService.id)}
                    className="w-full bg-gold-accent hover:bg-gold-hover text-black font-semibold font-mono text-xs uppercase tracking-widest py-4 rounded-lg transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-gold-accent/5 group"
                    id="spotlight-booking-btn"
                  >
                    <CalendarDays size={14} className="group-hover:scale-110 transition-transform" />
                    <span>Book {activeService.title}</span>
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
}
