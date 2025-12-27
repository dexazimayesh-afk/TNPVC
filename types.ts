
export enum AppTab {
  HOME = 'home',
  TRACKING = 'tracking',
  STUDIO = 'studio',
  PORTFOLIO = 'portfolio',
  PROMOTION = 'promotion',
  ADMIN = 'admin',
  CONTACT = 'contact',
  LOGIN = 'login',
  SETTINGS = 'settings',
  PRIVACY = 'privacy'
}

export interface Texture {
  id: string;
  name: string;
  type: 'Wood' | 'Marble' | 'Solid' | 'Metallic';
  image: string;
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  comment: string;
  rating: number;
  image: string;
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface QuoteLead {
  id: string;
  name: string;
  phone: string;
  email: string;
  location: string;
  message: string;
  status: 'new' | 'contacted' | 'closed';
  date: string;
}
