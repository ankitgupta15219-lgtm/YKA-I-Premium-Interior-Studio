export interface Service {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  icon: string;
  imageUrl?: string;
}

export interface Project {
  id: string;
  title: string;
  category: ProjectCategory;
  description: string;
  imageUrl: string;
  location: string;
  year: string;
  area: string;
}

export type ProjectCategory =
  | 'Living Room'
  | 'Bedroom'
  | 'Kitchen'
  | 'Office'
  | 'Commercial'
  | 'Luxury Home'
  | 'Modern Interiors';

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  rating: number;
  text: string;
  projectCompleted: string;
  location: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'timeline' | 'budget' | 'process' | 'customization';
}

export interface WhyChooseUsItem {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface ProcessStep {
  number: number;
  title: string;
  subtitle: string;
  description: string;
  icon: string;
}
