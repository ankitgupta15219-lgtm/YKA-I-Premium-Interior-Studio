import { Service, Project, WhyChooseUsItem, ProcessStep, Testimonial, FAQItem } from './types';

// Let's import the specific images generated for the project
import heroLiving from './assets/images/yka_hero_living_1783412763492.jpg';
import luxuryBedroom from './assets/images/yka_luxury_bedroom_1783412784921.jpg';
import modernKitchen from './assets/images/yka_modern_kitchen_1783412801406.jpg';
import officeInterior from './assets/images/yka_office_interior_1783412817951.jpg';
import villaStyling from './assets/images/yka_villa_styling_1783412839612.jpg';

export const STUDIO_INFO = {
  name: 'YKA+I Arch Studio',
  phone: '86906 07530',
  phoneDisplay: '+91 86906 07530',
  email: 'hello@ykastudio.com',
  address: '174, Kalka Mata Mandir Rd, E Block, Adarsh Nagar, Pahada, Udaipur, Rajasthan 313001',
  rating: 4.9,
  reviewsCount: 14,
  locationCity: 'Udaipur, Rajasthan',
  instagram: 'https://instagram.com',
  facebook: 'https://facebook.com',
  whatsapp: 'https://wa.me/918690607530?text=Hi%20YKA%2BI%20Arch%20Studio%2C%20I%20would%20like%20to%20book%20a%20consultation.',
  mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3627.5307525389657!2d73.7214777!3d24.6053896!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3967e54722881bb9%3A0xe7a5eeff9b86ee46!2s174%2C%20Kalka%20Mata%20Mandir%20Rd%2C%20E%20Block%2C%20Adarsh%20Nagar%2C%20Pahada%2C%20Udaipur%2C%20Rajasthan%20313001!5e0!3m2!1sen!2sin!4v1720336214000!5m2!1sen!2sin',
};

export const SERVICES: Service[] = [
  {
    id: 'res-interior',
    title: 'Residential Interior Design',
    description: 'Bespoke living environments tailored to your lifestyle, balancing grandeur with day-to-day functionality.',
    longDescription: 'Our signature residential design service crafts harmonious environments that reflect your personal story. We curate custom furniture, luxury textiles, and sophisticated architectural elements to create spaces that are both awe-inspiring and intensely comfortable.',
    icon: 'Home',
    imageUrl: heroLiving,
  },
  {
    id: 'lux-interiors',
    title: 'Luxury Home Interiors',
    description: 'High-end premium materials, customized installations, and signature luxury aesthetics for elite homes.',
    longDescription: 'For those who demand the extraordinary. This elite service focuses on bespoke stone craftsmanship, imported walnut finishes, customized smart home features, and museum-grade accent lighting to create a residential masterpiece.',
    icon: 'Crown',
    imageUrl: villaStyling,
  },
  {
    id: 'arch-design',
    title: 'Architectural Design',
    description: 'Comprehensive external and structural styling, maximizing ventilation, scenic views, and spatial grandeur.',
    longDescription: 'Blending modern minimalist lines with Rajasthan’s timeless stone craftsmanship. We create custom building layouts, front facades, sun-path alignments, and interior-exterior transitions that establish a captivating structural presence.',
    icon: 'Compass',
    imageUrl: villaStyling,
  },
  {
    id: 'modular-kitchen',
    title: 'Modular Kitchen Design',
    description: 'Ultra-modern, highly efficient culinary spaces featuring Italian marble, gold accents, and German hardware.',
    longDescription: 'We transform kitchens into social hubs. Our modular kitchen concepts feature smart storage solutions, premium quartz or waterfall marble islands, integrated designer appliances, and elegant hand-brushed metallic handles.',
    icon: 'ChefHat',
    imageUrl: modernKitchen,
  },
  {
    id: 'bedroom-styling',
    title: 'Bedroom Styling',
    description: 'Serene, sanctuary-style bedrooms designed for restfulness, using organic linen and warm ambient backlighting.',
    longDescription: 'Creating a personal sanctuary. We specialize in custom headboards, hidden acoustic treatments, built-in dresser islands, walk-in closets, and layered warm lighting configurations that promote ultimate restfulness.',
    icon: 'BedDouble',
    imageUrl: luxuryBedroom,
  },
  {
    id: 'living-room',
    title: 'Living Room Design',
    description: 'The social centerpiece of your home. Elegant spatial flow, rich textures, and customized media consoles.',
    longDescription: 'We design living rooms that inspire conversation and relaxation. Our approach focuses on custom seating configurations, beautiful accent walls, integrated fireplace hearths, and high-contrast styling that makes an instant luxury statement.',
    icon: 'Sofa',
    imageUrl: heroLiving,
  },
  {
    id: 'office-interiors',
    title: 'Office Interiors',
    description: 'Ergonomic, motivating, and sophisticated executive workspaces that bolster focus and professional authority.',
    longDescription: 'Sophistication meets high productivity. We design private executive suites, modern conference rooms, and ergonomic workspaces featuring sound dampening, custom walnut writing desks, and eye-friendly diffuse architectural lighting.',
    icon: 'Briefcase',
    imageUrl: officeInterior,
  },
  {
    id: 'commercial-spaces',
    title: 'Commercial Spaces',
    description: 'High-impact design for retail showrooms, high-end boutiques, and fine dining establishments in Udaipur.',
    longDescription: 'Maximize customer engagement and brand value. We combine strategic customer flow, dramatic product highlighting, brand-aligned color theories, and premium luxury materials to deliver a memorable, high-converting public environment.',
    icon: 'Store',
    imageUrl: officeInterior,
  },
  {
    id: 'renovation-redesign',
    title: 'Renovation & Redesign',
    description: 'Breathing grand new life into historical or outdated structures while retaining their structural integrity.',
    longDescription: 'We honor heritage while introducing modern comforts. Our renovation experts upgrade plumbing, structural columns, and spatial planning, transforming old layouts into open, light-filled contemporary designs.',
    icon: 'Sparkles',
    imageUrl: heroLiving,
  },
  {
    id: 'space-planning',
    title: 'Space Planning',
    description: 'Intelligent, flow-optimized layouts that unlock the full potential and volume of every square foot.',
    longDescription: 'The core foundation of excellent design. We analyze traffic flow, sightlines, solar angles, and structural openings to draft the ultimate layout blueprint, ensuring zero dead spaces and maximum functional ease.',
    icon: 'Layout',
    imageUrl: luxuryBedroom,
  },
  {
    id: 'three-d-viz',
    title: '3D Visualization',
    description: 'Photorealistic high-fidelity 3D renders that allow you to step inside your future spaces before construction.',
    longDescription: 'Walk through your dream home before a single brick is laid. Using state-of-the-art global illumination rendering, we produce millimeter-perfect visual replicas of your spaces, complete with exact materials, textures, and lighting.',
    icon: 'Layers',
    imageUrl: modernKitchen,
  },
  {
    id: 'turnkey-solutions',
    title: 'Turnkey Interior Solutions',
    description: 'End-to-end design, material sourcing, execution, and handover. Complete peace of mind for our clients.',
    longDescription: 'Our premium comprehensive service. We handle everything: architectural drawings, site labor management, procurement of materials, quality inspections, and final white-glove styling, delivering a ready-to-move-in masterpiece.',
    icon: 'CheckSquare',
    imageUrl: villaStyling,
  },
];

export const PROJECTS: Project[] = [
  {
    id: 'proj-1',
    title: 'The Mewar Heritage Villa',
    category: 'Luxury Home',
    description: 'A breathtaking lakeside mansion in Udaipur blending hand-carved stone with ultra-modern glass architecture and reflecting pools.',
    imageUrl: villaStyling,
    location: 'Fateh Sagar, Udaipur',
    year: '2025',
    area: '6,800 sq ft',
  },
  {
    id: 'proj-2',
    title: 'The Velvet Lounge Living Room',
    category: 'Living Room',
    description: 'An open-concept entertainment space utilizing gold brass trims, rich walnut wood panels, and custom-styled modular seating.',
    imageUrl: heroLiving,
    location: 'Shobhagpura, Udaipur',
    year: '2025',
    area: '1,200 sq ft',
  },
  {
    id: 'proj-3',
    title: 'Minimalist Ivory Master Suite',
    category: 'Bedroom',
    description: 'A peaceful sanctuary bedroom using warm plaster textures, integrated ambient light panels, and premium custom linen furnishings.',
    imageUrl: luxuryBedroom,
    location: 'Panchwati, Udaipur',
    year: '2024',
    area: '550 sq ft',
  },
  {
    id: 'proj-4',
    title: 'Carrara Marble Chef Kitchen',
    category: 'Kitchen',
    description: 'An elite culinary kitchen boasting a stunning waterfall marble island, touchless hidden cabinets, and brushed gold fixtures.',
    imageUrl: modernKitchen,
    location: 'Adarsh Nagar, Udaipur',
    year: '2025',
    area: '450 sq ft',
  },
  {
    id: 'proj-5',
    title: 'The Charcoal Executive Study',
    category: 'Office',
    description: 'A high-contrast focus environment featuring bespoke steel framed shelves, leather accents, and custom task lighting.',
    imageUrl: officeInterior,
    location: 'Hiran Magri, Udaipur',
    year: '2024',
    area: '380 sq ft',
  },
];

export const WHY_CHOOSE_US: WhyChooseUsItem[] = [
  {
    id: 'wcu-1',
    title: 'Creative Design Approach',
    description: 'We don’t believe in templates. Every space is drafted from scratch to embody a bespoke spatial identity.',
    icon: 'Palette',
  },
  {
    id: 'wcu-2',
    title: 'Premium Finish & Craft',
    description: 'We partner with Udaipur’s master stone artisans and source premium materials to ensure absolute finish perfection.',
    icon: 'ShieldCheck',
  },
  {
    id: 'wcu-3',
    title: 'Personalized Solutions',
    description: 'Your habits and aesthetic desires dictate our layout blueprints. The result is custom-engineered for you.',
    icon: 'UserCheck',
  },
  {
    id: 'wcu-4',
    title: 'Timely Execution',
    description: 'Our structured Gantt charts and dedicated site supervisors keep project phases strictly on-schedule.',
    icon: 'Clock',
  },
  {
    id: 'wcu-5',
    title: 'Expert Guidance',
    description: 'From lighting physics to marble grades, our team of architects navigates you safely through every detail.',
    icon: 'Compass',
  },
  {
    id: 'wcu-6',
    title: 'Trusted Local Udaipur Presence',
    description: 'Conveniently located near Kalka Mata Mandir Rd. We provide immediate site visits and continuous offline support.',
    icon: 'MapPin',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: 1,
    title: 'Design Consultation',
    subtitle: 'Step 1: Listening & Visioning',
    description: 'We meet at our Adarsh Nagar studio or on-site to understand your lifestyle, spatial goals, budget boundaries, and design aspirations.',
    icon: 'MessageSquareText',
  },
  {
    number: 2,
    title: 'Concept & Spatial Planning',
    subtitle: 'Step 2: Designing the Flow',
    description: 'Our architects draft primary 2D floor plans, mood boards, and space traffic lines to lock in the optimal skeleton of the layout.',
    icon: 'FileText',
  },
  {
    number: 3,
    title: '3D Visualization & Approval',
    subtitle: 'Step 3: Immersive Previews',
    description: 'We build photo-realistic 3D walkthrough models representing exact marble, wood, paint colors, and custom light fixtures for your direct review.',
    icon: 'Glasses',
  },
  {
    number: 4,
    title: 'Precision Sourcing & Execution',
    subtitle: 'Step 4: Crafting the Space',
    description: 'We procure materials, coordinate with expert artisans, oversee woodworks, and perform strict multi-point structural quality checks.',
    icon: 'Hammer',
  },
  {
    number: 5,
    title: 'Handover & Styling',
    subtitle: 'Step 5: The Grand Reveal',
    description: 'We style the final layers—art placement, custom drapes, accent cushions—and hand over your completed dream luxury home.',
    icon: 'Key',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't-1',
    name: 'Rajendra Singh Chundawat',
    role: 'Villa Owner',
    rating: 5,
    text: 'YKA+I Arch Studio transformed our ancestral villa into a modern sanctuary without losing its traditional Rajasthani essence. Their attention to stone carving alignments and modular kitchen design is extraordinary.',
    projectCompleted: 'Mewar Heritage Villa',
    location: 'Fateh Sagar, Udaipur',
  },
  {
    id: 't-2',
    name: 'Meenakshi Sharma',
    role: 'Homeowner',
    rating: 5,
    text: 'Extremely professional team. We approached them for our living room and master suite styling. They recommended warm, textured plaster walls and custom warm lighting which make our home feel like a premium boutique resort.',
    projectCompleted: 'Ivory Master Suite',
    location: 'Panchwati, Udaipur',
  },
  {
    id: 't-3',
    name: 'Anoop Agarwal',
    role: 'Boutique Owner',
    rating: 5,
    text: 'They designed our designer garment showroom in Udaipur. The spatial layout flow and ambient gold-accented lighting fixtures have significantly elevated our brand experience. Completed strictly within budget.',
    projectCompleted: 'Heritage Showroom',
    location: 'Bapu Bazar, Udaipur',
  },
  {
    id: 't-4',
    name: 'Dr. Devendra Vyas',
    role: 'Clinic Director',
    rating: 5,
    text: 'Turnkey interior solutions indeed! I did not have to worry about managing labor, woodworks, or marble polishing. The YKA+I team supervised everything diligently and delivered a week before schedule.',
    projectCompleted: 'Vyas Wellness Suite',
    location: 'Shobhagpura, Udaipur',
  },
  {
    id: 't-5',
    name: 'Priyanka Rathore',
    role: 'Modern Apartment Owner',
    rating: 4.8,
    text: 'I love how they focus on both aesthetics and heavy-duty storage functionality. Our kitchen has beautifully concealed pantries and soft-closing modular drawers that are a absolute joy to use every day.',
    projectCompleted: 'Modular Chef Kitchen',
    location: 'Adarsh Nagar, Udaipur',
  },
];

export const FAQS: FAQItem[] = [
  {
    id: 'faq-1',
    question: 'What is the typical timeline for an interior design project?',
    answer: 'The timeline depends heavily on the project size. A single modular kitchen or bedroom styling takes 3 to 5 weeks. A complete luxury residential villa or comprehensive commercial space typically ranges from 8 to 16 weeks, including civil alterations, custom woodworking, and final white-glove styling.',
    category: 'timeline',
  },
  {
    id: 'faq-2',
    question: 'How do you structure the budget and design fees?',
    answer: 'We provide transparent, breakdown-based estimates after the first Design Consultation. Our fees can be structured as a percentage of the overall execution cost, a fixed design fee per square foot, or a complete Turnkey Package where design, sourcing, and labor are fully bundled.',
    category: 'budget',
  },
  {
    id: 'faq-3',
    question: 'What does your Turnkey Interior Solution include?',
    answer: 'Our Turnkey service offers total peace of mind. It covers everything from 2D and 3D architectural drawings, raw material sourcing, coordination with expert carpenters, stone-masons, and plumbers, regular quality supervision on-site, deep post-construction cleaning, and final decorative styling.',
    category: 'process',
  },
  {
    id: 'faq-4',
    question: 'Do you charge for site visits and initial consultation in Udaipur?',
    answer: 'Our first introductory meeting at our elegant studio in Adarsh Nagar, Udaipur is completely complimentary. For physical site visits to take precise measurements and inspect civil structures, we charge a nominal fee which is fully adjusted into your design contract when you sign with us.',
    category: 'process',
  },
  {
    id: 'faq-5',
    question: 'Can I customize the choice of materials, finishes, and smart appliances?',
    answer: 'Absolutely. Customization is the core of our premium philosophy. We take you or send you samples of premium marble (Carrara, Makrana, Indian Green), veneer types, brushed metals, fabrics, and paint samples so you can touch, feel, and select exactly what matches your desired mood.',
    category: 'customization',
  },
  {
    id: 'faq-6',
    question: 'What materials do you recommend for durable yet luxury modular kitchens?',
    answer: 'For humid Indian kitchen environments, we recommend boiling-water-resistant (BWR) marine plywood for cabinet carcasses, finished with high-pressure laminates, premium acrylics, or textured anti-fingerprint veneers. For countertops, quartz and granite are excellent for stain-resistance, styled beautifully with hidden LED profiles.',
    category: 'customization',
  },
];
