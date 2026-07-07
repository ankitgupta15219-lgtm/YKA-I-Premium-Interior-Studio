import { motion } from 'motion/react';
import { WHY_CHOOSE_US } from '../data';
import LucideIcon from './LucideIcon';

export default function WhyChooseUs() {
  return (
    <section id="why-choose-us" className="py-24 sm:py-32 bg-luxury-charcoal text-white relative overflow-hidden">
      {/* Decorative radial gradients for luxury feel */}
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-gold-accent/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-12 right-12 w-80 h-80 bg-gold-accent/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16 sm:mb-20">
          <span className="text-xs font-mono tracking-[0.25em] text-gold-accent uppercase font-semibold block mb-2">
            The YKA+I Advantage
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-medium tracking-tight">
            Setting the Benchmark in Spatial Quality
          </h2>
          <div className="w-16 h-0.5 bg-gold-accent mt-4 mx-auto" />
        </div>

        {/* 6 Icons Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8" id="why-choose-us-grid">
          {WHY_CHOOSE_US.map((item, idx) => (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              whileHover={{ y: -5, borderColor: '#c5a880' }}
              key={item.id}
              className="p-8 rounded-2xl bg-zinc-900/50 border border-zinc-800/80 transition-all duration-300 flex flex-col justify-between"
              id={`why-choose-card-${item.id}`}
            >
              <div>
                {/* Dynamic Premium Icon Frame */}
                <div className="inline-flex p-3 rounded-xl bg-gold-accent/5 border border-gold-accent/25 text-gold-accent mb-6">
                  <LucideIcon name={item.icon} size={22} className="stroke-[1.75]" />
                </div>

                {/* Title */}
                <h3 className="text-lg font-serif font-semibold text-white tracking-wide mb-3">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed font-sans">
                  {item.description}
                </p>
              </div>

              {/* Tiny bottom watermark index */}
              <div className="mt-8 flex justify-end text-[9px] font-mono text-zinc-600">
                <span>0{idx + 1} / BENEFIT</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
