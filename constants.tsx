
import { 
  Home, 
  Map as MapIcon, 
  Image as ImageIcon, 
  Ticket, 
  Layers
} from 'lucide-react';
import { AppTab, Texture, Testimonial, FAQ, Service } from './types';

export const COLORS = {
  primary: '#FAFAFA',
  secondary: '#FFFFFF',
  accent: '#5D5FEF',
  purple: '#25006E',
  text: '#2D3436',
  textMuted: '#636E72',
  border: '#F1F3F4'
};

export const TEXTURES: Texture[] = [
  { id: '1', name: 'Golden Teak', type: 'Wood', image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=400&q=80' },
  { id: '2', name: 'Carrara White', type: 'Marble', image: 'https://images.unsplash.com/photo-1604014237800-1c9102c219da?auto=format&fit=crop&w=400&q=80' },
  { id: '3', name: 'Anthracite Grey', type: 'Solid', image: 'https://images.unsplash.com/photo-1585314062340-f1a5a7c9328d?auto=format&fit=crop&w=400&q=80' },
  { id: '4', name: 'Royal Walnut', type: 'Wood', image: 'https://images.unsplash.com/photo-1541123356219-284ebe98ae3b?auto=format&fit=crop&w=400&q=80' },
];

export const SERVICES: Service[] = [
  { id: '1', title: 'Modular Kitchens', description: '100% waterproof and termite-proof modular kitchens with premium PVC finishes.', icon: 'CookingPot' },
  { id: '2', title: 'Designer Wardrobes', description: 'Durable and spacious wardrobes custom-built for modern home requirements.', icon: 'DoorOpen' },
  { id: '3', title: 'False Ceilings', description: 'Elegant moisture-resistant PVC ceiling panels with sophisticated lighting.', icon: 'Layout' },
  { id: '4', title: 'TV & Living Units', description: 'Modern entertainment units designed to be the centerpiece of your living room.', icon: 'Monitor' },
  { id: '5', title: 'Luxury Bedroom Sets', description: 'Complete eco-grade PVC interior solutions for premium bedroom spaces.', icon: 'Bed' },
  { id: '6', title: 'Office Infrastructure', description: 'Professional partition systems and workstations for corporate environments.', icon: 'Building2' },
];

export const TESTIMONIALS: Testimonial[] = [
  { id: '1', name: 'Arjun Reddy', location: 'Chennai', rating: 5, comment: 'The PVC modular kitchen is totally water-proof. Excellent finish!', image: 'https://i.pravatar.cc/150?u=arjun' },
  { id: '2', name: 'Priya Dharshini', location: 'Coimbatore', rating: 5, comment: 'Completed our 3BHK wardrobe in just 10 days. Very professional.', image: 'https://i.pravatar.cc/150?u=priya' },
];

export const FAQS: FAQ[] = [
  { question: "Is PVC fire resistant?", answer: "Yes, our premium PVC panels are fire-retardant and do not support combustion." },
  { question: "How long does installation take?", answer: "A typical modular kitchen takes 4-7 days for installation on-site." },
  { question: "Is it really termite proof?", answer: "100%. PVC is a synthetic material that termites cannot consume, unlike wood." }
];

export const NAV_ITEMS = [
  { label: 'Home', tab: AppTab.HOME, icon: Home },
  { label: 'Live Map', tab: AppTab.TRACKING, icon: MapIcon },
  { label: 'Studio', tab: AppTab.STUDIO, icon: Layers },
  { label: 'Work', tab: AppTab.PORTFOLIO, icon: ImageIcon },
  { label: 'Promos', tab: AppTab.PROMOTION, icon: Ticket },
];
