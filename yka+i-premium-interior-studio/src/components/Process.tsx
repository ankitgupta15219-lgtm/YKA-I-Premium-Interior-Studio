import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PROCESS_STEPS } from '../data';
import LucideIcon from './LucideIcon';
import { ChevronRight, Sparkles } from 'lucide-react';

export default function Process() {
  const [activeStep, setActiveStep] = useState<number>(1);

  // Insider tips to make the process feel highly professional and expert
  const getInsiderTip = (stepNumber: number) => {
    switch (stepNumber) {
      case 1:
        return 'Bring raw photos of your existing space and references of designs that inspire you. We will help outline a rough budget guide immediately.';
      case 2:
        return 'In this stage, we freeze the spatial layout. Feel free to request changes to wall locations or doorway placements before we begin 3D mapping.';
      case 3:
        return 'During 3D reviews, you will see exact material textures under realistic lighting simulations. This prevents any shade mismatch during construction.';
      case 4:
        return 'We coordinate directly with raw material yards in Rajasthan to select premium stone slabs, avoiding third-party material markups.';
      case 5:
        return 'The final styling includes customized curtains, hand-woven carpets, and bespoke accessories. Handover occurs with a clean white-glove inspection.';
      default:
        return 'We maintain weekly status reports to keep you completely aligned.';
    }
  };

  return (
    <section id="process" className="py-24 sm:py-32 bg-luxury-beige text-luxury-charcoal relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-16 sm:mb-24">
          <span className="text-xs font-mono tracking-[0.25em] text-gold-accent uppercase font-semibold block mb-2">
            Structured Execution
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-medium tracking-tight">
            Our Client-Focused Design Process
          </h2>
          <div className="w-16 h-0.5 bg-gold-accent mt-4 mx-auto" />
        </div>

        {/* Horizontal / Vertical connected timeline layout */}
        <div className="relative z-10" id="timeline-wrapper">
          {/* Connecting line on desktop */}
          <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-zinc-200 -translate-y-1/2 hidden lg:block z-0" />

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 relative z-10">
            {PROCESS_STEPS.map((step, idx) => {
              const isSelected = step.number === activeStep;
              return (
                <motion.div
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.12 }}
                  onClick={() => setActiveStep(step.number)}
                  key={step.number}
                  className={`p-8 rounded-2xl border transition-all duration-300 cursor-pointer flex flex-col justify-between ${
                    isSelected
                      ? 'bg-luxury-charcoal text-white border-gold-accent shadow-xl shadow-black/10'
                      : 'bg-white border-zinc-250 hover:border-zinc-300 hover:bg-zinc-50'
                  }`}
                  id={`process-step-${step.number}`}
                >
                  <div>
                    {/* Header: Giant Step Number & Icon */}
                    <div className="flex justify-between items-start mb-6">
                      <span className={`text-4xl font-serif font-light tracking-tighter ${
                        isSelected ? 'text-gold-accent' : 'text-zinc-300'
                      }`}>
                        0{step.number}
                      </span>
                      <div className={`p-2 rounded-lg border ${
                        isSelected
                          ? 'bg-gold-accent/15 border-gold-accent/35 text-gold-accent'
                          : 'bg-zinc-50 border-zinc-200 text-zinc-500'
                      }`}>
                        <LucideIcon name={step.icon} size={16} />
                      </div>
                    </div>

                    {/* Step Titles */}
                    <span className={`text-[9px] font-mono tracking-widest uppercase block mb-1.5 ${
                      isSelected ? 'text-zinc-400' : 'text-zinc-500'
                    }`}>
                      {step.subtitle}
                    </span>
                    <h3 className="text-base font-serif font-bold tracking-tight mb-3">
                      {step.title}
                    </h3>

                    {/* Step Description */}
                    <p className={`text-xs leading-relaxed font-sans ${
                      isSelected ? 'text-zinc-300' : 'text-zinc-500'
                    }`}>
                      {step.description}
                    </p>
                  </div>

                  {/* Toggle Indicator */}
                  <div className="mt-6 pt-4 border-t border-zinc-200/20 flex items-center justify-between text-[10px] font-mono">
                    <span className={isSelected ? 'text-gold-accent' : 'text-zinc-400'}>
                      {isSelected ? 'Active Step' : 'Click to View Tip'}
                    </span>
                    <ChevronRight size={12} className={isSelected ? 'text-gold-accent' : 'text-zinc-300'} />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Interactive Highlight Box (Displays active step's detailed insider tip) */}
        <div className="mt-12" id="insider-tip-block">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStep}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="bg-zinc-900 border border-gold-accent/10 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row gap-5 items-start sm:items-center text-white"
            >
              <div className="p-3 bg-gold-accent/10 rounded-xl text-gold-accent border border-gold-accent/20 flex-shrink-0">
                <Sparkles size={20} className="animate-spin" style={{ animationDuration: '6s' }} />
              </div>
              <div>
                <span className="text-[9px] font-mono tracking-[0.2em] text-gold-accent uppercase block mb-1">
                  ARCHITECTURAL INSIDER TIP FOR STEP 0{activeStep}
                </span>
                <p className="text-xs sm:text-sm font-sans text-zinc-300 leading-relaxed">
                  {getInsiderTip(activeStep)}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
