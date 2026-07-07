import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, CheckCircle2, MessageSquare, Send, ArrowRight } from 'lucide-react';
import { SERVICES, STUDIO_INFO } from '../data';

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedServiceId?: string;
}

export default function ConsultationModal({ isOpen, onClose, preselectedServiceId }: ConsultationModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: preselectedServiceId || 'res-interior',
    timeline: '1-3-months',
    budget: '15-30-lakhs',
    location: 'Udaipur',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate luxury API response
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1200);
  };

  const selectedServiceObj = SERVICES.find(s => s.id === formData.service);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-md"
            id="modal-backdrop"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', duration: 0.5 }}
            className="relative w-full max-w-2xl bg-luxury-dark border border-gold-accent/20 rounded-2xl overflow-hidden shadow-2xl z-10"
            id="modal-container"
          >
            {/* Elegant Header Background Trim */}
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-gold-accent via-amber-400 to-gold-accent" />

            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-6 right-6 p-2 rounded-full text-zinc-400 hover:text-white hover:bg-white/5 transition-all duration-300"
              aria-label="Close modal"
              id="close-modal-btn"
            >
              <X size={20} />
            </button>

            {!isSubmitted ? (
              <div className="p-8 sm:p-10">
                <div className="mb-6">
                  <span className="text-xs font-mono tracking-[0.2em] text-gold-accent uppercase block mb-2">
                    Bespoke Design Experience
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-serif text-white font-medium tracking-tight">
                    Book Your Design Consultation
                  </h3>
                  <p className="text-zinc-400 text-sm mt-2">
                    Let’s discuss your vision and co-create an environment of luxury and comfort in Udaipur or beyond.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5" id="consultation-form">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Name */}
                    <div>
                      <label className="block text-xs font-mono text-zinc-400 uppercase tracking-wider mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="John Doe"
                        value={formData.name}
                        onChange={e => setFormData({ ...formData, name: e.target.value })}
                        className="w-full bg-black/40 border border-zinc-800 focus:border-gold-accent rounded-lg px-4 py-3 text-white text-sm outline-none transition-all duration-300"
                        id="consult-input-name"
                      />
                    </div>

                    {/* Phone */}
                    <div>
                      <label className="block text-xs font-mono text-zinc-400 uppercase tracking-wider mb-2">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="e.g. 86906 07530"
                        value={formData.phone}
                        onChange={e => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full bg-black/40 border border-zinc-800 focus:border-gold-accent rounded-lg px-4 py-3 text-white text-sm outline-none transition-all duration-300"
                        id="consult-input-phone"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Email */}
                    <div>
                      <label className="block text-xs font-mono text-zinc-400 uppercase tracking-wider mb-2">
                        Email Address
                      </label>
                      <input
                        type="email"
                        placeholder="john@example.com"
                        value={formData.email}
                        onChange={e => setFormData({ ...formData, email: e.target.value })}
                        className="w-full bg-black/40 border border-zinc-800 focus:border-gold-accent rounded-lg px-4 py-3 text-white text-sm outline-none transition-all duration-300"
                        id="consult-input-email"
                      />
                    </div>

                    {/* Service */}
                    <div>
                      <label className="block text-xs font-mono text-zinc-400 uppercase tracking-wider mb-2">
                        Desired Service *
                      </label>
                      <select
                        value={formData.service}
                        onChange={e => setFormData({ ...formData, service: e.target.value })}
                        className="w-full bg-black/40 border border-zinc-800 focus:border-gold-accent rounded-lg px-4 py-3 text-white text-sm outline-none transition-all duration-300 appearance-none cursor-pointer"
                        id="consult-select-service"
                      >
                        {SERVICES.map(service => (
                          <option key={service.id} value={service.id} className="bg-zinc-900 text-white">
                            {service.title}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                    {/* Budget */}
                    <div>
                      <label className="block text-xs font-mono text-zinc-400 uppercase tracking-wider mb-2">
                        Approximate Budget *
                      </label>
                      <select
                        value={formData.budget}
                        onChange={e => setFormData({ ...formData, budget: e.target.value })}
                        className="w-full bg-black/40 border border-zinc-800 focus:border-gold-accent rounded-lg px-4 py-3 text-white text-sm outline-none transition-all duration-300 appearance-none cursor-pointer"
                        id="consult-select-budget"
                      >
                        <option value="under-5-lakhs" className="bg-zinc-900 text-white">Under ₹5 Lakhs</option>
                        <option value="5-15-lakhs" className="bg-zinc-900 text-white">₹5 Lakhs - ₹15 Lakhs</option>
                        <option value="15-30-lakhs" className="bg-zinc-900 text-white">₹15 Lakhs - ₹30 Lakhs</option>
                        <option value="30-50-lakhs" className="bg-zinc-900 text-white">₹30 Lakhs - ₹50 Lakhs</option>
                        <option value="50-plus-lakhs" className="bg-zinc-900 text-white">₹50+ Lakhs (Luxury Home)</option>
                      </select>
                    </div>

                    {/* Timeline */}
                    <div>
                      <label className="block text-xs font-mono text-zinc-400 uppercase tracking-wider mb-2">
                        Project Timeline *
                      </label>
                      <select
                        value={formData.timeline}
                        onChange={e => setFormData({ ...formData, timeline: e.target.value })}
                        className="w-full bg-black/40 border border-zinc-800 focus:border-gold-accent rounded-lg px-4 py-3 text-white text-sm outline-none transition-all duration-300 appearance-none cursor-pointer"
                        id="consult-select-timeline"
                      >
                        <option value="immediate" className="bg-zinc-900 text-white">Immediate (1-3 weeks)</option>
                        <option value="1-3-months" className="bg-zinc-900 text-white">1 - 3 Months</option>
                        <option value="3-6-months" className="bg-zinc-900 text-white">3 - 6 Months</option>
                        <option value="planning" className="bg-zinc-900 text-white">Planning / Ideas only</option>
                      </select>
                    </div>

                    {/* Location */}
                    <div>
                      <label className="block text-xs font-mono text-zinc-400 uppercase tracking-wider mb-2">
                        Project Location *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.location}
                        onChange={e => setFormData({ ...formData, location: e.target.value })}
                        className="w-full bg-black/40 border border-zinc-800 focus:border-gold-accent rounded-lg px-4 py-3 text-white text-sm outline-none transition-all duration-300"
                        id="consult-input-location"
                      />
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-xs font-mono text-zinc-400 uppercase tracking-wider mb-2">
                      Brief Message or Spatial Requirements
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Share details about your villa size, kitchen type, or aesthetic preferences..."
                      value={formData.message}
                      onChange={e => setFormData({ ...formData, message: e.target.value })}
                      className="w-full bg-black/40 border border-zinc-800 focus:border-gold-accent rounded-lg px-4 py-3 text-white text-sm outline-none transition-all duration-300 resize-none"
                      id="consult-textarea-msg"
                    />
                  </div>

                  {/* Submit button */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full relative overflow-hidden bg-gold-accent hover:bg-gold-hover text-black font-semibold tracking-wider text-xs uppercase px-8 py-4 rounded-lg transition-all duration-500 shadow-lg shadow-gold-accent/10 flex items-center justify-center gap-2 cursor-pointer group"
                      id="consult-submit-btn"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin" />
                          <span>Scheduling Consultation...</span>
                        </>
                      ) : (
                        <>
                          <Send size={15} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
                          <span>Submit Consultation Request</span>
                        </>
                      )}
                    </button>
                  </div>
                </form>
              </div>
            ) : (
              /* Success Screen */
              <div className="p-8 sm:p-12 text-center" id="modal-success-screen">
                <div className="w-16 h-16 bg-gold-accent/10 border border-gold-accent/20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 size={32} className="text-gold-accent animate-pulse" />
                </div>
                <span className="text-xs font-mono tracking-[0.2em] text-gold-accent uppercase block mb-2">
                  Request Received
                </span>
                <h3 className="text-3xl font-serif text-white font-medium mb-3">
                  Thank You, {formData.name}
                </h3>
                <p className="text-zinc-400 text-sm max-w-md mx-auto mb-8">
                  Your consultation request for <strong className="text-white">{selectedServiceObj?.title || 'Bespoke Interior Design'}</strong> is successfully submitted. Our senior architectural consultants will contact you within 24 hours.
                </p>

                {/* Direct Action triggers */}
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <a
                    href={STUDIO_INFO.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 px-6 py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-mono uppercase tracking-wider font-semibold rounded-lg transition-all duration-300 shadow-md shadow-emerald-900/20"
                    id="success-whatsapp-btn"
                  >
                    <MessageSquare size={16} />
                    <span>Speed up on WhatsApp</span>
                  </a>
                  <button
                    onClick={() => {
                      setIsSubmitted(false);
                      onClose();
                    }}
                    className="flex items-center justify-center gap-2 px-6 py-3.5 border border-zinc-800 hover:bg-white/5 text-zinc-300 hover:text-white text-xs font-mono uppercase tracking-wider font-semibold rounded-lg transition-all duration-300"
                    id="success-close-btn"
                  >
                    <span>Close Window</span>
                    <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
