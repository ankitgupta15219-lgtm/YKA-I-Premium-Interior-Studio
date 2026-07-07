import { motion } from 'motion/react';
import { Star, MessageSquareQuote, ShieldCheck } from 'lucide-react';
import { TESTIMONIALS, STUDIO_INFO } from '../data';

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 sm:py-32 bg-luxury-dark text-white relative">
      <div className="absolute inset-0 bg-black/50 pointer-events-none" />
      <div className="absolute top-1/2 left-1/4 w-[600px] h-[600px] bg-gold-accent/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 sm:mb-20 gap-8">
          <div>
            <span className="text-xs font-mono tracking-[0.25em] text-gold-accent uppercase font-semibold block mb-2">
              Verified Client Gratitude
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-medium tracking-tight">
              What Our Elite Patrons Say
            </h2>
            <div className="w-16 h-0.5 bg-gold-accent mt-4" />
          </div>

          {/* Core rating stats overlay */}
          <div className="flex items-center gap-4 bg-zinc-900 border border-zinc-800 p-5 rounded-2xl max-w-xs" id="testimonials-scorecard">
            <span className="text-4xl font-serif font-bold text-gold-accent leading-none">
              {STUDIO_INFO.rating}
            </span>
            <div>
              <div className="flex items-center gap-0.5 text-amber-400 mb-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={13} fill="currentColor" />
                ))}
              </div>
              <p className="text-[10px] font-mono tracking-widest text-zinc-400 uppercase">
                Based on {STUDIO_INFO.reviewsCount} Google Reviews
              </p>
            </div>
          </div>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" id="testimonials-grid">
          {TESTIMONIALS.map((testimonial, idx) => (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: idx * 0.12 }}
              key={testimonial.id}
              className="bg-zinc-900/45 border border-zinc-850 p-8 rounded-2xl flex flex-col justify-between hover:border-gold-accent/20 transition-all duration-300"
              id={`testimonial-card-${testimonial.id}`}
            >
              <div>
                {/* Header: Star Rating and Quote mark */}
                <div className="flex justify-between items-center mb-6">
                  <div className="flex items-center gap-0.5 text-amber-400">
                    {[...Array(5)].map((_, i) => {
                      const isHalf = i >= Math.floor(testimonial.rating);
                      return (
                        <Star
                          key={i}
                          size={12}
                          fill={isHalf ? 'transparent' : 'currentColor'}
                          className={isHalf ? 'text-zinc-600' : 'text-amber-400'}
                        />
                      );
                    })}
                  </div>
                  <MessageSquareQuote size={20} className="text-gold-accent/20" />
                </div>

                {/* Review Text */}
                <p className="text-xs sm:text-sm text-zinc-300 font-sans italic leading-relaxed mb-6">
                  "{testimonial.text}"
                </p>
              </div>

              {/* Reviewer Details */}
              <div className="pt-6 border-t border-zinc-800 flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-sans font-bold text-white tracking-wide">
                    {testimonial.name}
                  </h4>
                  <span className="text-[10px] font-mono text-zinc-400 tracking-wider">
                    {testimonial.role} · {testimonial.location}
                  </span>
                </div>
                
                {/* Verified badge */}
                <div className="flex items-center gap-1 text-[9px] font-mono text-gold-accent/80 uppercase">
                  <ShieldCheck size={11} />
                  <span>Verified</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
