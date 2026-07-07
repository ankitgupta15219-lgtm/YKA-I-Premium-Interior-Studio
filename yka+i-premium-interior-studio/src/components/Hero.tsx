import { motion } from 'motion/react';
import { ArrowDown, CalendarRange, ChevronRight, Star } from 'lucide-react';
import { STUDIO_INFO } from '../data';
import heroBg from '../assets/images/yka_hero_living_1783412763492.jpg';

interface HeroProps {
  onOpenConsultation: () => void;
}

export default function Hero({ onOpenConsultation }: HeroProps) {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black py-20"
    >
      {/* Background Image Container with Ken Burns effect */}
      <div className="absolute inset-0 z-0">
        <motion.div
          initial={{ scale: 1.12, opacity: 0 }}
          animate={{ scale: 1.02, opacity: 0.55 }}
          transition={{ duration: 2.2, ease: 'easeOut' }}
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroBg})` }}
        />
        {/* Soft, deep vignettes & ambient color masks */}
        <div className="absolute inset-0 bg-gradient-to-t from-luxury-charcoal via-luxury-charcoal/40 to-black/75" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-transparent to-black/50" />
      </div>

      {/* Floating Abstract Gold Accent Circles (Luxurious touch) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <motion.div
          animate={{
            y: [0, -15, 0],
            rotate: [0, 5, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute top-1/4 right-[12%] w-[280px] h-[280px] rounded-full border border-gold-accent/10 flex items-center justify-center"
        >
          <div className="w-[200px] h-[200px] rounded-full border border-gold-accent/5" />
        </motion.div>

        <motion.div
          animate={{
            y: [0, 20, 0],
            rotate: [0, -8, 0],
          }}
          transition={{
            duration: 11,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 1,
          }}
          className="absolute bottom-1/5 left-[5%] w-[420px] h-[420px] rounded-full border border-gold-accent/5 flex items-center justify-center"
        />
      </div>

      {/* Hero Content Grid */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center sm:text-left h-full flex flex-col justify-center">
        <div className="max-w-3xl">
          {/* Trust Badge with Floating Fade-In */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gold-accent/10 border border-gold-accent/20 mb-6 backdrop-blur-md self-center sm:self-start"
            id="trust-badge"
          >
            <div className="flex items-center gap-0.5 text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={11} fill="currentColor" />
              ))}
            </div>
            <span className="text-[10px] font-mono tracking-widest text-zinc-300 uppercase">
              {STUDIO_INFO.rating} Rating · {STUDIO_INFO.reviewsCount} Google Reviews
            </span>
          </motion.div>

          {/* Premium Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.4 }}
            className="text-4xl sm:text-5xl md:text-6xl font-serif text-white tracking-tight leading-[1.1] mb-6"
            id="hero-title"
          >
            Architectural Grandeur.
            <span className="block mt-1 sm:mt-2 text-gradient bg-clip-text text-transparent bg-gradient-to-r from-gold-accent via-amber-200 to-amber-400 font-light italic">
              Curated Interiors.
            </span>
          </motion.h1>

          {/* Premium Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.6 }}
            className="text-base sm:text-lg text-zinc-300 max-w-2xl font-sans font-light leading-relaxed mb-10"
            id="hero-subtitle"
          >
            At <strong className="font-medium text-white">{STUDIO_INFO.name}</strong>, we build high-end residential, turnkey living, and modern commercial masterworks. Merging bespoke local stonemanship with international design standards in Udaipur, Rajasthan.
          </motion.p>

          {/* Action CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center sm:justify-start"
            id="hero-cta-group"
          >
            {/* Book Consultation */}
            <button
              onClick={onOpenConsultation}
              className="px-8 py-4 bg-gold-accent hover:bg-gold-hover text-black text-xs font-mono tracking-widest uppercase font-semibold rounded shadow-xl shadow-gold-accent/10 transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer group"
              id="hero-book-btn"
            >
              <CalendarRange size={14} className="group-hover:rotate-12 transition-transform" />
              <span>Book Consultation</span>
            </button>

            {/* View Portfolio */}
            <a
              href="#portfolio"
              className="px-8 py-4 border border-zinc-700 hover:border-gold-accent text-zinc-300 hover:text-white text-xs font-mono tracking-widest uppercase font-semibold rounded bg-black/25 backdrop-blur-sm transition-all duration-300 flex items-center justify-center gap-2"
              id="hero-portfolio-btn"
            >
              <span>View Portfolio</span>
              <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </a>
          </motion.div>
        </div>
      </div>

      {/* Floating Trust stats (Bottom Left/Right on Desktop) */}
      <div className="absolute bottom-12 left-0 right-0 z-10 hidden sm:block pointer-events-none">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-end">
          {/* Studio Meta */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 1 }}
            className="flex items-center gap-4 bg-black/40 backdrop-blur-md border border-zinc-850 px-5 py-3 rounded-lg"
          >
            <div>
              <span className="text-[10px] font-mono uppercase text-zinc-500 tracking-widest block">HQ Location</span>
              <span className="text-xs text-zinc-300 font-mono tracking-wider">{STUDIO_INFO.locationCity}</span>
            </div>
          </motion.div>

          {/* Scroll Indicator */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: [0, 8, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            className="flex flex-col items-center gap-2"
          >
            <a
              href="#about"
              className="p-2 rounded-full border border-zinc-800 bg-black/30 hover:border-gold-accent pointer-events-auto transition-colors"
              aria-label="Scroll to About Section"
            >
              <ArrowDown size={14} className="text-zinc-400" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
