import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle, MessageSquare, ExternalLink } from 'lucide-react';
import { STUDIO_INFO } from '../data';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({ name: '', email: '', phone: '', message: '' });
    }, 1200);
  };

  return (
    <section id="contact" className="py-24 sm:py-32 bg-luxury-dark text-white relative">
      {/* Background radial gradient */}
      <div className="absolute inset-0 bg-black/60 pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-gold-accent/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16 sm:mb-20">
          <span className="text-xs font-mono tracking-[0.25em] text-gold-accent uppercase font-semibold block mb-2">
            Initiate Your Transformation
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-medium tracking-tight">
            Connect With Our Studio
          </h2>
          <div className="w-16 h-0.5 bg-gold-accent mt-4 mx-auto" />
        </div>

        {/* Contact Grid layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Block: Interactive Contact Form (Col Span 6) */}
          <div className="lg:col-span-6 bg-zinc-900 rounded-2xl border border-zinc-850 p-8 sm:p-10 shadow-2xl" id="contact-form-block">
            <AnimatePresence mode="wait">
              {!isSubmitted ? (
                <motion.div
                  key="contact-form-wrapper"
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.4 }}
                >
                  <div className="mb-6">
                    <h3 className="text-xl font-serif text-white font-medium tracking-tight mb-2">
                      Send a Message
                    </h3>
                    <p className="text-zinc-400 text-xs">
                      Fill out the details below, and our principal architect will reach out to you within one business day.
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-5" id="direct-contact-form">
                    {/* Name */}
                    <div>
                      <label className="block text-xs font-mono text-zinc-400 uppercase tracking-wider mb-2">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="John Doe"
                        value={formData.name}
                        onChange={e => setFormData({ ...formData, name: e.target.value })}
                        className="w-full bg-black/40 border border-zinc-800 focus:border-gold-accent rounded-lg px-4 py-3 text-white text-sm outline-none transition-all duration-300"
                        id="contact-input-name"
                      />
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
                          id="contact-input-email"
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
                          id="contact-input-phone"
                        />
                      </div>
                    </div>

                    {/* Message */}
                    <div>
                      <label className="block text-xs font-mono text-zinc-400 uppercase tracking-wider mb-2">
                        Project Brief or Query *
                      </label>
                      <textarea
                        rows={4}
                        required
                        placeholder="Let us know what kind of space planning or home design solutions you are seeking in Udaipur..."
                        value={formData.message}
                        onChange={e => setFormData({ ...formData, message: e.target.value })}
                        className="w-full bg-black/40 border border-zinc-800 focus:border-gold-accent rounded-lg px-4 py-3 text-white text-sm outline-none transition-all duration-300 resize-none"
                        id="contact-textarea-msg"
                      />
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-gold-accent hover:bg-gold-hover text-black font-semibold font-mono text-xs uppercase tracking-widest py-4 rounded-lg transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer group shadow-lg shadow-gold-accent/5"
                      id="contact-form-submit-btn"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                          <span>Sending Message...</span>
                        </>
                      ) : (
                        <>
                          <Send size={13} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                          <span>Send Message</span>
                        </>
                      )}
                    </button>
                  </form>
                </motion.div>
              ) : (
                /* Success Message */
                <motion.div
                  key="contact-success-wrapper"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4 }}
                  className="text-center py-10"
                  id="contact-success-card"
                >
                  <div className="w-16 h-16 bg-gold-accent/15 border border-gold-accent/35 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle size={30} className="text-gold-accent" />
                  </div>
                  <span className="text-[10px] font-mono tracking-[0.2em] text-gold-accent uppercase block mb-1">
                    Message Dispatched
                  </span>
                  <h3 className="text-2xl font-serif text-white font-medium mb-3">
                    Thank You for Reaching Out
                  </h3>
                  <p className="text-zinc-400 text-xs sm:text-sm max-w-sm mx-auto mb-8">
                    Your direct message is safe. Our primary design coordinator has received your brief and will correspond with you shortly.
                  </p>
                  
                  <button
                    onClick={() => setIsSubmitted(false)}
                    className="px-6 py-2.5 border border-zinc-800 hover:bg-white/5 text-zinc-300 hover:text-white text-xs font-mono uppercase tracking-wider rounded transition-colors"
                  >
                    Send Another Message
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Right Block: Studio Details & Embedded Map (Col Span 6) */}
          <div className="lg:col-span-6 space-y-8" id="contact-details-block">
            {/* Quick Details List */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 bg-zinc-900/40 border border-zinc-850 p-6 rounded-2xl">
              {/* Phone */}
              <div className="flex gap-4 items-start" id="contact-info-phone">
                <div className="p-2.5 bg-zinc-800 rounded-xl text-gold-accent border border-zinc-700 flex-shrink-0">
                  <Phone size={16} />
                </div>
                <div>
                  <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider block mb-0.5">
                    Call Studio
                  </span>
                  <a href={`tel:${STUDIO_INFO.phone}`} className="text-sm font-sans font-semibold text-white hover:text-gold-accent transition-colors block">
                    {STUDIO_INFO.phoneDisplay}
                  </a>
                  <span className="text-[9px] text-zinc-500 font-mono">Immediate Telephone Support</span>
                </div>
              </div>

              {/* Email */}
              <div className="flex gap-4 items-start" id="contact-info-mail">
                <div className="p-2.5 bg-zinc-800 rounded-xl text-gold-accent border border-zinc-700 flex-shrink-0">
                  <Mail size={16} />
                </div>
                <div>
                  <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider block mb-0.5">
                    Email Correspondence
                  </span>
                  <a href={`mailto:${STUDIO_INFO.email}`} className="text-sm font-sans font-semibold text-white hover:text-gold-accent transition-colors block">
                    {STUDIO_INFO.email}
                  </a>
                  <span className="text-[9px] text-zinc-500 font-mono">Business Proposal Requests</span>
                </div>
              </div>

              {/* Address */}
              <div className="flex gap-4 items-start sm:col-span-2 border-t border-zinc-800/40 pt-4" id="contact-info-address">
                <div className="p-2.5 bg-zinc-800 rounded-xl text-gold-accent border border-zinc-700 flex-shrink-0">
                  <MapPin size={16} />
                </div>
                <div>
                  <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider block mb-0.5">
                    Studio Address
                  </span>
                  <p className="text-xs sm:text-sm font-sans text-zinc-300 leading-relaxed">
                    {STUDIO_INFO.address}
                  </p>
                </div>
              </div>

              {/* Hours */}
              <div className="flex gap-4 items-start sm:col-span-2 border-t border-zinc-800/40 pt-4" id="contact-info-hours">
                <div className="p-2.5 bg-zinc-800 rounded-xl text-gold-accent border border-zinc-700 flex-shrink-0">
                  <Clock size={16} />
                </div>
                <div>
                  <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider block mb-0.5">
                    Business Hours
                  </span>
                  <p className="text-xs text-zinc-300">
                    <strong className="text-white font-medium">Monday - Saturday:</strong> 10:00 AM - 7:30 PM
                  </p>
                  <p className="text-xs text-zinc-400 mt-0.5">
                    <strong className="text-zinc-300 font-medium">Sunday:</strong> Closed (Prior appointments only)
                  </p>
                </div>
              </div>
            </div>

            {/* Direct Connect Action triggers */}
            <div className="flex flex-col sm:flex-row gap-4">
              {/* WhatsApp direct link */}
              <a
                href={STUDIO_INFO.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 px-6 py-4 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-mono uppercase tracking-wider font-semibold rounded-lg transition-all duration-300 shadow-md shadow-emerald-950/10"
                id="contact-whatsapp-btn"
              >
                <MessageSquare size={16} />
                <span>Quick WhatsApp Chat</span>
              </a>
              <a
                href={`https://maps.google.com/?q=${encodeURIComponent(STUDIO_INFO.address)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 px-6 py-4 bg-transparent hover:bg-zinc-800 border border-zinc-800 hover:border-zinc-700 text-zinc-300 hover:text-white text-xs font-mono uppercase tracking-wider font-semibold rounded-lg transition-all duration-300"
                id="contact-googlemaps-btn"
              >
                <span>Navigate on Google Maps</span>
                <ExternalLink size={14} className="text-zinc-400" />
              </a>
            </div>

            {/* Map-friendly Layout Frame */}
            <div className="rounded-2xl overflow-hidden border border-zinc-850 h-56 relative shadow-xl" id="contact-map-frame">
              <iframe
                title="YKA+I Arch Studio Google Map Location"
                src={STUDIO_INFO.mapUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 grayscale contrast-[1.1] opacity-75 hover:grayscale-0 hover:opacity-100 transition-all duration-700"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
