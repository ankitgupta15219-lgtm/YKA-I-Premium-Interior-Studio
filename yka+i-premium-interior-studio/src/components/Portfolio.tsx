import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Filter, MapPin, Minimize2, Calendar, LayoutGrid, X } from 'lucide-react';
import { PROJECTS } from '../data';
import { Project, ProjectCategory } from '../types';

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState<string>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  // Derive categories dynamically plus 'All'
  const filters = ['All', 'Luxury Home', 'Living Room', 'Bedroom', 'Kitchen', 'Office'];

  const filteredProjects = activeFilter === 'All'
    ? PROJECTS
    : PROJECTS.filter(p => p.category === activeFilter);

  // Additional detail mockups for the project detail modal to look ultra-professional
  const getProjectSpecs = (id: string) => {
    switch (id) {
      case 'proj-1':
        return {
          concept: 'Combining monumental Rajasthani red stone pillars with a double-height steel-and-glass lounge that frames Fateh Sagar lake views.',
          challenge: 'Insulating large glass facades from Rajasthan’s intense summer sun while maintaining seamless lake reflections.',
          materials: 'Indian Makrana white marble, hand-tooled sandstone, structural glass panels, customized warm brass joinery.',
        };
      case 'proj-2':
        return {
          concept: 'Creating an acoustic-optimized open lounge centered around a double-sided quartz fireplace hearth and a concealed 4K entertainment screen.',
          challenge: 'Dampening sound reflections caused by polished marble flooring and floor-to-ceiling concrete walls.',
          materials: 'American walnut veneers, charcoal metal frames, acoustical felt backing, custom leather upholstery.',
        };
      case 'proj-3':
        return {
          concept: 'A silent, sanctuary bedroom wrapping the occupant in gentle, continuous sand plaster textures and soft dimmable LED backlights.',
          challenge: 'Concealing massive HVAC vents and walk-in wardrobe entries to maintain strict minimalist wall sightlines.',
          materials: 'Organic textured lime plaster, brushed beige linen drapery, custom solid oak side tables, diffuse low-glare LEDs.',
        };
      case 'proj-4':
        return {
          concept: 'A professional chef-grade kitchen scaled for family gatherings, centered on a massive Arabescato marble waterfall island.',
          challenge: 'Integrating dual commercial smoke ventilators while ensuring a silent and visually minimal ceiling layout.',
          materials: 'Arabescato marble slabs, matte black fingerprint-resistant cabinetry, German custom soft-close drawer slides.',
        };
      case 'proj-5':
        return {
          concept: 'An intense, focused creative cockpit executive workspace featuring custom heavy-duty bookrails and deep leather textures.',
          challenge: 'Fusing heavy industrial black steel frames with delicate warm task lights without cluttering desk lines.',
          materials: 'Hot-rolled black steel, smoked glass shelves, premium cognac leather, solid walnut desk surface.',
        };
      default:
        return {
          concept: 'Bespoke high-end spatial layout engineered to perfection.',
          challenge: 'Integrating premium HVAC, structural, and acoustic layers seamlessly.',
          materials: 'Premium selected timbers, custom stone, and high-end hardware.',
        };
    }
  };

  return (
    <section id="portfolio" className="py-24 sm:py-32 bg-luxury-sand text-luxury-charcoal relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <span className="text-xs font-mono tracking-[0.25em] text-gold-accent uppercase font-semibold block mb-2">
              Our Creative Legacy
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-medium tracking-tight">
              Featured Design Masterworks
            </h2>
            <div className="w-16 h-0.5 bg-gold-accent mt-4" />
          </div>

          {/* Filter Categories Menu */}
          <div className="flex flex-wrap gap-2 items-center" id="portfolio-filters-container">
            <span className="text-xs font-mono text-zinc-400 mr-2 flex items-center gap-1.5 hidden sm:inline-flex">
              <Filter size={12} className="text-gold-accent" />
              Filter By:
            </span>
            {filters.map(filter => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-4 py-2 text-xs font-mono tracking-widest uppercase transition-all duration-300 rounded cursor-pointer ${
                  activeFilter === filter
                    ? 'bg-luxury-charcoal text-white shadow shadow-black/10 font-semibold'
                    : 'bg-white/60 hover:bg-white text-zinc-600 hover:text-black border border-zinc-100'
                }`}
                id={`filter-btn-${filter.replace(/\s+/g, '-').toLowerCase()}`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Project Grid with motion layout */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          id="portfolio-grid"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map(project => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5 }}
                whileHover={{ y: -6 }}
                onClick={() => setSelectedProject(project)}
                key={project.id}
                className="bg-white rounded-2xl overflow-hidden border border-zinc-100 shadow-md hover:shadow-xl transition-all duration-500 cursor-pointer group flex flex-col justify-between"
                id={`project-card-${project.id}`}
              >
                {/* Photo & Category Label */}
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={project.imageUrl}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  {/* Category badge */}
                  <span className="absolute top-4 left-4 text-[9px] font-mono uppercase tracking-[0.2em] bg-luxury-charcoal/90 text-gold-accent px-3 py-1.5 rounded-full border border-gold-accent/20 shadow">
                    {project.category}
                  </span>
                </div>

                {/* Info and Location */}
                <div className="p-6 flex-grow flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-1.5 text-zinc-400 mb-2">
                      <MapPin size={11} className="text-gold-accent" />
                      <span className="text-[10px] font-mono tracking-wider">{project.location}</span>
                    </div>

                    <h3 className="text-lg font-serif text-zinc-900 font-semibold mb-2 group-hover:text-gold-accent transition-colors duration-300">
                      {project.title}
                    </h3>
                    
                    <p className="text-xs text-zinc-500 leading-relaxed font-sans mb-4">
                      {project.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-zinc-50 flex items-center justify-between text-[10px] font-mono text-zinc-400">
                    <span>{project.area}</span>
                    <span className="text-gold-accent font-semibold flex items-center gap-1 group-hover:underline">
                      View Blueprint Details &rarr;
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Portfolio Detail Overlay Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="fixed inset-0 bg-black/90 backdrop-blur-md"
              id="portfolio-modal-backdrop"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 30 }}
              transition={{ type: 'spring', duration: 0.5 }}
              className="relative w-full max-w-4xl bg-luxury-charcoal border border-gold-accent/20 rounded-2xl overflow-hidden shadow-2xl z-10 text-white"
              id="portfolio-detail-modal"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-6 right-6 p-2 rounded-full text-zinc-400 hover:text-white bg-black/40 hover:bg-black/80 transition-all duration-300 z-20"
                aria-label="Close detail view"
                id="close-portfolio-modal-btn"
              >
                <X size={20} />
              </button>

              <div className="grid grid-cols-1 md:grid-cols-12">
                
                {/* Photo (Col Span 6) */}
                <div className="md:col-span-6 h-64 md:h-[500px] relative">
                  <img
                    src={selectedProject.imageUrl}
                    alt={selectedProject.title}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent md:hidden" />
                </div>

                {/* Details (Col Span 6) */}
                <div className="md:col-span-6 p-8 sm:p-10 flex flex-col justify-between h-full max-h-[500px] overflow-y-auto">
                  <div>
                    {/* Header */}
                    <span className="text-[10px] font-mono tracking-[0.25em] text-gold-accent uppercase block mb-1">
                      {selectedProject.category} SPECIFICATION
                    </span>
                    <h3 className="text-2xl font-serif text-white font-medium mb-4">
                      {selectedProject.title}
                    </h3>

                    {/* Metadata boxes */}
                    <div className="grid grid-cols-3 gap-3 mb-6 bg-black/40 border border-zinc-800 p-3.5 rounded-lg text-center font-mono">
                      <div>
                        <span className="text-[9px] text-zinc-500 uppercase block">Location</span>
                        <span className="text-xs text-zinc-300 font-semibold">{selectedProject.location.split(',')[0]}</span>
                      </div>
                      <div>
                        <span className="text-[9px] text-zinc-500 uppercase block">Year</span>
                        <span className="text-xs text-zinc-300 font-semibold">{selectedProject.year}</span>
                      </div>
                      <div>
                        <span className="text-[9px] text-zinc-500 uppercase block">Area</span>
                        <span className="text-xs text-zinc-300 font-semibold">{selectedProject.area}</span>
                      </div>
                    </div>

                    {/* Architectural writeup */}
                    <div className="space-y-4 text-xs font-sans text-zinc-300 leading-relaxed">
                      <div>
                        <strong className="text-gold-accent font-semibold block uppercase font-mono text-[9px] tracking-wider mb-0.5">
                          The Concept
                        </strong>
                        <p>{getProjectSpecs(selectedProject.id).concept}</p>
                      </div>
                      <div>
                        <strong className="text-gold-accent font-semibold block uppercase font-mono text-[9px] tracking-wider mb-0.5">
                          The Challenge
                        </strong>
                        <p>{getProjectSpecs(selectedProject.id).challenge}</p>
                      </div>
                      <div>
                        <strong className="text-gold-accent font-semibold block uppercase font-mono text-[9px] tracking-wider mb-0.5">
                          Primal Materials
                        </strong>
                        <p className="text-zinc-400 italic">
                          {getProjectSpecs(selectedProject.id).materials}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="pt-6 mt-6 border-t border-zinc-800 flex items-center justify-between text-zinc-500 text-[10px] font-mono">
                    <span>YKA+I ARCH STUDIO</span>
                    <button
                      onClick={() => setSelectedProject(null)}
                      className="text-gold-accent font-semibold hover:underline cursor-pointer"
                    >
                      Return to Gallery
                    </button>
                  </div>
                </div>

              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
