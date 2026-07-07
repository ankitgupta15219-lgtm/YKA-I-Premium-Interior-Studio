import { motion } from 'motion/react';
import { Compass, Users, Award, ShieldAlert } from 'lucide-react';
import aboutImg from '../assets/images/yka_villa_styling_1783412839612.jpg';
import { STUDIO_INFO } from '../data';

export default function About() {
  const values = [
    {
      icon: Compass,
      title: 'Aesthetic Symbiosis',
      description: 'Blending international minimalist layout frameworks with Udaipur’s timeless stone crafting heritage.',
    },
    {
      icon: Users,
      title: 'Client-Centered Focus',
      description: 'We do not impose styles. We observe your daily routines and craft spaces around your physical life.',
    },
    {
      icon: Award,
      title: 'Artisanal Execution',
      description: 'Collaborating only with master cabinet makers, heavy-duty fabricators, and specialized tile-masons.',
    },
  ];

  return (
    <section id="about" className="py-24 sm:py-32 bg-luxury-beige text-luxury-charcoal relative overflow-hidden">
      {/* Decorative text watermark background */}
      <div className="absolute top-10 left-10 pointer-events-none select-none opacity-[0.015] font-serif text-[10rem] tracking-tighter leading-none text-luxury-charcoal">
        EST. 2018
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Premium Images & Layered Text */}
          <div className="lg:col-span-5 relative" id="about-visuals">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.9 }}
              className="relative rounded-2xl overflow-hidden shadow-2xl border border-zinc-200"
            >
              <img
                src={aboutImg}
                alt="Architectural exterior of luxury villa styled by YKA"
                className="w-full h-[480px] object-cover hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
                id="about-img-main"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
            </motion.div>

            {/* floating overlay card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="absolute -bottom-6 -right-6 bg-luxury-charcoal text-white p-6 sm:p-8 rounded-xl shadow-xl max-w-xs border border-gold-accent/20"
              id="about-floating-card"
            >
              <span className="text-3xl sm:text-4xl font-serif font-semibold text-gold-accent block mb-1">
                4.9★
              </span>
              <span className="text-xs font-mono uppercase tracking-widest text-zinc-400 block mb-2">
                Client Satisfaction
              </span>
              <p className="text-xs text-zinc-300 leading-relaxed font-sans">
                Highly recommended for residential estates, turnkey styling, and modular kitchen layouts.
              </p>
            </motion.div>
          </div>

          {/* Right Column: Copywriting & Value Props */}
          <div className="lg:col-span-7 flex flex-col justify-center" id="about-content">
            <div className="mb-6">
              <span className="text-xs font-mono tracking-[0.25em] text-gold-accent uppercase font-semibold block mb-2">
                Creative Vision & Integrity
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-luxury-charcoal font-medium tracking-tight mb-6">
                Curating Spaces of Comfort & Spatial Harmony
              </h2>
              <div className="w-16 h-0.5 bg-gold-accent mb-8" />
            </div>

            <p className="text-zinc-600 text-sm sm:text-base leading-relaxed mb-6 font-sans">
              At <strong className="text-black font-semibold">{STUDIO_INFO.name}</strong>, we believe that an interior is not merely a collection of furniture, but a living breathing extension of the dweller’s soul. We orchestrate architectural sightlines, raw lighting physics, and tactile material textures to craft functional art.
            </p>

            <p className="text-zinc-600 text-sm leading-relaxed mb-10 font-sans">
              Our comprehensive approach balances high-end aesthetic luxury with rigid structural execution. From preliminary 2D sketches to photo-realistic 3D walkthrough renderings, we guide our clients through a highly secure and transparent material choice process, guaranteeing complete alignment of vision and final reality.
            </p>

            {/* Values Grid */}
            <div className="space-y-6" id="about-values">
              {values.map((val, idx) => (
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.15 }}
                  key={val.title}
                  className="flex gap-4 items-start"
                >
                  <div className="p-2 bg-luxury-sand rounded-lg border border-zinc-200 text-gold-accent">
                    <val.icon size={18} />
                  </div>
                  <div>
                    <h4 className="text-sm font-sans font-semibold text-zinc-900 tracking-wide uppercase">
                      {val.title}
                    </h4>
                    <p className="text-xs text-zinc-500 mt-1 leading-relaxed">
                      {val.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
